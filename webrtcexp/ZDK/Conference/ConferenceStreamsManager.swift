//
//  ConferenceStreamsManager.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 01/03/2024.
//

import Foundation
import zdkpb
import Combine
import Nanoseconds

extension _ConferenceModule {
    
    func startStreamsManager() {
        let statusPublisher = self.data.$conferenceSyncStatuses
            .map({ conferenceSyncStatuses in
                conferenceSyncStatuses.streams
            })
            .removeDuplicates()
            .eraseToAnyPublisher()
        
        self.streamsManager
            .startFetcher(statusPublisher: statusPublisher)
            .sink { completion in
                _ConferenceModule.logger.debug("ConferenceStreamsManager completion ->")
                switch completion{
                case .finished:
                    _ConferenceModule.logger.debug("ConferenceStreamsManager finished")
                    break
                case .failure(let error):
                    _ConferenceModule.logger.error("ConferenceStreamsManager finished with failure \(error)")
                    break
                }
            } receiveValue: { _ in
                _ConferenceModule.logger.debug("ConferenceStreamsManager receiveValue!!!!!!!!!!")
            }.store(in: &self.cancellableSet)
        
        self.streamsManager.startPacketProcessor(statusPublisher: statusPublisher)
            .sink { completion in
                _ConferenceModule.logger.debug("ConferenceStreamsManager streams completion ->")
                switch completion{
                case .finished:
                    _ConferenceModule.logger.debug("ConferenceStreamsManager streams finished")
                    break
                case .failure(let error):
                    _ConferenceModule.logger.error("ConferenceStreamsManager streams finished with failure \(error)")
                    break
                }
            } receiveValue: { (_) in
                _ConferenceModule.logger.debug("ConferenceStreamsManager streams receiveValue!!!!!!!!!!")
            }.store(in: &self.cancellableSet)

    }
    
    
}

class ConferenceStreamsManager {
    private let conference: _ConferenceModule
    private var lastUpdate = Date()
    
    init(conference: _ConferenceModule) {
        self.conference = conference
    }
    
    func handleMemberKick(userId: String){
        self.conference.data.streams.value
            .filter { value in
                value.userID == userId
            }
            .map { value in
                Room_Streams_Public_Server_V1_DeleteStreamPacket.with {
                    $0.id = value.id
                    $0.roomID = value.roomID
                    $0.timeframe = .with({
                        $0.commence = 0
                        $0.complete = 0
                    })
                }
            }
            .forEach { packet in
                self.conference.data.streamPackets.send(.delete(packet))
            }
    }
    
    func loadInitialState() -> Future<[Room_Streams_Public_Server_V1_Stream], Error> {
        return Future<[Room_Streams_Public_Server_V1_Stream], Error> { promise in
            Task {
                do {
                    let streams = try await self.conference.streamsService.select(Room_Streams_Public_Server_V1_SelectRequest.with({
                        $0.query = Room_Streams_Public_Server_V1_Query.with({
                            $0.limit = 50
                            $0.offset = 0
                            $0.order = .ascending
                            $0.condition = Room_Streams_Public_Server_V1_Condition.with({
                                $0.roomIds = [self.conference.data.roomData.roomId!]
                            })
                        })
                    }))

                    promise(.success(streams.streams))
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
                        let oldStatues = self.conference.data.conferenceSyncStatuses
                        self.conference.data.conferenceSyncStatuses = ConferenceSyncStatuses(streams: .loading, connections: oldStatues.connections)
                    }
                    .flatMap(maxPublishers: .max(1)) { (_) in
                        return self.loadInitialState()
                    }
                    .tap { (streams) in
                        let oldStatues = self.conference.data.conferenceSyncStatuses
                        self.conference.data.conferenceSyncStatuses = ConferenceSyncStatuses(streams: .idle, connections: oldStatues.connections)
                        self.lastUpdate = Date()
                        self.conference.data.streams.value = streams
                    }
            })
            .map({
                _ in return ()
            })
            .eraseToAnyPublisher()
    }
    
    func startPacketProcessor(statusPublisher: AnyPublisher<SyncStatus, Never>) -> AnyPublisher<Void, Error> {
        return self.conference.data.streamPackets
            .receive(on: self.conference.serialQueue)
            .controlBuffer(statusPublisher) { status in
                return status == .idle ? .Passthrough : .Buffer
            }
            .collect(.byTime(RunLoop.current, .milliseconds(100)))
            .tryTap { (packets: [StreamPacket]) in
                var values = self.conference.data.streams.value
                packets.forEach { streamPacket in
                    switch streamPacket {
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
                            return value.id == createPacket.stream.id
                        }
                        
                        if index != nil {
                            return
                        }
                        
                        values.append(createPacket.stream)
                        break
                    }
                }
                self.conference.data.streams.value = values
            }
            .map({ _ in
                return ()
            })
            .eraseToAnyPublisher()
    }
}
