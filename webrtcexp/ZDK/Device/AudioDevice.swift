//
//  AudioDevice.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 01/12/2023.
//

import Foundation
import WebRTC

struct AudioConstraints {
    let echoCancellation: Bool
    let autoGainControl: Bool
    let noiseSuppression: Bool
    
    init(echoCancellation: Bool = true, autoGainControl: Bool = true, noiseSuppression: Bool = true) {
        self.echoCancellation = echoCancellation
        self.autoGainControl = autoGainControl
        self.noiseSuppression = noiseSuppression
    }
    
    fileprivate func toRTCMediaConstraints() -> RTCMediaConstraints {
        let d: [String:String] = [
            "kGoogEchoCancellation": self.echoCancellation ? "kValueTrue" : "kValueFalse",
            "kAutoGainControl":      self.autoGainControl  ? "kValueTrue" : "kValueFalse",
            "kNoiseSuppression":     self.noiseSuppression ? "kValueTrue" : "kValueFalse",
        ]
        
        return RTCMediaConstraints(mandatoryConstraints: d, optionalConstraints: nil)
    }
}

extension Device {
    
    private func createLocalAudioTrack(constraints: AudioConstraints = AudioConstraints()) -> RTCAudioTrack {
        let audioSource = Device.factory.audioSource(with: constraints.toRTCMediaConstraints())
        return Device.factory.audioTrack(with: audioSource, trackId: "zdk_audio_track_01")
    }
    
    func muteMic(){
        if let audioTrack = self._localAudioTrack.value {
            audioTrack.isEnabled = false
            _localAudioMuted.value = true
        }
    }
    
    func unmuteMic(){
        if let audioTrack = self._localAudioTrack.value {
            audioTrack.isEnabled = true
            _localAudioMuted.value = false
        }
    }
    
    func turnOffMic(){
        if let audioTrack = self._localAudioTrack.value {
            self._localAudioTrack.value = nil
            self.localMediaStream.removeAudioTrack(audioTrack)
        }
    }
    
    func turnOnMic(constraints: AudioConstraints = AudioConstraints()) async throws {
        try await self.checkAndRequestPermission(.audio)
        
        self.turnOffMic()
        let audioTrack = self.createLocalAudioTrack(constraints: constraints)
        self._localAudioTrack.value = audioTrack
        self.localMediaStream.addAudioTrack(audioTrack)
    }
    
}
