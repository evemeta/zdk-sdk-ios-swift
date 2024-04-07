//
//  ConferenceModule.swift
//  ZDK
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

/// ConferenceModule
///
/// The Conference module in ZDK is an integral component for facilitating video and audio interactions.
/// Leveraging the capabilities of the DeviceModule, it efficiently sends video and audio streams.
/// Beyond just transmission, the Conference module also retains the video and audio data from other participants, ensuring a coherent communication experience.
/// Central to its operation is the maintenance of a WebRTC connection, which ensures real-time, high-quality communication between users.
/// Importantly, for the ConferenceModule to function, it must be integrated within the RoomModule; it cannot operate in isolation.
public protocol ConferenceModule {
    var data: ConferenceData { get }
    var actions: ConferenceActions { get }
    
    
    /// Destroys Module
    ///
    /// Use this function if you're planning to not use any of the functions in this module.
    /// This will clean up everything to the state as if it was never used.
    /// However, keep in mind that if you destroy a module that is used by another one as a dependency it will break.
    func destroy()
}

/// Creates ConferenceModule.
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

    }
    
    
    override func destroy() {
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
        
        self.data.streams = []
        self.data.connections = []
        self.data.status = .idle
        self.data.currentSpeaker = nil
        self.data.speakers = []
        self.data.remoteSpeakers = []
        self.data.localSpeaker = nil
        self.data.receiveTrackInfos = [:]
    }
    
}


