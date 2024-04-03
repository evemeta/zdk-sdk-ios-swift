//
//  VideoTrackView.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 03/12/2023.
//

import Foundation
import SwiftUI
import WebRTC


public struct VideoTrackView: View {
    
    let track: RTCVideoTrack
    let videoContentMode: UIView.ContentMode
    let mirror: Bool
    
    public init(track: RTCVideoTrack, videoContentMode: UIView.ContentMode, mirror: Bool) {
        self.track = track
        self.videoContentMode = videoContentMode
        self.mirror = mirror
    }
    
    public var body: some View {
        GeometryReader(content: { geometry in
            VideoTrackViewWrapped(track: .constant(self.track), videoContentMode: self.videoContentMode, mirror: self.mirror)
                .onAppear(perform: {
                    TrackSizeRepository.sharedInstance.visibleTracks[track.trackId] = geometry.size
                })
                .onDisappear(perform: {
                    TrackSizeRepository.sharedInstance.visibleTracks.removeValue(forKey: track.trackId)
                })
        })
    }
    
}

public struct VideoTrackViewWrapped: UIViewRepresentable {
    public class Coordinator: NSObject {
        var track: RTCVideoTrack?
    }
    
    @Binding var track: RTCVideoTrack?
    let videoContentMode: UIView.ContentMode
    let mirror: Bool
    
    public func makeUIView(context: Context) -> RTCMTLVideoView  {
        let renderer = RTCMTLVideoView()
        renderer.videoContentMode = videoContentMode
        if mirror {
            renderer.transform = CGAffineTransformMakeScale(-1.0, 1.0)
        }
        return renderer
    }
    
    public func updateUIView(_ renderer: RTCMTLVideoView, context: Context) {
        if context.coordinator.track != track {
            if let previousTrack = context.coordinator.track {
                print("track removed from renderer")
                previousTrack.remove(renderer)
            }
        }
        
        context.coordinator.track = track
        guard let track = track else {
            return
        }
        
        print("track added to renderer")
        track.add(renderer)
    }
    
    public func makeCoordinator() -> Coordinator {
        return Coordinator()
    }
    
    public static func dismantleUIView(_ renderer: RTCMTLVideoView, coordinator: Coordinator) {
        guard let track = coordinator.track else {
            return
        }
        
        print("track removed from renderer (dismantleUIView)")
        track.remove(renderer)
    }
    
}
