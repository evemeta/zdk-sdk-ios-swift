//
//  VideoTrackView.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 03/12/2023.
//

import Foundation
import SwiftUI
import WebRTC

struct VideoTrackView: UIViewRepresentable {
    class Coordinator: NSObject {
        var track: RTCVideoTrack?
    }
    
    @Binding var track: RTCVideoTrack?
    let videoContentMode: UIView.ContentMode
    var mirror: Bool
    
    func makeUIView(context: Context) -> RTCMTLVideoView  {
        let renderer = RTCMTLVideoView()
        renderer.videoContentMode = videoContentMode
        if mirror {
            renderer.transform = CGAffineTransformMakeScale(-1.0, 1.0)
        }
        return renderer
    }
    
    func updateUIView(_ renderer: RTCMTLVideoView, context: Context) {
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
    
    func makeCoordinator() -> Coordinator {
        return Coordinator()
    }
    
    static func dismantleUIView(_ renderer: RTCMTLVideoView, coordinator: Coordinator) {
        guard let track = coordinator.track else {
            return
        }
        
        print("track removed from renderer (dismantleUIView)")
        track.remove(renderer)
    }
    
}
