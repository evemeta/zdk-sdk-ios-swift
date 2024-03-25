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

public protocol ConferenceModule {
    var data: ConferenceData { get }
    var actions: ConferenceActions { get }
    
    func destroy()
}

public func createConferenceModule(core: CoreModule, websocket: WebSocketModule, device: DeviceModule, user: UserModule, room: RoomModule) -> ConferenceModule {
    return _ConferenceModule(core: core, websocket: websocket, device: device, user: user, room: room)
}

class _ConferenceModule : Module<ConferenceEvents>, ConferenceModule {
    static let logger = Logger(subsystem: "com.evemeta.zdk", category: String(describing: ConferenceModule.self))
    let serialQueue = DispatchQueue(label: "serial")
    let concurrentQueue = DispatchQueue(label: "concurrent", attributes: [.concurrent])
    
    let data: ConferenceData
    public internal(set) lazy var actions: ConferenceActions = { _ConferenceActions(parent: self) }()
    
    let websocket: _InternalWebSocketModule
    let device: DeviceModule
    let room: RoomModule
    let user: UserModule
    
    let streamsService: StreamsService
    let connectionsService: ConnectionsService
    
    lazy var streamsManager = { ConferenceStreamsManager(conference: self) }()
    lazy var connectionsManager = { ConferenceConnectionsManager(conference: self) }()
    
    
    init(core: CoreModule, websocket: WebSocketModule, device: DeviceModule, user: UserModule, room: RoomModule) {
        _ConferenceModule.logger.debug("init")
        self.websocket = (websocket as! _InternalWebSocketModule)
        self.device = device
        self.user = user
        self.room = room
        self.streamsService = StreamsService(config: core.serviceConfiguration)
        self.connectionsService = ConnectionsService(config: core.serviceConfiguration)
        self.data = ConferenceData(userData: self.user.data, roomData: self.room.data)
        super.init()
        self.setupHandlers()
        
        self.startMembersWithMediaManager()
        //self.startConnectionManager()
        self.startStreamsManager()
        self.startConnectionsManager()
    }
    
    deinit {
        _ConferenceModule.logger.debug("deinit")
    }
    
    
    override func destroy() {
        _ConferenceModule.logger.debug("destroy")
        self.data.sender?.close()
        self.data.receiver?.close()
        super.destroy()
    }
    
}


