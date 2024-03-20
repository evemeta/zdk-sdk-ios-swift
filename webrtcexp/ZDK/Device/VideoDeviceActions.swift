//
//  VideoDevice.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 01/12/2023.
//

import Foundation
import WebRTC

enum ConstraintError: Error {
    case invalid(_ cause: String)
    case overConstrained(_ cause: String)
}

struct MinIdealMaxValue {
    let min:   Int32
    let ideal: Int32
    let max:   Int32
    
    fileprivate var isAllTheSame: Bool {
        get {
            return min == ideal && max == ideal
        }
    }
    
    init(min: Int32 = -1, ideal: Int32, max: Int32 = -1) {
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

public struct VideoConstraints {
    let width:     MinIdealMaxValue
    let height:    MinIdealMaxValue
    let frameRate: MinIdealMaxValue
}

extension VideoConstraints: Equatable {
    public static func ==(ls: VideoConstraints, rs: VideoConstraints) -> Bool {
        return ls.width == rs.width && ls.height == rs.height && ls.frameRate == rs.frameRate
    }
}

let defaultVideoConstraints = VideoConstraints(width: MinIdealMaxValue(ideal: 1280), height: MinIdealMaxValue(ideal: 720), frameRate: MinIdealMaxValue(ideal: 30))

public protocol VideoDeviceActions {
    func muteCam()
    func unmuteCam()
    func turnOffCam()
    func turnOnCam(constraints: VideoConstraints?, cameraId: String?) async throws
    func turnOnCam(constraints: VideoConstraints?, cameraId: String?, onCompletion: @escaping (Result<Void, Error>) -> Void)
    func turnOnCam(constraints: VideoConstraints?) async throws
    func turnOnCam(constraints: VideoConstraints?, onCompletion: @escaping (Result<Void, Error>) -> Void) async throws
    func switchCam() async throws
    func switchCam(onCompletion: @escaping (Result<Void, Error>) -> Void)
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
        if let track = self.parent.data.localVideoTrack {
            track.isEnabled = false
            self.parent.data.localVideoMuted = true
        }
    }
    
    public func unmuteCam(){
        if let track = self.parent.data.localVideoTrack {
            track.isEnabled = true
            self.parent.data.localVideoMuted = false
        }
    }
    
    public func turnOffCam(){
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
    
    public func turnOnCam(constraints: VideoConstraints? = nil, cameraId: String? = nil) async throws {
        
        let currentCamera: AVCaptureDevice?
        
        if let cameraId = cameraId {
            currentCamera = self.parent.data.availableCameras.contains(where: {$0.device.uniqueID == cameraId}) ? self.parent.data.availableCameras.first(where: {$0.device.uniqueID == cameraId})?.device : self.parent.data.selectedCamera
        } else {
            currentCamera = self.parent.data.selectedCamera
        }

        let currentConstraints = constraints ?? self.parent.data.constraints ?? defaultVideoConstraints

        try currentConstraints.width.validate()
        try currentConstraints.height.validate()
        try currentConstraints.frameRate.validate()
        
        try await self.checkAndRequestPermission(.video)
        
        #if targetEnvironment(simulator)
        print("using file as camera")
        #else
        var formats = RTCCameraVideoCapturer.supportedFormats(for: currentCamera!)
        formats = formats.filter{ format in
            return currentConstraints.frameRate.min >= Int32(format.videoSupportedFrameRateRanges.last!.minFrameRate) && Int32(format.videoSupportedFrameRateRanges.last!.maxFrameRate) <= currentConstraints.frameRate.max && CMFormatDescriptionGetMediaSubType(format.formatDescription) == 875704422
        }
        .filter { format in
            return format.formatDescription.dimensions.width >= currentConstraints.width.min && format.formatDescription.dimensions.height >= currentConstraints.height.min
        }
        
        if !currentConstraints.width.isAllTheSame && !currentConstraints.height.isAllTheSame {
            formats = formats.filter { format in
                return format.formatDescription.dimensions.width <= currentConstraints.width.max && format.formatDescription.dimensions.height <= currentConstraints.height.max
            }
        }
        
        let selectedFormat = formats.first
        if selectedFormat == nil {
            throw ConstraintError.overConstrained("no format could be found")
        }
        #endif


        self.parent.data.constraints = currentConstraints
        
        turnOffCam()
        let (capturer, videoTrack) = self.createLocalVideoTrack(currentConstraints)
        self.parent.data.localVideoCapturer = capturer
        self.parent.data.localVideoTrack = videoTrack
        self.parent.data.localMediaStream.addVideoTrack(videoTrack)

        #if targetEnvironment(simulator)
        (capturer as! RTCFileVideoCapturer).startCapturing(fromFileNamed: "")
        #else
        try await (capturer as! RTCCameraVideoCapturer).startCapture(with: self.parent.data.selectedCamera!, format: selectedFormat!, fps: Int(currentConstraints.frameRate.max))
        #endif
    }
    
    public func turnOnCam(constraints: VideoConstraints? = nil, cameraId: String? = nil, onCompletion: @escaping (Result<Void, Error>) -> Void){

        Task{
            do {
                try await self.turnOnCam(constraints: constraints, cameraId: cameraId)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
    
    public func turnOnCam(constraints: VideoConstraints? = nil) async throws {
        try await self.turnOnCam(constraints: constraints, cameraId: nil)
    }
    
    public func turnOnCam(constraints: VideoConstraints?, onCompletion: @escaping (Result<Void, Error>) -> Void){

        Task{
            do {
                try await self.turnOnCam(constraints: constraints)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }

    public func switchCam() async throws {
        if self.parent.data.selectedCamera!.position == .front {
            self.parent.data.selectedCamera = self.parent.data.availableCameras.first(where: { $0.device.position == .back })?.device
        } else {
            self.parent.data.selectedCamera = self.parent.data.availableCameras.first(where: { $0.device.position == .front })?.device
        }

        try await self.turnOnCam()

    }
    
    public func switchCam(onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
              do {
                  try await self.switchCam()
                  onCompletion(.success(()))
              } catch {
                  onCompletion(.failure(error))
              }
          }
    }

}
