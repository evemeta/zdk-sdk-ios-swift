//
//  ConferenceConnectionsManager.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 19/03/2024.
//

import Foundation
import zdkpb
import Combine
import Nanoseconds

extension _ConferenceModule {
    func startConnectionsManager() {
        let statusPublisher = self.data.$conferenceSyncStatuses
            .map({ conferenceSyncStatuses in
                conferenceSyncStatuses.connections
            })
            .removeDuplicates()
            .eraseToAnyPublisher()
        
        self.connectionsManager
            .startFetcher(statusPublisher: statusPublisher)
            .sink { completion in
                _ConferenceModule.logger.debug("ConferenceConnectionsManager completion ->")
                switch completion{
                case .finished:
                    _ConferenceModule.logger.debug("ConferenceConnectionsManager finished")
                    break
                case .failure(let error):
                    _ConferenceModule.logger.error("ConferenceConnectionsManager finished with failure \(error)")
                    break
                }
            } receiveValue: { _ in
                _ConferenceModule.logger.debug("ConferenceConnectionsManager receiveValue!!!!!!!!!!")
            }.store(in: &self.cancellableSet)
        
        self.connectionsManager.startPacketProcessor(statusPublisher: statusPublisher)
            .sink { completion in
                _ConferenceModule.logger.debug("ConferenceConnectionsManager streams completion ->")
                switch completion{
                case .finished:
                    _ConferenceModule.logger.debug("ConferenceConnectionsManager streams finished")
                    break
                case .failure(let error):
                    _ConferenceModule.logger.error("ConferenceConnectionsManager streams finished with failure \(error)")
                    break
                }
            } receiveValue: { (_) in
                _ConferenceModule.logger.debug("ConferenceConnectionsManager streams receiveValue!!!!!!!!!!")
            }.store(in: &self.cancellableSet)

    }
    
    
}

class ConferenceConnectionsManager {
    private let conference: _ConferenceModule
    private var lastUpdate = Date()
    
    init(conference: _ConferenceModule) {
        self.conference = conference
    }
    
    func handleMemberKick(userId: String){
        self.conference.data.connections.value
            .filter { value in
                value.userID == userId
            }
            .map { value in
                Room_Connections_Public_Server_V1_DeleteConnectionPacket.with {
                    $0.id = value.id
                    $0.roomID = value.roomID
                    $0.timeframe = .with({
                        $0.commence = 0
                        $0.complete = 0
                    })
                }
            }
            .forEach { packet in
                self.conference.data.connectionPackets.send(.delete(packet))
            }
    }
    
    func loadInitialState() -> Future<[Room_Connections_Public_Server_V1_Connection], Error> {
        return Future<[Room_Connections_Public_Server_V1_Connection], Error> { promise in
            Task {
                do {
                    let streams = try await self.conference.connectionsService.select(Room_Connections_Public_Server_V1_SelectRequest.with({
                        $0.query = Room_Connections_Public_Server_V1_Query.with({
                            $0.limit = 50
                            $0.offset = 0
                            $0.order = .ascending
                            $0.condition = Room_Connections_Public_Server_V1_Condition.with({
                                $0.roomIds = [self.conference.data.roomData.roomId!]
                            })
                        })
                    }))

                    promise(.success(streams.connections))
                } catch {
                    promise(.failure(error))
                }
            }
        }
    }
    
    func startFetcher(statusPublisher: AnyPublisher<SyncStatus, Never>) -> AnyPublisher<Void, Error> {
        return Publishers.CombineLatest(self.conference.data.roomData.$status, statusPublisher)
            .debounce(for: .milliseconds(100), scheduler: self.conference.serialQueue)
            .filter { (roomStatus, status) in
                roomStatus == .ready && status == .unknown
            }
            .map({ (roomStatus, status) in
                return roomStatus
            })
            .flatMap(maxPublishers: .max(1), { (_) in
                return Just("")
                    .setFailureType(to: Error.self)
                    .tap {
                        print("fetching connections")
                        let oldStatues = self.conference.data.conferenceSyncStatuses
                        self.conference.data.conferenceSyncStatuses = ConferenceSyncStatuses(streams: oldStatues.streams, connections: .loading)
                    }
                    .flatMap(maxPublishers: .max(1)) { (_) in
                        return self.loadInitialState()
                    }
                    .tap { (connections) in
                        let oldStatues = self.conference.data.conferenceSyncStatuses
                        self.conference.data.conferenceSyncStatuses = ConferenceSyncStatuses(streams: oldStatues.streams, connections: .idle)
                        self.lastUpdate = Date()
                        self.conference.data.connections.value = connections
                    }
            })
            .map({
                _ in return ()
            })
            .eraseToAnyPublisher()
    }
    
    func startPacketProcessor(statusPublisher: AnyPublisher<SyncStatus, Never>) -> AnyPublisher<Void, Error> {
        return self.conference.data.connectionPackets
            .receive(on: self.conference.serialQueue)
            .controlBuffer(statusPublisher) { status in
                return status == .idle ? .Passthrough : .Buffer
            }
            .collect(.byTime(RunLoop.current, .milliseconds(100)))
            .tryTap { (packets: [ConnectionPacket]) in
                var values = self.conference.data.connections.value
                packets.forEach { packet in
                    switch packet {
                    case .delete(let deletePacket):
                        guard let index = (values.firstIndex{ value in return value.id == deletePacket.id }) else {
                            return
                        }
                        
                        values.remove(at: index)
                        break
                    case .update(let updatePacket):
                        let update = updatePacket.timeframe.complete.fromUnixNanoToDate
                        if update < self.lastUpdate {
                            return
                        }
                        
                        guard let index = (values.firstIndex{ value in return value.id == updatePacket.id }) else {
                            return
                        }
                        
                        let newUpdateTime = Int64(update.timeIntervalSince1970.milliseconds)
                        if values[index].updateTime > newUpdateTime {
                            return
                        }
                        
                        values[index].status = updatePacket.status.value
                        values[index].updateTime = newUpdateTime
                        break
                    case .create(let createPacket):
                        let index = values.firstIndex{ value in
                            return value.id == createPacket.connection.id
                        }
                        
                        if index != nil {
                            return
                        }
                        
                        values.append(createPacket.connection)
                        break
                    }
                }
                self.conference.data.connections.value = values
            }
            .map({ _ in
                return ()
            })
            .eraseToAnyPublisher()
    }
}

