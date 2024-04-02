//
//  AudioDevice.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 01/12/2023.
//

import Foundation
import WebRTC

public struct AudioConstraints {
    let echoCancellation: Bool
    let autoGainControl: Bool
    let noiseSuppression: Bool
    
    public init(echoCancellation: Bool = true, autoGainControl: Bool = true, noiseSuppression: Bool = true) {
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

public protocol AudioDeviceActions {
    func setSpeaker(speakerType: SpeakerType) throws
    func setMicrophone(microphoneId: String) throws
    func muteMic()
    func unmuteMic()
    func turnOffMic()
    func turnOnMic() async throws
    func turnOnMic(constraints: AudioConstraints) async throws
    func turnOnMic(constraints: AudioConstraints, onCompletion: @escaping (Result<Void, Error>) -> Void)
}


extension _DeviceActions: AudioDeviceActions {
    
    private func createLocalAudioTrack(constraints: AudioConstraints = AudioConstraints()) -> RTCAudioTrack {
        let audioSource = self.parent.data.factory.audioSource(with: constraints.toRTCMediaConstraints())
        return self.parent.data.factory.audioTrack(with: audioSource, trackId: "zdk_audio_track_01")
    }
    
    public func setMicrophone(microphoneId: String) throws {
        if self.parent.data.selectedMicrophone?.deviceId == microphoneId {
            return
        }
        
        let microphone = self.parent.data.availableMicrophones.first { microphone in
            microphone.deviceId == microphoneId
        }
        
        guard let microphone = microphone else { throw DeviceError.deviceNotFound }
        
        let oldDevice = self.parent.data.selectedMicrophone
        self.parent.data.selectedMicrophone = microphone
        self.parent.updateAudioSession()
        
        self.parent.events.forEach { delegate in
            delegate.onMicrophoneDeviceChange(oldDevice: oldDevice, currentDevice: self.parent.data.selectedMicrophone!, changedBySystem: false)
        }
    }
    
    public func setSpeaker(speakerType: SpeakerType) throws {
        if self.parent.data.customAudioDevice != nil {
            throw DeviceError.notSupportedWithCustomAudioDevice
        }
        
        self.parent.data.selectedSpeaker = speakerType
        (self.parent as! _DeviceModule).updateAudioSession()
    }
    
    public func muteMic(){
        if let audioTrack = self.parent.data.localAudioTrack {
            audioTrack.isEnabled = false
            self.parent.data.localAudioMuted = true
        }
    }
    
    public func unmuteMic(){
        if let audioTrack = self.parent.data.localAudioTrack {
            audioTrack.isEnabled = true
            self.parent.data.localAudioMuted = false
        }
    }
    
    public func turnOffMic(){
        if let audioTrack = self.parent.data.localAudioTrack {
            self.parent.data.localAudioTrack = nil
            self.parent.data.localMediaStream.removeAudioTrack(audioTrack)
        }
    }
    
    public func turnOnMic() async throws {
        try await self.turnOnMic(constraints: AudioConstraints())
    }
    
    public func turnOnMic(constraints: AudioConstraints = AudioConstraints()) async throws {
        print("turnOnMic start")
        try await self.checkAndRequestPermission(.audio)
        
        self.turnOffMic()
        let audioTrack = self.createLocalAudioTrack(constraints: constraints)
        self.parent.data.localAudioTrack = audioTrack
        self.parent.data.localMediaStream.addAudioTrack(audioTrack)
        print("turnOnMic done")
        
        try self.setMicrophone(microphoneId: self.parent._data.availableMicrophones.first!.deviceId)
    }
    
    public func turnOnMic(constraints: AudioConstraints = AudioConstraints(), onCompletion: @escaping (Result<Void, Error>) -> Void){

        Task{
            do {
                try await self.turnOnMic(constraints: constraints)
                onCompletion(.success(()))
            }catch{
                onCompletion(.failure(error))
            }
        }
    }
    
}
