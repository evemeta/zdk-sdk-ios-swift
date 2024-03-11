//
//  ConferenceStreamsManager.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 01/03/2024.
//

import Foundation
import zdkpb
import Combine

extension _Conference {
    func startStreamsManager() {
        Publishers.CombineLatest(self.data.roomData.$status, self.data.$conferenceSyncStatuses)
            .debounce(for: .milliseconds(100), scheduler: self.serialQueue)
            .filter { (roomStatus, conferenceSyncStatuses) in
                roomStatus == .ready && conferenceSyncStatuses.streams == .idle
            }
            .flatMap(maxPublishers: .max(1), { (_, _) in
                return Just("")
                    .setFailureType(to: Error.self)
                    .tap {
                        let oldStatues = conference.data.conferenceSyncStatuses
                        conference.data.conferenceSyncStatuses = ConferenceSyncStatuses(streams: .loading, connections: oldStatues.connections)
                    }
                    .flatMap(maxPublishers: .max(1)) { (_) in
                        return ConferenceStreamsManager.loadInitialState(conference: self)
                    }
                    .tap { (streams) in
                        let oldStatues = conference.data.conferenceSyncStatuses
                        conference.data.conferenceSyncStatuses = ConferenceSyncStatuses(streams: .idle, connections: oldStatues.connections)
                        conference.data.streams.value = streams
                    }
            })
            .eraseToAnyPublisher()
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
        
        
//        @Published var canProcess = false
//        Publishers.CombineLatest(self.data.$conferenceSyncStatuses, self.data.streamPackets).buffer(size: <#T##Int#>, prefetch: <#T##Publishers.PrefetchStrategy#>, whenFull: <#T##Publishers.BufferingStrategy<Published<ConferenceSyncStatuses>.Publisher.Failure>#>)
        
    }
    
    
}

class ConferenceStreamsManager {
    static func loadInitialState(conference: _Conference) -> Future<[Room_Streams_Public_Server_V1_Stream], Error> {
        return Future<[Room_Streams_Public_Server_V1_Stream], Error> { promise in
            Task {
                //        var oldStatues = conference.data.conferenceSyncStatuses
                //        conference.data.conferenceSyncStatuses = ConferenceSyncStatuses(streams: .loading, connections: oldStatues.connections)
                do {
                    let streams = try await conference.streamsService.select(Room_Streams_Public_Server_V1_SelectRequest.with({
                        $0.query = Room_Streams_Public_Server_V1_Query.with({
                            $0.limit = 50
                            $0.offset = 0
                            $0.order = .ascending
                            $0.condition = Room_Streams_Public_Server_V1_Condition.with({
                                $0.roomIds = [conference.data.roomData.roomId!]
                            })
                        })
                    }))
                    promise(.success(streams.streams))
                } catch {
                    promise(.failure(error))
                }
                        
                //        conference.data.streams.value = streams.streams
                //        oldStatues = conference.data.conferenceSyncStatuses
                //        conference.data.conferenceSyncStatuses = ConferenceSyncStatuses(streams: .idle, connections: oldStatues.connections)
            }
        }
    }
    
    static func start(conference: _Conference){
        
    }
}
