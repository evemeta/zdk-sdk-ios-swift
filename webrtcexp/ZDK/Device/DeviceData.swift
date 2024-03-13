//
//  DeviceData.swift
//  webrtcexp
//
//  Created by Sylwia Fluder on 05/02/2024.
//

import Foundation
import WebRTC
import Combine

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

    internal var constraints: VideoConstraints? = nil
    internal let factory: RTCPeerConnectionFactory
    internal let localMediaStream: RTCMediaStream
    internal var localVideoCapturer: RTCVideoCapturer?
    
    init(_ customAudioDevice: RTCAudioDevice? = nil) {
        let videoEncoderFactory = RTCDefaultVideoEncoderFactory()
        let videoDecoderFactory = RTCDefaultVideoDecoderFactory()
        self.factory = RTCPeerConnectionFactory(encoderFactory: videoEncoderFactory, decoderFactory: videoDecoderFactory, audioDevice: customAudioDevice)
        self.localMediaStream = self.factory.mediaStream(withStreamId: "zdk_mediastream_01")
    }
    
}
