//
//  AudioDevice.swift
//  ZDK
//
//  Created by Patryk Rogalski on 01/12/2023.
//

import Foundation
import WebRTC

/// AudioConstraints
///
/// Allows for customisation of microphone settings.
public struct AudioConstraints {
    let echoCancellation: Bool
    let autoGainControl: Bool
    let noiseSuppression: Bool
    
    /// AudioConstraints
    ///
    /// - Parameters:
    ///     - echoCancellation: When one or more audio streams is being played in the processes of various microphones, it is often desirable to attempt to remove all the sound being played from the input signals recorded by the microphones. By default this value is set to true.
    ///     - autoGainControl: Automatic gain control is often desirable on the input signal recorded by the microphone. By default this value is set to true.
    ///     - noiseSuppression: Noise suppression is often desirable on the input signal recorded by the microphone. By default this value is set to true.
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
    
    /// Sets the speaker device.
    ///
    /// Allows to override the default speaker output from `.earSpeaker` to `.speaker` or back.
    /// However, this works mearly as a suggestion to the system as if for example headphones are connected the output will automatically switch to them
    @DeviceActionsActor func setSpeaker(speakerType: SpeakerType)
    
    /// Sets microphone.
    ///
    /// Allows to override the default microphone for the call purposes.
    /// However once again, if a new microphone is connected (headphones, or a USB microphone) the system may choose to reroute to the new device.
    /// This case can be detected by listening to `onMicrophoneDeviceChange` by providing a delegate.
    ///
    /// - Throws: `DeviceError.deviceNotFound` if the provided `microphoneId` is invalid.
    @DeviceActionsActor func setMicrophone(microphoneId: String) throws
    
    /// Mutes microphone.
    ///
    /// This function only mutes the output at the source, the framework will still to continue sending silent audio to other partitipiants.
    /// Also, the microphone recording indicator will stay on. If the functionality of this in not desired we recommend using `turnOffMic()` as alternative.
    @DeviceActionsActor func muteMic()
    
    /// Unmutes microphone.
    ///
    /// If microphone was previously turned on using `turnOnMic()` and then muted using `muteMic()` this will unmute the microphone.
    @DeviceActionsActor func unmuteMic()
    
    /// Turns off microphone.
    ///
    /// If microphone was turned on this function will turn it off completly. After that no audio data will be recorded or sent to our servers.
    @DeviceActionsActor func turnOffMic()
    
    /// Turns on microphone
    ///
    /// Activates microphone by picking the device default unless it was previously specified by `setMicrophone()`.
    /// The device default choice may depend on whether the user is using headphones or bluetooth headphones in which case they will be used as default.
    /// If the selected microphone becomes unavailable the framework will once again switch to whether is available as the default.
    ///
    ///
    /// - Throws: `DeviceError.permissionUserDenied` if user just now denied access to the microphone, or `DeviceError.permissionPreviouslyDenied` if the microphone access was denied during the previosu attempt.
    @DeviceActionsActor func turnOnMic() async throws
    
    /// Turns on microphone
    ///
    /// Activates microphone by picking the device default unless it was previously specified by `setMicrophone()`.
    /// The device default choice may depend on whether the user is using headphones or bluetooth headphones in which case they will be used as default.
    /// If the selected microphone becomes unavailable the framework will once again switch to whether is available as the default.
    ///
    /// - Parameters:
    ///     - constraints: Audio constraints to specify recording settngs for microphone.
    ///
    /// - Throws: `DeviceError.permissionUserDenied` if user just now denied access to the microphone, or `DeviceError.permissionPreviouslyDenied` if the microphone access was denied during the previosu attempt, or `ConstraintError.invalid` if the `constraints` are invalid, or `ConstraintError.overConstrained` if given constraints cannot be used,
    @DeviceActionsActor func turnOnMic(constraints: AudioConstraints) async throws
    
}


extension _DeviceActions: AudioDeviceActions {
    
    private func createLocalAudioTrack(constraints: AudioConstraints = AudioConstraints()) -> RTCAudioTrack {
        let audioSource = self.parent.data.factory.audioSource(with: constraints.toRTCMediaConstraints())
        return self.parent.data.factory.audioTrack(with: audioSource, trackId: "zdk_audio_track_01")
    }
    
    public func setMicrophone(microphoneId: String) throws {
        self.parent.amIDead()
        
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
    
    public func setSpeaker(speakerType: SpeakerType) {
        self.parent.amIDead()
        
        if self.parent.data.selectedSpeaker == speakerType {
            return
        }
        
        self.parent.data.selectedSpeaker = speakerType
        self.parent.updateAudioSession()
    }
    
    public func muteMic(){
        self.parent.amIDead()
        
        if let audioTrack = self.parent.data.localAudioTrack {
            audioTrack.isEnabled = false
            self.parent.data.localAudioMuted = true
        }
    }
    
    public func unmuteMic(){
        self.parent.amIDead()
        
        if let audioTrack = self.parent.data.localAudioTrack {
            audioTrack.isEnabled = true
            self.parent.data.localAudioMuted = false
        }
    }
    
    public func turnOffMic(){
        self.parent.amIDead()
        
        if let audioTrack = self.parent.data.localAudioTrack {
            self.parent.data.localAudioTrack = nil
            self.parent.data.localMediaStream.removeAudioTrack(audioTrack)
        }
    }
    
    public func turnOnMic() async throws {
        try await self.turnOnMic(constraints: AudioConstraints())
    }
    
    public func turnOnMic(constraints: AudioConstraints = AudioConstraints()) async throws {
        self.parent.amIDead()
        
        try await self.checkAndRequestPermission(.audio)
        
        self.turnOffMic()
        let audioTrack = self.createLocalAudioTrack(constraints: constraints)
        self.parent.data.localAudioTrack = audioTrack
        self.parent.data.localMediaStream.addAudioTrack(audioTrack)
        
        try self.setMicrophone(microphoneId: self.parent._data.availableMicrophones.first!.deviceId)
    }
    
}
