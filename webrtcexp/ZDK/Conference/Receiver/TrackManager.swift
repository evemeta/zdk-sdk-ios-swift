//
//  TrackManager.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 25/01/2024.
//

import Foundation
import Combine
import zdkpb
import WebRTC

extension ReceiverPeerConnection {
    
    func startTrackManager(){
        TrackManager.start(receiverConnection: self).sink { completion in
            print("!!£@@@@!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!")
            self.log("TrackManager completion ->")
            switch completion{
            case .finished:
                self.log("TrackManager finished")
                break
            case .failure(let error):
                self.log("TrackManager finished with failure \(error)")
                break
            }
        } receiveValue: { membersWithMedia in
            self.data.membersWithMedia = membersWithMedia
            self.logger.debug("TrackManager receiveValue!!!!!!!!!!")
        }.store(in: &self.cancellableSet)
    }
}

class TrackManager {
    static func start(receiverConnection: ReceiverPeerConnection) -> AnyPublisher<[MemberWithMedia], Never> {
        let localTracksPublisher = Publishers.CombineLatest(receiverConnection.device._localAudioTrack, receiverConnection.device._localVideoTrack)
            .map {
                return $0
            }
        
        return Publishers.CombineLatest4(receiverConnection.data.streams, receiverConnection.data.connections, receiverConnection.$activeSfuSubs, localTracksPublisher)
            .receive(on: receiverConnection.serialQueue)
            .debounce(for: .milliseconds(100), scheduler: receiverConnection.serialQueue)
            .map({ streams, connections, subscriptions, localTracks in
                let clientId = receiverConnection.data.userData.clientId
                let clientVideoTrack = receiverConnection.device.localVideoTrack.value
                let clientAudioTrack = receiverConnection.device.localAudioTrack.value
                
                let members = receiverConnection.data.roomData.members.value
                let clientAudio = receiverConnection.data.getClientStream(.audio)
                let clientVideo = receiverConnection.data.getClientStream(.video)
                
                let getStatus: (String, Room_Streams_Public_Server_V1_Kind) -> (MediaStatus, RTCMediaStreamTrack?) = { userId, kind in
                    let stream = clientId == userId ? (kind == .audio ? clientAudio : clientVideo) : streams.first(where: {$0.userID == userId && $0.kind == kind})
                    let track = receiverConnection.data.getTrackFor(mediaType: kind == .audio ? .audio : .video, userId: userId)
                    let clientTrack = kind == .audio ? clientAudioTrack : clientVideoTrack
                    
                    if stream == nil {
                        return (.Unavailable, nil)
                    } else if stream!.status == .disabled {
                        return (.Disabled, nil)
                    } else if (clientId == userId && clientTrack != nil) || track != nil {
                        return (.Ready, userId == clientId ? clientTrack : track)
                    }
                    
                    return (.Loading, nil)
                }
                
                return members.map { member in
                    let (audioStatus, audioTrack) = getStatus(member.userID, .audio)
                    let (videoStatus, videoTrack) = getStatus(member.userID, .video)
                    
                    return MemberWithMedia(member: member, video: MemberVideoMedia(status: videoStatus, track: videoTrack as? RTCVideoTrack), audio: MemberAudioMedia(status: audioStatus, track: audioTrack as? RTCAudioTrack))
                }
            })
            .eraseToAnyPublisher()
    }
}
    
