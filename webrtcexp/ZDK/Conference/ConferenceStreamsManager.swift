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

extension _Conference {
    func startStreamsManager() {
        let statusPublisher = self.data.$conferenceSyncStatuses
            .map({ conferenceSyncStatuses in
                conferenceSyncStatuses.streams
            })
            .removeDuplicates()
            .eraseToAnyPublisher()
        
        let streamsManager = ConferenceStreamsManager(conference: self)
        streamsManager
            .startFetcher(statusPublisher: statusPublisher)
            .sink { completion in
                _Conference.logger.debug("ConferenceStreamsManager completion ->")
                switch completion{
                case .finished:
                    _Conference.logger.debug("ConferenceStreamsManager finished")
                    break
                case .failure(let error):
                    _Conference.logger.error("ConferenceStreamsManager finished with failure \(error)")
                    break
                }
            } receiveValue: { _ in
                _Conference.logger.debug("ConferenceStreamsManager receiveValue!!!!!!!!!!")
            }.store(in: &self.cancellableSet)
        
        streamsManager.startPacketProcessor(statusPublisher: statusPublisher)
            .sink { completion in
                _Conference.logger.debug("ConferenceStreamsManager streams completion ->")
                switch completion{
                case .finished:
                    _Conference.logger.debug("ConferenceStreamsManager streams finished")
                    break
                case .failure(let error):
                    _Conference.logger.error("ConferenceStreamsManager streams finished with failure \(error)")
                    break
                }
            } receiveValue: { (_) in
                _Conference.logger.debug("ConferenceStreamsManager streams receiveValue!!!!!!!!!!")
            }.store(in: &self.cancellableSet)

    }
    
    
}

class ConferenceStreamsManager {
    private let conference: _Conference
    private var lastUpdate = Date()
    
    init(conference: _Conference) {
        self.conference = conference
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
            .filter { (roomStatus, streamStatus) in
                roomStatus == .ready && streamStatus == .unknown
            }
            .map({ (roomStatus, streamStatus) in
                return roomStatus
            })
//            .removeDuplicates()
            .flatMap(maxPublishers: .max(1), { (_) in
                return Just("")
                    .setFailureType(to: Error.self)
                    .tap {
                        _Conference.logger.debug("ConferenceStreamsManager loading....")
                        let oldStatues = self.conference.data.conferenceSyncStatuses
                        self.conference.data.conferenceSyncStatuses = ConferenceSyncStatuses(streams: .loading, connections: oldStatues.connections)
                    }
                    .flatMap(maxPublishers: .max(1)) { (_) in
                        return self.loadInitialState()
                    }
                    .tap { (streams) in
                        let oldStatues = self.conference.data.conferenceSyncStatuses
                        self.conference.data.conferenceSyncStatuses = ConferenceSyncStatuses(streams: .idle, connections: oldStatues.connections)
                        _Conference.logger.debug("ConferenceStreamsManager streams: \(streams)")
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
            .controlBuffer(statusPublisher) { streamsStatus in
                _Conference.logger.debug("conference sync status changed: \(streamsStatus.rawValue)")
                return streamsStatus == .idle ? .Passthrough : .Buffer
            }
            .collect(.byTime(RunLoop.current, .milliseconds(100)))
            .tap { (streamPackets: [StreamPacket]) in
                var streams = self.conference.data.streams.value
                streamPackets.forEach { streamPacket in
                    switch streamPacket {
                    case .delete(let deletePacket):
                        print("deletePacket: \n\(deletePacket)")
                        var streamIndex = streams.firstIndex{ stream in
                            return stream.id == deletePacket.id
                        }
                        
                        guard var streamIndex = streamIndex else {
                            return
                        }
                        
                        streams.remove(at: streamIndex)
                        print("stream deleted")
                        break
                    case .update(let updatePacket):
                        print("updatePacket: \n\(updatePacket)")
                        let update = updatePacket.timeframe.complete.fromUnixNanoToDate
                        print("u  \(update.timeIntervalSince1970)")
                        print("lu \(self.lastUpdate.timeIntervalSince1970)")
                        
                        if update < self.lastUpdate {
                            return
                        }
                        
                        var streamIndex = streams.firstIndex{ stream in
                            return stream.id == updatePacket.id
                        }
                        
                        guard var streamIndex = streamIndex else {
                            return
                        }
           
                        
                        let newUpdateTime = Int64(update.timeIntervalSince1970.milliseconds)
                        if streams[streamIndex].updateTime > newUpdateTime {
                            return
                        }
                        
                        streams[streamIndex].status = updatePacket.status.value
                        streams[streamIndex].updateTime = newUpdateTime
                        print("stream updated")
                        
                        
                        
                        break
                    case .create(let createPacket):
                        print("createPacket: \n\(createPacket)")
                        var streamIndex = streams.firstIndex{ stream in
                            return stream.id == createPacket.stream.id
                        }
                        
                        if streamIndex != nil {
                            return
                        }
                        
                        streams.append(createPacket.stream)
                        break
                    }
                }
                self.conference.data.streams.value = streams
            }
            .map({ _ in
                return ()
            })
            .eraseToAnyPublisher()
    }
}
