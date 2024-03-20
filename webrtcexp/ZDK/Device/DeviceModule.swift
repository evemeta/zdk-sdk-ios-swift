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

public enum DeviceError: Error {
    case permissionUserDenied
    case permissionPreviouslyDenied
    case deviceUnavailable
    case notSupportedWithCustomAudioDevice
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

public protocol DeviceModule {
    var data: DeviceData { get }
    var actions: CombinedDeviceActions { get }
}

public func createDeviceModule(customAudioDevice: RTCAudioDevice? = nil) throws -> DeviceModule  {
    do {
        return try _DeviceModule(customAudioDevice: customAudioDevice)
    }
     catch {
        fatalError("failed to init device module: \(error)")
    }
}


class _DeviceModule: Module<DeviceEvents>, DeviceModule {
    static let logger = Logger(subsystem: "com.evemeta.zdk", category: String(describing: DeviceModule.self))
    
    let serialQueue = DispatchQueue(label: "serial")
    let _data: DeviceData
    private let rtcAudioSession =  RTCAudioSession.sharedInstance()
    private let audioSession =  AVAudioSession.sharedInstance()
    public internal(set) lazy var actions: CombinedDeviceActions = { _DeviceActions(parent: self) }()
    
    var data: DeviceData {
        get {
            return self._data
        }
    }
    
    init(customAudioDevice: RTCAudioDevice? = nil) throws {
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
            throw DeviceError.deviceUnavailable
            #endif
        }
        super.init()
        self.updateAudioSession()

    }
    
    func updateAudioSession() {
//        do {
//            try self.audioSession.setCategory(.playAndRecord, mode: .videoChat, options: [.allowBluetooth, .allowBluetoothA2DP, .defaultToSpeaker])
//            try self.audioSession.setActive(true)
//        }catch{
//            _Device.logger.error("Error changing AudioSession category: \(error)")
//        }
        
        
//        self.rtcAudioSession.useManualAudio = true
//        self.rtcAudioSession.isAudioEnabled = false
        
////        self.rtcAudioSession.
//        print(self.rtcAudioSession.currentRoute)
////        self.rtcAudioSession.setOutputDataSource(AVAudioSessionDataSourceDescription)
        self.rtcAudioSession.lockForConfiguration()
        do{
            let config = RTCAudioSessionConfiguration.webRTC()
            config.category = AVAudioSession.Category.playAndRecord.rawValue
            config.categoryOptions = self._data.selectedSpeaker == .earSpeaker ? [.allowBluetooth, .allowBluetoothA2DP] : [.allowBluetooth, .allowBluetoothA2DP, .defaultToSpeaker]
            config.mode = AVAudioSession.Mode.voiceChat.rawValue
            RTCAudioSessionConfiguration.setWebRTC(config)
            try self.rtcAudioSession.setConfiguration(config, active: true)
        }catch{
            _DeviceModule.logger.error("Error changing AVAudioSession category: \(error)")
        }
        self.rtcAudioSession.unlockForConfiguration()
    }
    
}
