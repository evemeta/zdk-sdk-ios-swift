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
        if let track = self._localVideoTrack.value {
            track.isEnabled = false
            self._localVideoMuted.value = true
        }
    }
    
    func unmuteCamera(){
        if let track = self._localVideoTrack.value {
            track.isEnabled = true
            self._localVideoMuted.value = false
        }
    }
    
    func turnOffCam(){
        if let track = self._localVideoTrack.value {
            self._localVideoTrack.value = nil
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

            self.currentVideoConstrains = nil
            self.localVideoCapturer = nil
            self.localMediaStream.removeVideoTrack(track)
        }
    }
    
    func turnOnCam(constraints: VideoConstraints = defaultVideoConstraints, completionHandler handler: @escaping (Error?) -> Void){
        Task{
            do {
                try await self.turnOnCam(constraints: constraints)
                handler(nil)
            }catch{
                handler(error)
            }
        }
    }
    
    func turnOnCam(constraints: VideoConstraints = defaultVideoConstraints) async throws {
        try constraints.width.validate()
        try constraints.height.validate()
        try constraints.frameRate.validate()
        
        if constraints == self.currentVideoConstrains && self._localVideoTrack.value != nil {
            print("turnOnCam did nothing, nothing changed, keeping everything as it was")
            return
        }
        
        try await self.checkAndRequestPermission(.video)
        
        #if targetEnvironment(simulator)
        print("using file as camera")
        #else
        let frontCamera = (RTCCameraVideoCapturer.captureDevices().first { $0.position == .front })
        var formats = RTCCameraVideoCapturer.supportedFormats(for: frontCamera!)
        formats = formats.filter{ format in
            return constraints.frameRate.min >= Int32(format.videoSupportedFrameRateRanges.last!.minFrameRate) && Int32(format.videoSupportedFrameRateRanges.last!.maxFrameRate) <= constraints.frameRate.max && CMFormatDescriptionGetMediaSubType(format.formatDescription) == 875704422
        }
        .filter { format in
            return format.formatDescription.dimensions.width >= constraints.width.min && format.formatDescription.dimensions.height >= constraints.height.min
        }
        
        if !constraints.width.isAllTheSame && !constraints.height.isAllTheSame {
            formats = formats.filter { format in
                return format.formatDescription.dimensions.width <= constraints.width.max && format.formatDescription.dimensions.height <= constraints.height.max
            }
        }
        
        let selectedFormat = formats.first
        if selectedFormat == nil {
            throw ConstraintError.overConstrained("no format could be found")
        }
        #endif
        
        
        turnOffCam()
        self.currentVideoConstrains = constraints
        let (capturer, videoTrack) = self.createLocalVideoTrack(constraints)
        self.localVideoCapturer = capturer
        self._localVideoTrack.value = videoTrack
        self.localMediaStream.addVideoTrack(videoTrack)
        
        #if targetEnvironment(simulator)
        (capturer as! RTCFileVideoCapturer).startCapturing(fromFileNamed: "")
        #else
        try await (capturer as! RTCCameraVideoCapturer).startCapture(with: frontCamera!, format: selectedFormat!, fps: Int(constraints.frameRate.max))
        #endif
    }
}
