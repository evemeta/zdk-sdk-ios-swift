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
    internal let _localAudioTrack = CurrentValueSubject<RTCAudioTrack?, Never>(nil)
    internal let _localAudioMuted = CurrentValueSubject<Bool, Never>(false)
    internal let _localVideoTrack = CurrentValueSubject<RTCVideoTrack?, Never>(nil)
    internal let _localVideoMuted = CurrentValueSubject<Bool, Never>(false)
    internal var localVideoCapturer: RTCVideoCapturer?
    var currentVideoConstrains: VideoConstraints?
    
    var localAudioTrack: ReadOnlyCurrentValueSubject<RTCAudioTrack?, Never> {
        get{
            ReadOnlyCurrentValueSubject<RTCAudioTrack?, Never>(self._localAudioTrack)
        }
    }    
    var localVideoTrack: ReadOnlyCurrentValueSubject<RTCVideoTrack?, Never> {
        get{
            ReadOnlyCurrentValueSubject<RTCVideoTrack?, Never>(self._localVideoTrack)
        }
    }
    var localVideoMuted: ReadOnlyCurrentValueSubject<Bool, Never> {
        get{
            ReadOnlyCurrentValueSubject<Bool, Never>(self._localVideoMuted)
        }
    }
    var localAudioMuted: ReadOnlyCurrentValueSubject<Bool, Never> {
        get{
            ReadOnlyCurrentValueSubject<Bool, Never>(self._localAudioMuted)
        }
    }
    
    init(customAudioDevice: RTCAudioDevice? = nil){
        print("Device:init")
        let videoEncoderFactory = RTCDefaultVideoEncoderFactory()
        let videoDecoderFactory = RTCDefaultVideoDecoderFactory()
        self.factory = RTCPeerConnectionFactory(encoderFactory: videoEncoderFactory, decoderFactory: videoDecoderFactory, audioDevice: customAudioDevice)
        self.localMediaStream = self.factory.mediaStream(withStreamId: "zdk_mediastream_01")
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
