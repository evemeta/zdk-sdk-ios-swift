//
//  DeviceData.swift
//  webrtcexp
//
//  Created by Sylwia Fluder on 05/02/2024.
//

import Foundation
import WebRTC
import Combine
import os

public enum SpeakerType {
    case earSpeaker
    case speaker
}

public class DeviceData {
    @Published public internal(set) var localAudioTrack: RTCAudioTrack? = nil
    @Published var localAudioMuted: Bool = false
    @Published public internal(set) var localVideoTrack: RTCVideoTrack? = nil
    @Published var localVideoMuted: Bool = false
    @Published public internal(set) var availableCameras: [Camera] = []
    @Published var selectedCamera: AVCaptureDevice? = nil
    @Published var deviceAuth: [AVMediaType:CurrentValueSubject<AVAuthorizationStatus, Never>] = [
        .video: CurrentValueSubject<AVAuthorizationStatus, Never>(.notDetermined),
        .audio: CurrentValueSubject<AVAuthorizationStatus, Never>(.notDetermined)
    ]
    @Published public var selectedSpeaker: SpeakerType = .earSpeaker

    var constraints: VideoConstraints? = nil
    let factory: RTCPeerConnectionFactory
    let localMediaStream: RTCMediaStream
    var localVideoCapturer: RTCVideoCapturer?
    let customAudioDevice: RTCAudioDevice?
    
    
    init(_ customAudioDevice: RTCAudioDevice? = nil) {
//        RTCSetMinDebugLogLevel(.verbose)
        if customAudioDevice == nil {
            self.customAudioDevice = nil //AUAudioUnitRTCAudioDevice()
        }else{
            self.customAudioDevice = customAudioDevice
        }
        
        let videoEncoderFactory = RTCDefaultVideoEncoderFactory()
        let videoDecoderFactory = RTCDefaultVideoDecoderFactory()
        self.factory = RTCPeerConnectionFactory(encoderFactory: videoEncoderFactory, decoderFactory: videoDecoderFactory, audioDevice: self.customAudioDevice)
        self.localMediaStream = self.factory.mediaStream(withStreamId: "zdk_mediastream_01")
        if self.customAudioDevice != nil {
            _DeviceModule.logger.info("Device initialized with custom RTCAudioDevice implementation \(self.customAudioDevice!.description)")
        }
    }
    
}
