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

struct VideoConstraints {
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

extension Device {
    
    private func createLocalVideoTrack(_ constraints: VideoConstraints) -> (RTCVideoCapturer, RTCVideoTrack) {
        let videoSource = factory.videoSource()
        videoSource.adaptOutputFormat(toWidth: constraints.width.ideal, height: constraints.height.ideal, fps: constraints.frameRate.ideal)
        #if targetEnvironment(simulator)
        let capturer = RTCFileVideoCapturer(delegate: videoSource)
        #else
        let capturer = RTCCameraVideoCapturer(delegate: videoSource)
        #endif
        let track = factory.videoTrack(with: videoSource, trackId: "zdk_video_track_01")
        return (capturer, track)
    }


    func muteCamera(){
        if let track = self.localVideoTrack {
            track.isEnabled = false
            self.localVideoMuted = true
        }
    }
    
    func unmuteCamera(){
        if let track = self.localVideoTrack {
            track.isEnabled = true
            self.localVideoMuted = false
        }
    }
    
    func turnOffCam(){
        if let track = self.localVideoTrack {
            self.localVideoTrack = nil
            switch self.localVideoCapturer! {
            case let cameraCapturer as RTCCameraVideoCapturer:
                cameraCapturer.stopCapture()
                break
            case let fileCapturer as RTCFileVideoCapturer:
                fileCapturer.stopCapture()
                break
            default:
                fatalError("unimplemented turnOffCam for this capturer")
            }

            self.localVideoCapturer = nil
            self.localMediaStream.removeVideoTrack(track)
        }
    }
    
    func turnOnCam(constraints: VideoConstraints = defaultVideoConstraints, cameraId: String? = nil, completionHandler handler: @escaping (Error?) -> Void){

        Task{
            do {
                try await self.turnOnCam(constraints: constraints, cameraId: cameraId)
                handler(nil)
            }catch{
                handler(error)
            }
        }
    }
    
    func turnOnCam(constraints: VideoConstraints? = nil, cameraId: String? = nil) async throws {

        let currentCamera = self.availableCameras.contains(where: {$0.device.uniqueID == cameraId}) ? self.availableCameras.first(where: {$0.device.uniqueID == cameraId})?.device : self.selectedCamera

        let currentConstraints = constraints ?? self.constraints ?? defaultVideoConstraints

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


        self.constraints = currentConstraints
        
        turnOffCam()
        let (capturer, videoTrack) = self.createLocalVideoTrack(currentConstraints)
        self.localVideoCapturer = capturer
        self.localVideoTrack = videoTrack
        self.localMediaStream.addVideoTrack(videoTrack)

        #if targetEnvironment(simulator)
        (capturer as! RTCFileVideoCapturer).startCapturing(fromFileNamed: "")
        #else
        try await (capturer as! RTCCameraVideoCapturer).startCapture(with: self.selectedCamera!, format: selectedFormat!, fps: Int(currentConstraints.frameRate.max))
        #endif
    }

    func switchCam(completionHandler handler: @escaping (Error?) -> Void) {
        Task {
              do {
                  try await self.switchCam()
                  handler(nil)
              } catch {
                  handler(error)
              }
          }
    }

    func switchCam() async throws {
        if self.selectedCamera!.position == .front {
            self.selectedCamera = self.availableCameras.first(where: { $0.device.position == .back })?.device
        } else {
            self.selectedCamera = self.availableCameras.first(where: { $0.device.position == .front })?.device
        }

        try await self.turnOnCam()

    }

}
