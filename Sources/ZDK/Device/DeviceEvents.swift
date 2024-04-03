//
//  DeviceEvents.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 22/02/2024.
//

import Foundation
import zdkpb
import Combine

public protocol DeviceEvents: AnyObject {
    func onCameraListChange(cameras: [Camera])
    func onMicrophoneListChange(microphones: [Microphone])
    func onMicrophoneDeviceChange(oldDevice: Microphone?, currentDevice: Microphone, changedBySystem: Bool)
}

public extension DeviceEvents {
    func onCameraListChange(cameras: [Camera]) {}
    func onMicrophoneListChange(microphones: [Microphone]) {}
    func onMicrophoneDeviceChange(oldDevice: Microphone?, currentDevice: Microphone, changedBySystem: Bool) {}
}

