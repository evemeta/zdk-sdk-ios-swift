//
//  SubscriptionManager.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 02/01/2024.
//

import Foundation
import zdkpb
import Combine
import CombineExt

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
            print("!!£@@@@!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!")
            self.log("SubscriptionManager completion ->")
            switch completion{
            case .finished:
                self.log("SubscriptionManager finished")
                break
            case .failure(let error):
                self.log("SubscriptionManager finished with failure \(error)")
                break
            }
        } receiveValue: { subs in
            self.logger.debug("SubscriptionManager receiveValue!!!!!!!!!!")
        }.store(in: &self.cancellableSet)
    }
}

struct AddedRemoved {
    let added: [SfuSub]
    let removed: [SfuSub]
}

extension AddedRemoved: Equatable {
    static func ==(ls: AddedRemoved, rs: AddedRemoved) -> Bool {
        return ls.added == rs.added && ls.removed == rs.removed
    }
}

class SubscriptionManager {
    static func createComparisonOfSfuSubs(newSubs: [SfuSub], activeSubs: [SfuSub]) -> AddedRemoved {
        let added = newSubs.filter { sub in !activeSubs.contains { $0 == sub } }
        let removed = activeSubs.filter { sub in !newSubs.contains { $0 == sub } }
        return AddedRemoved(added: added, removed: removed)
    }
    
    static func start(receiverConnection: ReceiverPeerConnection) -> AnyPublisher<[SfuSub], Error> {
        let userId = receiverConnection.data.userData.clientId
        let resubPublisher = CurrentValueSubject<Void, Never>(())
        let otherMemberStreams = Publishers.CombineLatest(receiverConnection.data.streams, resubPublisher).map { (streams, _) in
            return streams.filter { stream in
                return stream.userID != userId
            }
        }
        
        let otherMemberTransmitConnections = receiverConnection.data.connections.map { connections in
            connections.filter { connection in
                connection.userID != userId && connection.kind == .transmit
            }
        }
        
        return Publishers.CombineLatest4(otherMemberStreams, otherMemberTransmitConnections, receiverConnection.$communicationReady, receiverConnection.data.roomData.$status)
            .receive(on: receiverConnection.serialQueue)
            .filter { (_, _, communicationReady, roomStatus) in return communicationReady && roomStatus == .ready }
            .debounce(for: .milliseconds(50), scheduler: receiverConnection.serialQueue)
            .buffer(size: 1, prefetch: .byRequest, whenFull: .dropOldest)
            .flatMap(maxPublishers: .max(1)) { (streams, connections, connectionState, roomStatus) in
                return Just("")
                    .setFailureType(to: Error.self)
                    .map { _ in
                        let streamsWithConnections = streams.filter { stream in
                            return connections.first { connection in return connection.userID == stream.userID } != nil
                        }
                        let newSubs = streamsWithConnections.toSfuSubs()
                        let activeSubs = receiverConnection.data.activeSfuSubs
                        let changes: AddedRemoved = createComparisonOfSfuSubs(newSubs: newSubs, activeSubs: activeSubs)
                        return (changes)
                    }
                    .removeDuplicates()
                    .filter { (ar: AddedRemoved) in
                        return !ar.added.isEmpty || !ar.removed.isEmpty
                    }
                    .buffer(size: 1, prefetch: .byRequest, whenFull: .dropOldest)
                    .map { (ar: AddedRemoved) in
                        receiverConnection.logger.debug("[\(receiverConnection.data.roomData.status.rawValue)] started subscribing. Changes: \n\n[+]\(ar.added)\n\n[-]\(ar.removed)")
                        let changesInStreamInfo = Transceivers.adjust(receiverConnection: receiverConnection, toAdd: ar.added, toRemove: ar.removed)
                        return changesInStreamInfo
                    }
                    .flatMap(maxPublishers: .max(1)) { (addRequests: [Sfu_Public_Server_V1_StreamInfo], removalRequests: [Sfu_Public_Server_V1_StreamInfo]) in
                        return receiverConnection.renegotiate(addRequests: addRequests, removeRequests: removalRequests)
                    }
                    .map { (result: RenegotiateResult) in
                        let addedInSubs = result.succededAddRequests.toSfuSubs()
                        let removedInSubs = result.succededRemoveRequests.toSfuSubs()
                        receiverConnection.logger.debug("activeSfuSubs updated, acceptedChanges: \n\n[+]\(addedInSubs)\n\n[-]\(removedInSubs)")
                        var updatedRemoved = receiverConnection.data.activeSfuSubs.filter { currentSfuSub in
                            return !removedInSubs.contains { removedSub in return removedSub == currentSfuSub }
                        }
                        addedInSubs.forEach { newSub in updatedRemoved.append(newSub) }
                        
                        let failedAddSubs = result.failedAddSubscriptions.toSfuSubs()
                        receiverConnection.logger.debug("activeSfuSubs missingSubs: \n\n[?]\(failedAddSubs)")
                        if failedAddSubs.count > 0 {
                            _ = Transceivers.adjust(receiverConnection: receiverConnection, toAdd: [], toRemove: failedAddSubs)
                            resubPublisher.send(())
                        }
                        
                        receiverConnection.data.activeSfuSubs = updatedRemoved
                        return updatedRemoved
                    }
            }
            .delay(for: .milliseconds(500), scheduler: receiverConnection.serialQueue)
            .eraseToAnyPublisher()
        
//        return Publishers.CombineLatest3(otherMemberStreams, otherMemberTransmitConnections, receiverConnection.$communicationReady)
//            .receive(on: receiverConnection.serialQueue)
//            .filter { (_, _, communicationReady) in return communicationReady }
//            .debounce(for: .milliseconds(50), scheduler: receiverConnection.serialQueue)
//            .map { (streams, connections, connectionState) in
//                let streamsWithConnections = streams.filter { stream in
//                    return connections.first { connection in return connection.userID == stream.userID } != nil
//                }
//                let newSubs = streamsWithConnections.toSfuSubs()
//                let activeSubs = receiverConnection.activeSfuSubs
//                let changes: AddedRemoved = createComparisonOfSfuSubs(newSubs: newSubs, activeSubs: activeSubs)
//                return (changes)
//            }
//            .removeDuplicates()
//            .filter { (ar: AddedRemoved) in
//                return !ar.added.isEmpty || !ar.removed.isEmpty
//            }
//            .buffer(size: 1, prefetch: .byRequest, whenFull: .dropOldest)
//            .map { (ar: AddedRemoved) in
//                receiverConnection.logger.debug("started subscribing. Changes: \n\n[+]\(ar.added)\n\n[-]\(ar.removed)")
//                let changesInStreamInfo = Transceivers.adjust(receiverConnection: receiverConnection, toAdd: ar.added, toRemove: ar.removed)
//                return changesInStreamInfo
//            }
//            .flatMap(maxPublishers: .max(1)) { (addRequests: [Sfu_Public_Server_V1_StreamInfo], removalRequests: [Sfu_Public_Server_V1_StreamInfo]) in
//                receiverConnection.logger.debug("flatMap")
//                return receiverConnection.renegotiate(addRequests: addRequests, removeRequests: removalRequests)
//            }
//            .map { (streams: Sfu_Public_Server_V1_StreamsPacket) in
//                let addedInSubs = streams.addRequests.toSfuSubs()
//                let removedInSubs = streams.removalRequests.toSfuSubs()
//                receiverConnection.logger.debug("activeSfuSubs updated, acceptedChanges: \n\n[+]\(addedInSubs)\n\n[-]\(removedInSubs)")
//                var updatedRemoved = receiverConnection.activeSfuSubs.filter { currentSfuSub in
//                    return !removedInSubs.contains { removedSub in return removedSub == currentSfuSub }
//                }
//                addedInSubs.forEach { newSub in updatedRemoved.append(newSub) }
//                receiverConnection.activeSfuSubs = updatedRemoved
//                return updatedRemoved
//            }
//            .delay(for: .milliseconds(500), scheduler: receiverConnection.serialQueue)
//            .eraseToAnyPublisher()
    }
}
