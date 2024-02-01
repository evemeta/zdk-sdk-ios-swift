//
//  Device.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 01/12/2023.
//

import Foundation
import WebRTC
import Combine

enum DevicePermissionError: Error {
    case userDenied
    case previouslyDenied
    case deviceUnavailable
}

struct Camera {
    let deviceId: String
    let name: String
    internal let device: AVCaptureDevice
    
    init(device: AVCaptureDevice) {
        self.deviceId = device.uniqueID
        self.name = device.localizedName
        self.device = device
    }
}

private let x = RTCInitializeSSL()

class Device {
    internal let factory: RTCPeerConnectionFactory
    
    private let rtcAudioSession =  RTCAudioSession.sharedInstance()
    
    let deviceAuth: [AVMediaType:CurrentValueSubject<AVAuthorizationStatus, Never>] = [
        .video: CurrentValueSubject<AVAuthorizationStatus, Never>(.notDetermined),
        .audio: CurrentValueSubject<AVAuthorizationStatus, Never>(.notDetermined)
    ]
    
    internal let localMediaStream: RTCMediaStream
    @Published var localAudioTrack: RTCAudioTrack? = nil
    @Published var localAudioMuted: Bool = false
    @Published var localVideoTrack: RTCVideoTrack? = nil
    @Published var localVideoMuted: Bool = false
    @Published var availableCameras: [Camera] = []

    @Published var selectedCamera: AVCaptureDevice? = nil
    internal var localVideoCapturer: RTCCameraVideoCapturer?
    internal var constraints: VideoConstraints? = nil
    
    init(customAudioDevice: RTCAudioDevice? = nil) throws {
        print("Device:init")
        let videoEncoderFactory = RTCDefaultVideoEncoderFactory()
        let videoDecoderFactory = RTCDefaultVideoDecoderFactory()
        self.factory = RTCPeerConnectionFactory(encoderFactory: videoEncoderFactory, decoderFactory: videoDecoderFactory, audioDevice: customAudioDevice)
        self.localMediaStream = self.factory.mediaStream(withStreamId: "zdk_mediastream_01")
        self.availableCameras = AVCaptureDevice.DiscoverySession(
            deviceTypes: [
                .builtInWideAngleCamera,
                .builtInTelephotoCamera,
                .external
            ],
            mediaType: .video,
            position: .unspecified).devices.map { Camera(device: $0) }
        if let frontCamera = self.availableCameras.first(where: { $0.device.position == .front })?.device {
            self.selectedCamera = frontCamera
        } else if let camera = self.availableCameras.first?.device {
            self.selectedCamera = camera
        } else {
            throw DevicePermissionError.deviceUnavailable
        }
        
    }
    
    internal func checkAndRequestPermission(_ type: AVMediaType) async throws {
        let status = AVCaptureDevice.authorizationStatus(for: type)
        self.deviceAuth[type]!.value = status
        switch status {
        case .authorized:
            break
        case .notDetermined:
            let granted = await AVCaptureDevice.requestAccess(for: type)
            if !granted {
                throw DevicePermissionError.userDenied
            }
        default:
            throw DevicePermissionError.previouslyDenied
        }
    }
    
    
    
    private func updateAudioSession() {
        print(self.rtcAudioSession)
        print(self.rtcAudioSession.currentRoute)
//        self.rtcAudioSession.setOutputDataSource(AVAudioSessionDataSourceDescription)
        self.rtcAudioSession.lockForConfiguration()
        
        self.rtcAudioSession.unlockForConfiguration()
    }
    
}


// uzyc switcha tylko do swipe camerki tyl / przod
// zapisac constrainty przy turnOnCam i uzyc ich nastepnym razem
// zmapowac device'y do id
// zmergowac sie ze zmianami Patryka
