//
//  DeviceData.swift
//  ZDK
//
//  Created by Sylwia Fluder on 05/02/2024.
//

import Foundation
import WebRTC
import Combine
import os

public struct Camera {
    public var deviceId: String {
        get { device.uniqueID }
    }
    public var name: String {
        get { device.localizedName }
    }
    
    internal let device: AVCaptureDevice

    internal init(device: AVCaptureDevice) {
        self.device = device
    }
}

extension Camera: Identifiable, Hashable {
    public var id: String {
        get {
            return self.deviceId
        }
    }
    
    public func hash(into hasher: inout Hasher) {
        return hasher.combine(id)
    }
    
    public static func == (lhs: Camera, rhs: Camera) -> Bool {
        return lhs.id == rhs.id
    }
}

public struct Microphone {
    public var deviceId: String {
        get { device.uid }
    }
    public var name: String {
        get { device.portName }
    }
    
    internal let device: AVAudioSessionPortDescription

    internal init(device: AVAudioSessionPortDescription) {
        self.device = device
    }
}

extension Microphone: Identifiable, Hashable {
    public var id: String {
        get {
            return self.deviceId
        }
    }
    
    public func hash(into hasher: inout Hasher) {
        return hasher.combine(id)
    }
    
    public static func == (lhs: Microphone, rhs: Microphone) -> Bool {
        return lhs.id == rhs.id
    }
}

public enum SpeakerType: String {
    case earSpeaker = "Ear Speaker"
    case speaker = "Speaker"
}

public class DeviceData {
    @Published public internal(set) var localAudioTrack: RTCAudioTrack? = nil
    @Published public internal(set) var localAudioMuted: Bool = false
    @Published public internal(set) var localVideoTrack: RTCVideoTrack? = nil
    @Published public internal(set) var localVideoMuted: Bool = false
    @Published public internal(set) var availableCameras: [Camera] = []
    @Published public internal(set) var availableMicrophones: [Microphone] = []
    @Published public internal(set) var selectedCamera: Camera? = nil
    @Published public internal(set) var selectedMicrophone: Microphone? = nil
    @Published var deviceAuth: [AVMediaType:CurrentValueSubject<AVAuthorizationStatus, Never>] = [
        .video: CurrentValueSubject<AVAuthorizationStatus, Never>(.notDetermined),
        .audio: CurrentValueSubject<AVAuthorizationStatus, Never>(.notDetermined)
    ]
    @Published public var selectedSpeaker: SpeakerType = .earSpeaker

    var constraints: CameraConstraints? = nil
    let factory: RTCPeerConnectionFactory
    let localMediaStream: RTCMediaStream
    var localVideoCapturer: RTCVideoCapturer?
    let customAudioDevice: RTCAudioDevice?
    
    
    init(_ customAudioDevice: RTCAudioDevice? = nil) {
//        RTCSetMinDebugLogLevel(.verbose)
        if customAudioDevice == nil {
            self.customAudioDevice = nil//AUAudioUnitRTCAudioDevice()
        }else{
            self.customAudioDevice = customAudioDevice
        }
        
        let videoEncoderFactory = RTCDefaultVideoEncoderFactory()
        let videoDecoderFactory = RTCDefaultVideoDecoderFactory()
        let simulcastVideoEncoderFactory = RTCVideoEncoderFactorySimulcast(primary: videoEncoderFactory, fallback: videoEncoderFactory)
        
        self.factory = RTCPeerConnectionFactory(encoderFactory: simulcastVideoEncoderFactory, decoderFactory: videoDecoderFactory, audioDevice: self.customAudioDevice)
        self.localMediaStream = self.factory.mediaStream(withStreamId: "zdk_mediastream_01")
        if self.customAudioDevice != nil {
            _DeviceModule.logger.info("Device initialized with custom RTCAudioDevice implementation \(self.customAudioDevice!.description)")
        }

    }
    
}
