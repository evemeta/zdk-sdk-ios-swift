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
        self.startConnectionManager()
        self.startStreamsManager()
        self.startConnectionsManager()
        self.startStreamTrackManager()
        self.startSpeakersListener()
    }
    
    deinit {
        _ConferenceModule.logger.debug("deinit")
    }
    
    
    override func destroy() {
        _ConferenceModule.logger.debug("destroy")
        self.cleanUp()
        super.destroy()
        
    }
    
    func cleanUp(){
        if let receiver = self.data.receiver {
            receiver.close()
            self.data.receiver = nil
        }
        
        if let sender = self.data.sender {
            sender.close()
            self.data.sender = nil
        }
        
        self.data.streams.value = []
        self.data.connections.value = []
        self.data.status = .idle
        self.data.currentSpeaker = nil
        self.data.speakers = []
        self.data.remoteSpeakers = []
        self.data.localSpeaker = nil
        self.data.receiveTrackInfos = [:]
    }
    
}


