//
//  DeviceActions.swift
//  ZDK
//
//  Created by Sylwia Fluder on 06/02/2024.
//

import Foundation
import WebRTC

@globalActor public actor DeviceActionsActor {
    public static var shared = DeviceActionsActor()
}

public protocol DeviceActions {
    
}

public class _DeviceActions: DeviceActions {
    let parent: _DeviceModule
    
    init(parent: _DeviceModule) {
        self.parent = parent
    }
    
    internal func checkAndRequestPermission(_ type: AVMediaType) async throws {
        let status = AVCaptureDevice.authorizationStatus(for: type)
        self.parent.data.deviceAuth[type]!.value = status
        switch status {
        case .authorized:
            break
        case .notDetermined:
            let granted = await AVCaptureDevice.requestAccess(for: type)
            if !granted {
                throw DeviceError.permissionUserDenied
            }
        default:
            throw DeviceError.permissionPreviouslyDenied
        }
    }
}
