//
//  Device.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 01/12/2023.
//

import Foundation
import WebRTC
import Combine
import os

public enum DevicePermissionError: Error {
    case userDenied
    case previouslyDenied
    case deviceUnavailable
}

public struct Camera {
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

public typealias CombinedDeviceActions = DeviceActions & AudioDeviceActions & VideoDeviceActions

public protocol Device {
    var data: DeviceData { get }
    var actions: CombinedDeviceActions { get }
}

public func createDevice() throws -> Device  {
    do {
        return try _Device()
    }
     catch {
        fatalError("failed to init device module: \(error)")
    }
}


class _Device: Module<DeviceEvents>, Device {
    private static let logger = Logger(subsystem: "com.evemeta.zdk", category: String(describing: Device.self))
    let _data: DeviceData
    private let rtcAudioSession =  RTCAudioSession.sharedInstance()
    public internal(set) lazy var actions: CombinedDeviceActions = { _DeviceActions(parent: self) }()
    
    var data: DeviceData {
        get {
            return self._data
        }
    }
    
    init(customAudioDevice: RTCAudioDevice? = nil) throws {
        print("Device:init")
        self._data = DeviceData(customAudioDevice)

        self._data.availableCameras = AVCaptureDevice.DiscoverySession(
            deviceTypes: [
                .builtInWideAngleCamera,
                .builtInTelephotoCamera,
                .external
            ],
            mediaType: .video,
            position: .unspecified).devices.map { Camera(device: $0) }
        if let frontCamera = self._data.availableCameras.first(where: { $0.device.position == .front })?.device {
            self._data.selectedCamera = frontCamera
        } else if let camera = self._data.availableCameras.first?.device {
            self._data.selectedCamera = camera
        } else {
            #if targetEnvironment(simulator)
            print("DevicePermissionError.deviceUnavailable should be thrown, be we're in simulator")
            #else
            throw DevicePermissionError.deviceUnavailable
            #endif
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
