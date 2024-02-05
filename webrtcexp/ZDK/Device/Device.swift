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
    let data: DeviceData
    private let rtcAudioSession =  RTCAudioSession.sharedInstance()
            
    init(customAudioDevice: RTCAudioDevice? = nil) throws {
        print("Device:init")
        self.data = DeviceData(customAudioDevice)
      
        self.data.availableCameras = AVCaptureDevice.DiscoverySession(
            deviceTypes: [
                .builtInWideAngleCamera,
                .builtInTelephotoCamera,
                .external
            ],
            mediaType: .video,
            position: .unspecified).devices.map { Camera(device: $0) }
        if let frontCamera = self.data.availableCameras.first(where: { $0.device.position == .front })?.device {
            self.data.selectedCamera = frontCamera
        } else if let camera = self.data.availableCameras.first?.device {
            self.data.selectedCamera = camera
        } else {
            throw DevicePermissionError.deviceUnavailable
        }

    }
    
    internal func checkAndRequestPermission(_ type: AVMediaType) async throws {
        let status = AVCaptureDevice.authorizationStatus(for: type)
        self.data.deviceAuth[type]!.value = status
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
