//
//  Transceivers.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 02/01/2024.
//

import Foundation
import Combine
import WebRTC
import zdkpb

class Transceivers {
    
    static func adjust(receiverConnection: ReceiverPeerConnection, toAdd: [SfuSub], toRemove: [SfuSub]) -> (addRequests: [Sfu_Public_Server_V1_StreamInfo], removeRequests: [Sfu_Public_Server_V1_StreamInfo]){
        let getTransceiverAndActivate: (RTCRtpMediaType, String) -> RTCRtpTransceiver = { kind, userId in
            var unusedTranscivers = receiverConnection.unusedTranscivers[kind]!
            var usedTranscivers = receiverConnection.usedTranscivers[kind]!
            var usedTransciversByUser = usedTranscivers[userId] ?? []
            
            defer {
                receiverConnection.unusedTranscivers[kind] = unusedTranscivers
                usedTranscivers[userId] = usedTransciversByUser
                receiverConnection.usedTranscivers[kind] = usedTranscivers
                receiverConnection.unusedTranscivers[kind] = unusedTranscivers
            }
            
            if !unusedTranscivers.isEmpty {
                let freeTransciver = unusedTranscivers.removeFirst()
                usedTransciversByUser.append(freeTransciver)
                freeTransciver.setDirection(.recvOnly, error: nil)
                
                return freeTransciver
            } else {
                if !usedTransciversByUser.isEmpty {
                    fatalError("usedTransciversByUser.count > 1: not implemented (sub)")
                }
                let transceiverInit = RTCRtpTransceiverInit()
                transceiverInit.direction = .recvOnly
                let freeTransciver = receiverConnection.peerConnection.addTransceiver(of: kind, init: transceiverInit)!
                usedTransciversByUser.append(freeTransciver)
     
                return freeTransciver
            }
        }
        let getTransceiverAndDeactivate: (RTCRtpMediaType, String) -> RTCRtpTransceiver? = { kind, userId in
            var unusedTranscivers = receiverConnection.unusedTranscivers[kind]!
            var usedTranscivers = receiverConnection.usedTranscivers[kind]!
            var usedTransciversByUser = usedTranscivers[userId] ?? []
            
            defer {
                receiverConnection.unusedTranscivers[kind] = unusedTranscivers
                usedTranscivers[userId] = usedTransciversByUser
                receiverConnection.usedTranscivers[kind] = usedTranscivers
                receiverConnection.unusedTranscivers[kind] = unusedTranscivers
            }
            
            if usedTransciversByUser.isEmpty {
                return nil
            }
            //TODO: If there are multiple video/audio tracks this will fail
        
            if usedTransciversByUser.count > 1 {
                print(usedTransciversByUser)
                fatalError("usedTransciversByUser.count > 1: not implemented (unsub)")
            }
            
            let usedTransciver = usedTransciversByUser.removeFirst()
            usedTransciver.setDirection(.inactive, error: nil)
            unusedTranscivers.append(usedTransciver)
            
            return usedTransciver
        }
        
        let addRequests = toAdd.map { sfuSub in
            return Sfu_Public_Server_V1_StreamInfo.with{
                $0.userID = sfuSub.userId
                $0.type = sfuSub.kind == .video ? .camera : .audio
                $0.mid = getTransceiverAndActivate(sfuSub.kind == .video ? .video : .audio, sfuSub.userId).mid
            }
        }
        
        let removeRequests = toRemove.map { sfuSub in
            _ = getTransceiverAndDeactivate(sfuSub.kind == .video ? .video : .audio, sfuSub.userId)
            return Sfu_Public_Server_V1_StreamInfo.with{
                $0.userID = sfuSub.userId
                $0.type = sfuSub.kind == .video ? .camera : .audio
            }
        }
        
        return (addRequests, removeRequests)
    }
}
