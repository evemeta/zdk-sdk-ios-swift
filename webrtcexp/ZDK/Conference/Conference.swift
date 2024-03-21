//
//  Conference.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 30/11/2023.
//

import Foundation
import zdkpb
import WebKit
import Combine
import os
import WebRTC

public enum ConferenceError: Error {
    case setClientMaxBitrate(error: String)
    case setVolume(error: String)
    case setCodecs(error: String)
}

public protocol Conference {
    var data: ConferenceData { get }
    var actions: ConferenceActions { get }
    
    func destroy()
}

public func createConference(core: Core, websocket: WebSocket, device: Device, user: User, room: Room) -> Conference {
    return _Conference(core: core, websocket: websocket, device: device, user: user, room: room)
}

class _Conference : Module<ConferenceEvents>, Conference {
    static let logger = Logger(subsystem: "com.evemeta.zdk", category: String(describing: Conference.self))
    let serialQueue = DispatchQueue(label: "serial")
    let concurrentQueue = DispatchQueue(label: "concurrent", attributes: [.concurrent])
    
    let data: ConferenceData
    public internal(set) lazy var actions: ConferenceActions = { _ConferenceActions(parent: self) }()
    
    let websocket: _InternalWebSocket
    let device: Device
    let room: Room
    let user: User
    var webviewBridge: WebViewConferenceProxyBridgeHandler?
    
    let streamsService: StreamsService
    
    
    init(core: Core, websocket: WebSocket, device: Device, user: User, room: Room) {
        _Conference.logger.debug("init")
        self.websocket = (websocket as! _InternalWebSocket)
        self.device = device
        self.user = user
        self.room = room
        self.streamsService = StreamsService(config: core.serviceConfiguration)
        self.data = ConferenceData(userData: self.user.data, roomData: self.room.data)
        super.init()
        self.setupHandlers()
        self.webviewBridge = WebViewConferenceProxyBridgeHandler(webview: (core as! WebViewCore).webview, data: self.data)
        
        self.startMembersWithMediaManager()
        //self.startConnectionManager()
        self.startStreamsManager()
    }
    
    deinit {
        _Conference.logger.debug("deinit")
    }
    
    
    override func destroy() {
        _Conference.logger.debug("destroy")
        self.data.sender?.close()
        self.data.receiver?.close()
        super.destroy()
    }
    
}


