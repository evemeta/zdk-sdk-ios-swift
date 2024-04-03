//
//  CorePeerConnectionIce.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 27/02/2024.
//

import Foundation
import Combine


extension CorePeerConnection {
    func setupIceCandidateListeners() {
        Publishers.CombineLatest(
            self.$hasRemoteOffer.filter({ hasRemoteOffer in hasRemoteOffer == true }),
            self.remoteIceCandidates.buffer(size: .max, prefetch: .byRequest, whenFull: .dropOldest)
        )
        .map({$1})
        .removeDuplicates()
        .sink { candidate in
            self.serialQueue.async {
                Task {
                    do {
                        try await self.peerConnection.add(candidate)
                    }catch{
                        _ConferenceModule.logger.error("failed to add icecandidate to peerconnection: \(error)")
                    }
                }
            }
        }
        .store(in: &self.cancellableSet)
        
        Publishers.CombineLatest(
            self.$hasRemoteOffer.filter({ hasRemoteOffer in hasRemoteOffer == true }),
            self.localIceCandidates.buffer(size: .max, prefetch: .byRequest, whenFull: .dropOldest)
        )
        .map({$1})
        .removeDuplicates()
        .sink { packet in
            self.serialQueue.async {
                Task {
                    do {
                        try await self.websocket.actions.sendPacket(packet, waitForAcknowledgePacket: true)
                    }catch{
                        _ConferenceModule.logger.error("failed to send icecandidate: \(error)")
                    }
                }
            }
        }
        .store(in: &self.cancellableSet)
    }
}
