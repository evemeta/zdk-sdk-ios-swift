//
//  Device.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 01/12/2023.
//

import Foundation
import AVFoundation
import WebRTC
import Combine
import os

public enum DeviceError: Error {
    case permissionUserDenied
    case permissionPreviouslyDenied
    case deviceUnavailable
    case deviceNotFound
    case notSupportedWithCustomAudioDevice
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


var deviceTypes: [AVCaptureDevice.DeviceType] {
    get {
        var deviceTypes: [AVCaptureDevice.DeviceType] = [
            .builtInWideAngleCamera,
            .builtInTelephotoCamera,
        ]
        if #available(iOS 17.0, *) {
            deviceTypes += [
                .external,
                .continuityCamera
            ]
        }
        
        return deviceTypes
    }
}

class _DeviceModule: Module<DeviceEvents>, DeviceModule {
    static let logger = Logger(subsystem: "com.evemeta.zdk", category: String(describing: DeviceModule.self))
    
    let serialQueue = DispatchQueue(label: "serial")
    let _data: DeviceData
    let rtcAudioSession =  RTCAudioSession.sharedInstance()
    public internal(set) lazy var actions: CombinedDeviceActions = { _DeviceActions(parent: self) }()
    
    var data: DeviceData {
        get {
            return self._data
        }
    }
    
    init(customAudioDevice: RTCAudioDevice? = nil) throws {
        self._data = DeviceData(customAudioDevice)
        
        self._data.availableCameras = AVCaptureDevice.DiscoverySession(
            deviceTypes: deviceTypes,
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
        
        let nc = NotificationCenter.default
        nc.addObserver(self, selector: #selector(handleCamerasUpdated), name: NSNotification.Name.AVCaptureDeviceWasConnected, object: nil)
        nc.addObserver(self, selector: #selector(handleMicrophonesUpdated), name: AVAudioSession.routeChangeNotification, object: nil)
    }
    
    @objc private func handleCamerasUpdated(notification: Notification) {
        self._data.availableCameras = AVCaptureDevice.DiscoverySession(
            deviceTypes: deviceTypes,
            mediaType: .video,
            position: .unspecified).devices.map { Camera(device: $0) }
        self.events.forEach { delegate in
            delegate.onCameraListChange(cameras: self._data.availableCameras)
        }
    }
    
    @objc private func handleMicrophonesUpdated(notification: Notification) {
        self.data.availableMicrophones = (self.rtcAudioSession.session.availableInputs ?? [AVAudioSessionPortDescription]()).map({ audioDesc in
            Microphone(device: audioDesc)
        })
        
        self.events.forEach { delegate in
            delegate.onMicrophoneListChange(microphones: self.data.availableMicrophones)
        }
        
        let currentInput = self.rtcAudioSession.session.currentRoute.inputs.first
        if currentInput?.uid != self.data.selectedMicrophone?.deviceId {
            let oldDevice = self.data.selectedMicrophone
            self.data.selectedMicrophone = self.data.availableMicrophones.first(where: { mic in
                mic.deviceId == currentInput?.uid
            })
            print("changed to new input device: \(self.data.selectedMicrophone)")
            
            self.events.forEach { delegate in
                delegate.onMicrophoneDeviceChange(oldDevice: oldDevice, currentDevice: self.data.selectedMicrophone!, changedBySystem: true)
            }
        }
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
            if let selectedMicrophone = self.data.selectedMicrophone {
                try self.rtcAudioSession.setPreferredInput(selectedMicrophone.device)
            }
            try self.rtcAudioSession.setConfiguration(config, active: true)
        }catch{
            _DeviceModule.logger.error("Error changing AVAudioSession category: \(error)")
        }
        self.rtcAudioSession.unlockForConfiguration()
    }
    
    override func destroy() {
        NotificationCenter.default.removeObserver(self)
        super.destroy()
    }
    
}
