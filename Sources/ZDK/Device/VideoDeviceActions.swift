//
//  VideoDevice.swift
//  ZDK
//
//  Created by Patryk Rogalski on 01/12/2023.
//

import Foundation
import WebRTC

public protocol VideoDeviceActions {
    /// Mutes camera.
    ///
    /// If camera is turned on it will mute the camera. However the device will continue to stream black frames at the current resolution and framerate continuing to use resources.
    @DeviceActionsActor func muteCam()
    
    /// Unmutes camera.
    ///
    /// If camera is enabled and was previously muted by `muteCam()` this function will re-enable normal camera output.
    @DeviceActionsActor func unmuteCam()
    
    /// Turns off camera
    ///
    /// Turns off the camera is it was previously ON and detaches it from the ConferenceModule.
    /// This is recommended way of "muting" the camera as it's less resource intensive than calling `muteCam()`
    @DeviceActionsActor func turnOffCam()
    
    /// Turns on camera.
    ///
    /// Activates the default camera and makes it automatically available for ConferenceModule.
    /// This function will also automatically check if the application has required camera permission, if it finds that we don't have permission it will automatically ask user for it.
    /// In case if even after asking for permission it got deinied this function will throw `DeviceError.permissionUserDenied` or `DeviceError.permissionPreviouslyDenied`
    /// By default the front camera will be selected, multiTaskingCamera is disabled and the default resolution will be set to 1280x720 at 30 frames per second.
    /// In addition, if this method is called multiple times it will always cancel the result of the previous call and replace it.
    ///
    /// Example:
    /// ```swift
    /// let cameraConstraints = CameraConstraints(
    ///     video: VideoConstraints(
    ///         width: MinIdealMaxValue(ideal: 1280),
    ///         height: MinIdealMaxValue(ideal: 720),
    ///         frameRate: MinIdealMaxValue(ideal: 30)
    ///     ),
    ///     cameraId: nil,
    ///     multiTaskingCamera: false
    /// )
    /// deviceModule.turnOnCam(constraints: cameraConstraints)
    /// ```
    ///
    /// - Parameters:
    ///     - constraints: Constraints for the camera, if set to nil it will default to default values.
    ///
    /// - Throws: `DeviceError.permissionUserDenied` if user just now denied access to the camera, or `DeviceError.permissionPreviouslyDenied` if the camera access was denied during the previosu attempt, or `ConstraintError.invalid` if the `constraints` are invalid, or `ConstraintError.overConstrained` if given constraints cannot be used,
    @DeviceActionsActor func turnOnCam(constraints: CameraConstraints?) async throws
    
    /// Switches front/back camera.
    ///
    /// This attempts to use the current constraints that were selected for camera during the last `turnOnCam()` call and switches between front & back cameras.
    /// Just like `turnOnCam()` this function will attempt to gain camera permission if it wasn't granted.
    /// In addition it's possible that if we selected the back camera to record at 4k then the constraints might be too high for the front camera will will result with exceptions described in `turnOnCam()`
    ///
    /// - Throws: `DeviceError.permissionUserDenied` if user just now denied access to the camera, or `DeviceError.permissionPreviouslyDenied` if the camera access was denied during the previosu attempt, or `ConstraintError.invalid` if the `constraints` are invalid, or `ConstraintError.overConstrained` if given constraints cannot be used,
    @DeviceActionsActor func switchCam() async throws
    
    /// Selects new camera.
    ///
    /// This sets the camera using the given `cameraId`. If camera is currently not in use nothing will happen, if it's later enabled by `turnOnCam()` without providing a new `cameraId` the camera that was previously specified in `setCamera` will be used by default. If the camera is in use during the use of `setCamera` the ZDK will switch to the new camera per given `cameraId`.
    /// Also, if camera is turned on this attempts to use the current constraints that were selected for camera during the last `turnOnCam()` call.
    /// In addition it's possible that if we selected the back camera to record at 4k then the constraints might be too high for the front camera will will result with exceptions described in `turnOnCam()`
    ///
    /// - Throws: `ConstraintError.invalid` if the `constraints` are invalid, or `ConstraintError.overConstrained` if given constraints cannot be used,
    @DeviceActionsActor func setCamera(cameraId: String?) async throws
}

let defaultCameraConstraints = CameraConstraints(
    video: VideoConstraints(
        width: MinIdealMaxValue(ideal: 1280),
        height: MinIdealMaxValue(ideal: 720),
        frameRate: MinIdealMaxValue(ideal: 30)
    ),
    cameraId: nil, 
    multiTaskingCamera: false
)


public enum ConstraintError: Error {
    case invalid(_ cause: String)
    case overConstrained(_ cause: String)
}

public struct MinIdealMaxValue {
    /// The lowest value we allow to be selected.
    let min:   Int32
    /// If there is a resources matching exactly this value it will be used.
    let ideal: Int32
    /// The highest value we allow to be selected.
    let max:   Int32
    
    fileprivate var isAllTheSame: Bool {
        get {
            return min == ideal && max == ideal
        }
    }
    
    /// MinIdealMaxValue.
    ///
    /// Used as value for VideoConstraints.
    ///
    /// - Parameters:
    ///     - value: Value between 1-4096.
    public init(value: Int32) {
        self.ideal = value
        self.min = value
        self.max = value
    }
    
    /// MinIdealMaxValue.
    ///
    /// Used as value for VideoConstraints.
    ///
    /// - Parameters:
    ///     - min: The lowest value we allow to be selected. Value must be between 1-4096.
    ///     - ideal: If there is a resources matching exactly this value it will be used.
    ///     - max: The highest value we allow to be selected.
    public init(min: Int32 = -1, ideal: Int32, max: Int32 = -1) {
        self.ideal = ideal
        self.min = min == -1 ? ideal : min
        self.max = max == -1 ? ideal : max
    }
    
    func validate() throws {
        if ideal < 1 {
            throw ConstraintError.invalid("ideal must be larger than 0")
        }
        
        if min > max || ideal < min || ideal > max || min > ideal {
            throw ConstraintError.invalid("values must fit min <= ideal <= max")
        }
    }
}

extension MinIdealMaxValue: Equatable {
    public static func ==(ls: MinIdealMaxValue, rs: MinIdealMaxValue) -> Bool {
        return ls.min == rs.min && ls.max == rs.max && ls.ideal == rs.ideal
    }
}

public struct CameraConstraints {
    let video: VideoConstraints?
    let cameraId: String?
    let multiTaskingCamera: Bool?

    /// CameraConstraints
    ///
    /// `multiTaskingCamera` requires additional entitlement `com.apple.developer.avfoundation.multitasking-camera-access` that has to be requested by developer by filling out a form here:
    /// https://developer.apple.com/contact/request/multitasking-camera-access/
    ///
    /// - Parameters:
    ///     - video: Camera Constraints that will be used for camera, if set to nil it will default to default settings.
    ///     - cameraId: CameraId of the camera the user wants to use, if set to nil front camera will be selected as default.
    ///     - multiTaskingCamera: By default false, if set to true camera can be used even when the application is in background.
    public init(video: VideoConstraints? = nil, cameraId: String? = nil, multiTaskingCamera: Bool? = nil) {
        self.video = video
        self.cameraId = cameraId
        self.multiTaskingCamera = multiTaskingCamera
    }
}

public struct VideoConstraints {
    let width:     MinIdealMaxValue
    let height:    MinIdealMaxValue
    let frameRate: MinIdealMaxValue
    
    /// VideoConstraints
    ///
    /// - Parameters:
    ///     - width: The width, in pixels.
    ///     - height: The height, in pixels.
    ///     - frameRate: The frame rate as integer 1-60.
    public init(width: MinIdealMaxValue, height: MinIdealMaxValue, frameRate: MinIdealMaxValue) {
        self.width = width
        self.height = height
        self.frameRate = frameRate
    }
}

extension VideoConstraints: Equatable {
    public static func ==(ls: VideoConstraints, rs: VideoConstraints) -> Bool {
        return ls.width == rs.width && ls.height == rs.height && ls.frameRate == rs.frameRate
    }
}

extension _DeviceActions: VideoDeviceActions {
    
    private func createLocalVideoTrack(_ constraints: VideoConstraints) -> (RTCVideoCapturer, RTCVideoTrack) {
        let videoSource = self.parent.data.factory.videoSource()
        videoSource.adaptOutputFormat(toWidth: constraints.width.ideal, height: constraints.height.ideal, fps: constraints.frameRate.ideal)
        #if targetEnvironment(simulator)
        let capturer = RTCFileVideoCapturer(delegate: videoSource)
        #else
        let capturer = RTCCameraVideoCapturer(delegate: videoSource)
        #endif
        let track = self.parent.data.factory.videoTrack(with: videoSource, trackId: "zdk_video_track_01")
        return (capturer, track)
    }

    public func muteCam(){
        self.parent.amIDead()
        
        if let track = self.parent.data.localVideoTrack {
            track.isEnabled = false
            self.parent.data.localVideoMuted = true
        }
    }
    
    public func unmuteCam(){
        self.parent.amIDead()
        
        if let track = self.parent.data.localVideoTrack {
            track.isEnabled = true
            self.parent.data.localVideoMuted = false
        }
    }
    
    public func turnOffCam(){
        self.parent.amIDead()
        
        if let track = self.parent.data.localVideoTrack {
            self.parent.data.localVideoTrack = nil
            switch self.parent.data.localVideoCapturer! {
            case let cameraCapturer as RTCCameraVideoCapturer:
                cameraCapturer.stopCapture()
                break
            case let fileCapturer as RTCFileVideoCapturer:
                fileCapturer.stopCapture()
                break
            default:
                fatalError("unimplemented turnOffCam for this capturer")
            }

            self.parent.data.localVideoCapturer = nil
            self.parent.data.localMediaStream.removeVideoTrack(track)
        }
    }

    public func turnOnCam(constraints: CameraConstraints? = nil) async throws {
        self.parent.amIDead()
        
        let currentConstraints = constraints ?? self.parent.data.constraints ?? defaultCameraConstraints
        let currentCamera: Camera?
        
        if let cameraId = currentConstraints.cameraId {
            currentCamera = self.parent.data.availableCameras.contains(where: {$0.device.uniqueID == cameraId}) ? self.parent.data.availableCameras.first(where: {$0.device.uniqueID == cameraId}) : self.parent.data.selectedCamera
        } else {
            currentCamera = self.parent.data.selectedCamera
        }

        let currentVideoConstraints = currentConstraints.video ?? self.parent.data.constraints?.video ?? defaultCameraConstraints.video!

        try currentVideoConstraints.width.validate()
        try currentVideoConstraints.height.validate()
        try currentVideoConstraints.frameRate.validate()
        
        try await self.checkAndRequestPermission(.video)
        
        #if targetEnvironment(simulator)
        print("using file as camera")
        #else
        var formats = RTCCameraVideoCapturer.supportedFormats(for: currentCamera!.device)
        formats = formats.filter{ format in
            return currentVideoConstraints.frameRate.min >= Int32(format.videoSupportedFrameRateRanges.last!.minFrameRate) && Int32(format.videoSupportedFrameRateRanges.last!.maxFrameRate) <= currentVideoConstraints.frameRate.max && CMFormatDescriptionGetMediaSubType(format.formatDescription) == 875704422
        }
        .filter { format in
            return format.formatDescription.dimensions.width >= currentVideoConstraints.width.min && format.formatDescription.dimensions.height >= currentVideoConstraints.height.min
        }
        
        if !currentVideoConstraints.width.isAllTheSame && !currentVideoConstraints.height.isAllTheSame {
            formats = formats.filter { format in
                return format.formatDescription.dimensions.width <= currentVideoConstraints.width.max && format.formatDescription.dimensions.height <= currentVideoConstraints.height.max
            }
        }
        
        let selectedFormat = formats.first
        if selectedFormat == nil {
            throw ConstraintError.overConstrained("no format could be found")
        }

        #endif


        self.parent.data.constraints = currentConstraints
        
        turnOffCam()
        let (capturer, videoTrack) = self.createLocalVideoTrack(currentVideoConstraints)
        self.parent.data.localVideoCapturer = capturer
        self.parent.data.localVideoTrack = videoTrack
        self.parent.data.localMediaStream.addVideoTrack(videoTrack)

        #if targetEnvironment(simulator)
        (capturer as! RTCFileVideoCapturer).startCapturing(fromFileNamed: "")
        #else
        let cameraCapturer = capturer as! RTCCameraVideoCapturer
        if #available(iOS 16.0, *) {
            if cameraCapturer.captureSession.isMultitaskingCameraAccessSupported && currentConstraints.multiTaskingCamera! {
                cameraCapturer.captureSession.beginConfiguration()
                cameraCapturer.captureSession.isMultitaskingCameraAccessEnabled = true
                cameraCapturer.captureSession.commitConfiguration()
                _DeviceModule.logger.info("multitasking camera enabled")
            }else{
                _DeviceModule.logger.info("multitasking camera not supported")
            }
        }

        try await cameraCapturer.startCapture(with: self.parent.data.selectedCamera!.device, format: selectedFormat!, fps: Int(currentVideoConstraints.frameRate.max))
        #endif
    }
    
    public func setCamera(cameraId: String? = nil) async throws {
        let cameraId = cameraId == nil ? self.parent.data.availableCameras.first(where: { $0.device.position == .front })!.id : cameraId!
        let newCamera = self.parent.data.availableCameras.first(where: { $0.id == cameraId })
        
        if newCamera == self.parent.data.selectedCamera {
            return
        }
        
        self.parent.data.selectedCamera = newCamera
        if self.parent.data.localVideoTrack != nil {
            try await self.turnOnCam()
        }
    }

    public func switchCam() async throws {
        self.parent.amIDead()
        
        if self.parent.data.selectedCamera?.device.position == .front {
            self.parent.data.selectedCamera = self.parent.data.availableCameras.first(where: { $0.device.position == .back })
        } else {
            self.parent.data.selectedCamera = self.parent.data.availableCameras.first(where: { $0.device.position == .front })
        }

        try await self.turnOnCam()

    }

}
