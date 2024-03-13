//
//  ConfereceMembersWithMediaManager.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 28/02/2024.
//

import Foundation
import Combine
import zdkpb
import WebRTC

extension _Conference {
    
    func startMembersWithMediaManager(){
        MembersWithMediaManager.start(conference: self).sink { completion in
            _Conference.logger.debug("!!£@@@@!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!")
            _Conference.logger.debug("TrackManager completion ->")
            switch completion{
            case .finished:
                _Conference.logger.debug("TrackManager finished")
                break
            case .failure(let error):
                _Conference.logger.debug("TrackManager finished with failure \(error)")
                break
            }
        } receiveValue: { membersWithMedia in
            self.data.membersWithMedia = membersWithMedia
            _Conference.logger.debug("TrackManager receiveValue!!!!!!!!!!")
        }.store(in: &self.cancellableSet)
        
        self.data.streams.sink { completion in

        } receiveValue: { streams in
            streams.forEach { stream
            in
                print("stream: \(stream.userID) \(stream.status)")
            }
            print("===========")
        }.store(in: &self.cancellableSet)
    }
}

class MembersWithMediaManager {
    static func start(conference: _Conference) -> AnyPublisher<[MemberWithMedia], Never> {
        let localTracksPublisher = Publishers.CombineLatest(conference.device.data.$localAudioTrack, conference.device.data.$localVideoTrack)
            .map {
                return $0
            }
        
        return Publishers.CombineLatest4(conference.data.streams, conference.data.connections, conference.data.$activeSfuSubs, localTracksPublisher)
            .receive(on: conference.serialQueue)
            .debounce(for: .milliseconds(100), scheduler: conference.serialQueue)
            .map({ streams, connections, _, _ in
                print("MembersWithMediaManager refresh")
                let clientId = conference.data.userData.clientId
                let clientVideoTrack = conference.device.data.localVideoTrack
                let clientAudioTrack = conference.device.data.localAudioTrack

                let members = conference.data.roomData.members.value
                let clientAudio = conference.data.getClientStream(.audio)
                let clientVideo = conference.data.getClientStream(.video)
                
                streams.forEach { stream
                in
                    print("?? MembersWithMediaManager stream: \(stream.userID) \(stream.status)")
                }
                print("-----------------------")
                
                let getStatus: (String, Room_Streams_Public_Server_V1_Kind) -> (MediaStatus, RTCMediaStreamTrack?) = { userId, kind in
                    let stream = clientId == userId ? (kind == .audio ? clientAudio : clientVideo) : streams.first(where: {$0.userID == userId && $0.kind == kind})
                    let track = conference.data.getTrackFor(mediaType: kind == .audio ? .audio : .video, userId: userId)
                    let clientTrack = kind == .audio ? clientAudioTrack : clientVideoTrack
                    
                    print("-- MembersWithMediaManager stream: \(stream?.userID) \(stream?.status)")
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
