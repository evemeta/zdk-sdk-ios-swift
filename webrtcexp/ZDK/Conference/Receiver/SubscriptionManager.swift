//
//  SubscriptionManager.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 02/01/2024.
//

import Foundation
import zdkpb
import Combine
//import CombineExt

enum SfuSubKind {
    case audio
    case video
}

struct SfuSub {
    let userId: String
    let kind: SfuSubKind
}

extension SfuSub: Equatable {
    static func ==(ls: SfuSub, rs: SfuSub) -> Bool {
        return ls.userId == rs.userId && ls.kind == rs.kind
    }
}

extension Array where Element == Room_Streams_Public_Server_V1_Stream {
    func toSfuSubs() -> [SfuSub] {
        return self.map { stream in
            return SfuSub(userId: stream.userID, kind: stream.kind == .video ? .video : .audio)
        }
    }
}

extension Array where Element == Sfu_Public_Server_V1_StreamInfo {
    func toSfuSubs() -> [SfuSub] {
        return self.map { stream in
            return SfuSub(userId: stream.userID, kind: stream.type == .camera ? .video : .audio)
        }
    }
}

extension ReceiverPeerConnection {
    
    func startSubscriptionManager(){
        SubscriptionManager.start(receiverConnection: self).sink { completion in
            switch completion{
            case .finished:
                self.log("SubscriptionManager finished")
                break
            case .failure(let error):
                self.log("SubscriptionManager finished with failure \(error)")
                break
            }
        } receiveValue: { subs in
            
        }.store(in: &self.cancellableSet)

    }
}

class SubscriptionManager {
    static func createComparisonOfSfuSubs(newSubs: [SfuSub], activeSubs: [SfuSub]) -> (added: [SfuSub], removed: [SfuSub]) {
        let added = newSubs.filter { sub in !activeSubs.contains { $0 == sub } }
        let removed = activeSubs.filter { sub in !newSubs.contains { $0 == sub } }
        return (added, removed)
    }
    
    //TODO: handle case when sub fails to return transicivers to unused
    static func start(receiverConnection: ReceiverPeerConnection) -> AnyPublisher<[SfuSub], ReceiverError> {
        let userId = receiverConnection.data.clientId.value
        let otherMemberStreams = receiverConnection.data.streams.map { streams in
            return streams.filter { stream in
                return stream.userID != userId
            }
        }
        
        let otherMemberTransmitConnections = receiverConnection.data.connections.map { connections in
            connections.filter { connection in
                connection.userID != userId && connection.kind == .transmit
            }
        }
        
        return Publishers.CombineLatest(otherMemberStreams, otherMemberTransmitConnections)
            .map({ (streams, connections) in
                let streamsWithConnections = streams.filter { stream in
                    return connections.first { connection in return connection.userID == stream.userID } != nil
                }
                let newSubs = streamsWithConnections.toSfuSubs()
                let activeSubs = receiverConnection.activeSfuSubs
                let changes = createComparisonOfSfuSubs(newSubs: newSubs, activeSubs: activeSubs)
                
                return changes
            })
            .filter { (added: [SfuSub], removed: [SfuSub]) in
                return !(added.isEmpty || removed.isEmpty)
            }
            .map { (added, removed) in
                receiverConnection.log("started subscribing. Changes: \n\n[+]\(added)\n\n[-]\(removed)")
                let changesInStreamInfo = Transceivers.adjust(receiverConnection: receiverConnection, toAdd: added, toRemove: removed)
                return changesInStreamInfo
            }.flatMap { (addRequests, removalRequests) in
                return Future<Sfu_Public_Server_V1_StreamsPacket, ReceiverError> { promise in
                    Task{
                        promise(.success(try await receiverConnection.renegotiate(addRequests: addRequests, removeRequests: removalRequests) as Sfu_Public_Server_V1_StreamsPacket))
                    }
                }
            }.map { (streams: Sfu_Public_Server_V1_StreamsPacket) in
                let addedInSubs = streams.addRequests.toSfuSubs()
                let removedInSubs = streams.removalRequests.toSfuSubs()
                receiverConnection.log("activeSfuSubs updated, acceptedChanges: \n\n[+]\(addedInSubs)\n\n[-]\(removedInSubs)")
                var updatedRemoved = receiverConnection.activeSfuSubs.filter { currentSfuSub in
                    return !removedInSubs.contains { removedSub in return removedSub == currentSfuSub }
                }
                addedInSubs.forEach { newSub in updatedRemoved.append(newSub) }
                receiverConnection.activeSfuSubs = updatedRemoved
                return updatedRemoved
            }
            .delay(for: .milliseconds(500), scheduler: RunLoop.current)
            .eraseToAnyPublisher()
    }
}
