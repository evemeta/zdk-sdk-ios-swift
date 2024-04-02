//
//  TrackInfo.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 28/03/2024.
//

import Foundation

public enum TrackInfo {
    case video(Video)
    case audio(Audio)
}

public extension TrackInfo {
    struct Video {
        let mid: String
        let ssrc: Int
        let trackIdentifier: String
        let frameHeight: Int
        let frameWidth: Int
        let framesPerSecond: Int
        let decoderImplementation: String
        let keyFramesDecoded: Int
        let powerEfficientDecoder: Bool
    }
    
    struct Audio {
        let mid: String
        let ssrc: Int
        let trackIdentifier: String
        let totalAudioEnergy: Double
        let audioLevel: Double
    }
}
