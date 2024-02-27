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
        
        self.setupConnectionListener(self.data.receiverConnectionState, 
                                     connection: self.data.$receiver.map { $0 as CorePeerConnection?}.eraseToAnyPublisher(),
                                     resetFunc: { self.data.receiver = nil },
                                     connectFunc: { (self.actions as! _ConferenceActions).connect(sender: false) }
        )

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
    
    internal func setupConnectionListener(_ subject: CurrentValueSubject<RTCPeerConnectionState, Never>, connection: AnyPublisher<CorePeerConnection?, Never>, resetFunc: @escaping () -> Void, connectFunc: @escaping () -> Void){
        Publishers.CombineLatest3(self.room.data.$status, subject, connection)
            .receive(on: self.serialQueue)
            .debounce(for: .milliseconds(100), scheduler: serialQueue)
            .filter { (roomStatus, connectionState, _) in
                return connectionState == .failed
            }
            .delay(for: .milliseconds(1000), scheduler: serialQueue)
            .eraseToAnyPublisher()
            .sink { completion in
                _Conference.logger.debug("DeadConnManager completion ->")
                switch completion{
                case .finished:
                    _Conference.logger.debug("DeadConnManager finished")
                    break
                case .failure(let error):
                    _Conference.logger.debug("DeadConnManager finished with failure \(error)")
                    break
                }
            } receiveValue: { (_, _, connection) in
                connection?.close()
                resetFunc()
                _Conference.logger.debug("DeadConnManager receiveValue!!!!!!!!!!")
            }.store(in: &self.cancellableSet)
        
        
        Publishers.CombineLatest(self.room.data.$status, subject)
            .receive(on: self.serialQueue)
            .debounce(for: .milliseconds(100), scheduler: serialQueue)
            .filter { (roomStatus, connectionState) in
                return roomStatus == .ready && connectionState == .closed
            }
            .eraseToAnyPublisher()
            .sink { completion in
                _Conference.logger.debug("ReConnManager completion ->")
                switch completion{
                case .finished:
                    _Conference.logger.debug("ReConnManager finished")
                    break
                case .failure(let error):
                    _Conference.logger.debug("ReConnManager finished with failure \(error)")
                    break
                }
            } receiveValue: { (_, _) in
                connectFunc()
                _Conference.logger.debug("ReConnManager receiveValue!!!!!!!!!!")
            }.store(in: &self.cancellableSet)
    }
    
    
}


