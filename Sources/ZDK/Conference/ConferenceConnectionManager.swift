//
//  ConferenceConnectionManager.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 28/02/2024.
//

import Foundation
import zdkpb
import Combine
import WebRTC

extension _ConferenceModule {
    func startConnectionManager(){
        ConferenceConnectionManager
            .startDeadConnectionListener(self, subject: self.data._receiverConnectionState, connection: self.data.$receiver.map { $0 as CorePeerConnection?}.eraseToAnyPublisher(), resetFunc: { self.data.receiver = nil })
            .sink { completion in
                _ConferenceModule.logger.debug("DeadConnManager completion ->")
                switch completion{
                case .finished:
                    _ConferenceModule.logger.debug("DeadConnManager finished")
                    break
                case .failure(let error):
                    _ConferenceModule.logger.debug("DeadConnManager finished with failure \(error)")
                    break
                }
            } receiveValue: { () in
                
                _ConferenceModule.logger.debug("DeadConnManager receiveValue!!!!!!!!!!")
            }.store(in: &self.cancellableSet)
        ConferenceConnectionManager
            .startDeadConnectionListener(self, subject: self.data._senderConnectionState, connection: self.data.$sender.map { $0 as CorePeerConnection?}.eraseToAnyPublisher(), resetFunc: { self.data.sender = nil })
            .sink { completion in
                _ConferenceModule.logger.debug("DeadConnManager completion ->")
                switch completion{
                case .finished:
                    _ConferenceModule.logger.debug("DeadConnManager finished")
                    break
                case .failure(let error):
                    _ConferenceModule.logger.debug("DeadConnManager finished with failure \(error)")
                    break
                }
            } receiveValue: { () in
                
                _ConferenceModule.logger.debug("DeadConnManager receiveValue!!!!!!!!!!")
            }.store(in: &self.cancellableSet)
        ConferenceConnectionManager
            .startReconnectListener(self, subject: self.data._receiverConnectionState, connection: self.data.$receiver.map { $0 as CorePeerConnection?}.eraseToAnyPublisher(), connectFunc: { (self.actions as! _ConferenceActions).connect(sender: false) })
            .sink { completion in
                _ConferenceModule.logger.debug("ReConnManager completion ->")
                switch completion{
                case .finished:
                    _ConferenceModule.logger.debug("ReConnManager finished")
                    break
                case .failure(let error):
                    _ConferenceModule.logger.debug("ReConnManager finished with failure \(error)")
                    break
                }
            } receiveValue: { () in
                
                _ConferenceModule.logger.debug("ReConnManager receiveValue!!!!!!!!!!")
            }.store(in: &self.cancellableSet)
        ConferenceConnectionManager
            .startReconnectListener(self, subject: self.data._senderConnectionState, connection: self.data.$sender.map { $0 as CorePeerConnection?}.eraseToAnyPublisher(), connectFunc: { (self.actions as! _ConferenceActions).connect(receiver: false) })
            .sink { completion in
                _ConferenceModule.logger.debug("ReConnManager completion ->")
                switch completion{
                case .finished:
                    _ConferenceModule.logger.debug("ReConnManager finished")
                    break
                case .failure(let error):
                    _ConferenceModule.logger.debug("ReConnManager finished with failure \(error)")
                    break
                }
            } receiveValue: { () in
                
                _ConferenceModule.logger.debug("ReConnManager receiveValue!!!!!!!!!!")
            }.store(in: &self.cancellableSet)
        ConferenceConnectionManager
            .startOnConnectWithAllListener(self, senderSubject: self.data._senderConnectionState, receiverSubject: self.data._receiverConnectionState)
            .emptySink()
            .store(in: &self.cancellableSet)
    }
}

class ConferenceConnectionManager {
    static func startDeadConnectionListener(_ conference: _ConferenceModule, subject: CurrentValueSubject<RTCPeerConnectionState, Never>, connection: AnyPublisher<CorePeerConnection?, Never>, resetFunc: @escaping () -> Void) -> AnyPublisher<Void, Never> {
        return Publishers.CombineLatest3(conference.room.data.$status, subject, connection)
            .receive(on: conference.serialQueue)
            .debounce(for: .milliseconds(100), scheduler: conference.serialQueue)
            .filter { (roomStatus, connectionState, _) in
                return connectionState == .failed
            }
            .tap{ (_, _, connection) in
                connection?.close()
                resetFunc()
            }
            .mapToVoid()
            .delay(for: .milliseconds(1000), scheduler: conference.serialQueue)
            .eraseToAnyPublisher()
    }
    
    static func startReconnectListener(_ conference: _ConferenceModule, subject: CurrentValueSubject<RTCPeerConnectionState, Never>, connection: AnyPublisher<CorePeerConnection?, Never>, connectFunc: @escaping () -> Void) -> AnyPublisher<Void, Never> {
        return Publishers.CombineLatest3(conference.room.data.$status, subject, connection)
            .receive(on: conference.serialQueue)
            .debounce(for: .milliseconds(100), scheduler: conference.serialQueue)
            .filter { (roomStatus: RoomStatus, connectionState: RTCPeerConnectionState, connection: CorePeerConnection?) in
                return connection == nil && roomStatus == .ready && connectionState == .closed
            }
            .tap{
                conference.data.status = .reloading
                connectFunc()
            }
            .mapToVoid()
            .eraseToAnyPublisher()
    }
    
    static func startOnConnectWithAllListener(_ conference: _ConferenceModule, senderSubject: CurrentValueSubject<RTCPeerConnectionState, Never>, receiverSubject: CurrentValueSubject<RTCPeerConnectionState, Never>) -> AnyPublisher<Void, Never> {
        return Publishers.CombineLatest(senderSubject, receiverSubject)
            .receive(on: conference.serialQueue)
            .debounce(for: .milliseconds(100), scheduler: conference.serialQueue)
            .tap { (senderConnectionState: RTCPeerConnectionState, receiverConnectionState: RTCPeerConnectionState) in
                if senderConnectionState == .connected && receiverConnectionState == .connected {
                    conference.data.status = .ready
                }else if senderConnectionState == .closed && receiverConnectionState == .closed {
                    conference.data.status = .idle
                }else if senderConnectionState != .connected || receiverConnectionState != .connected {
                    conference.data.status = .loading
                }
            }
            .mapToVoid()
            .eraseToAnyPublisher()
    }
}
