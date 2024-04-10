//
//  ConferenceSpeakersManager.swift
//  ZDK
//
//  Created by Patryk Rogalski on 02/04/2024.
//

import Foundation
import Combine


extension _ConferenceModule {
    func startSpeakerDataProcessor(){
        self.device.data.$localAudioTrack
            .tap { audioTrack in
                if audioTrack == nil {
                    self.data.localSpeaker = Speaker(userId: self.data.userData.clientId ?? "", audioLevel: 0, local: true)
                }
            }
            .mapToVoid()
            .eraseToAnyPublisher()
            .emptySink()
            .store(in: &self.roomCancellableSet)
        
        SpeakerDataProcessor
            .start(conference: self)
            .emptySink()
            .store(in: &self.roomCancellableSet)
    }
}

class SpeakerDataProcessor {
    static func start(conference: _ConferenceModule) -> AnyPublisher<Void, Never>{
        Publishers.CombineLatest(conference.data.$localSpeaker, conference.data.$remoteSpeakers)
            .tap { (localSpeaker, remoteSpeakers) in
                var speakers = remoteSpeakers
                if localSpeaker != nil {
                    speakers.append(localSpeaker!)
                }
                
                var currentSpeaker: Speaker?
                for speaker in speakers {
                    if (speaker.audioLevel > conference.data.speakerAudioLevelThreshold && currentSpeaker == nil) || (currentSpeaker != nil && currentSpeaker!.audioLevel < speaker.audioLevel) {
                        currentSpeaker = speaker
                    }
                }
                
                conference.data.currentSpeaker = currentSpeaker
                conference.data.speakers = speakers
            }
            .mapToVoid()
            .eraseToAnyPublisher()
    }
}
