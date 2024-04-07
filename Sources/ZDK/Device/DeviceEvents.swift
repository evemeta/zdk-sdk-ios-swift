//
//  DeviceEvents.swift
//  ZDK
//
//  Created by Patryk Rogalski on 22/02/2024.
//

import Foundation
import zdkpb
import Combine

public protocol DeviceEvents: AnyObject {
    /// onCameraListChange
    ///
    /// Triggered whenever the list of available cameras is updated. This can happen when an additional camera is conencted via USB.
    func onCameraListChange(cameras: [Camera])
    
    /// onMicrophoneListChange
    ///
    /// Triggered whenever the list of available microphones is updated. This can happen when headphones or a USB microphone is connected.
    func onMicrophoneListChange(microphones: [Microphone])
    
    /// onMicrophoneDeviceChange
    ///
    /// Triggered whenever we've selected a new microphone. In addition, it informs us whether the change was initiated by the system or not.
    func onMicrophoneDeviceChange(oldDevice: Microphone?, currentDevice: Microphone, changedBySystem: Bool)
}

public extension DeviceEvents {
    func onCameraListChange(cameras: [Camera]) {}
    func onMicrophoneListChange(microphones: [Microphone]) {}
    func onMicrophoneDeviceChange(oldDevice: Microphone?, currentDevice: Microphone, changedBySystem: Bool) {}
}

