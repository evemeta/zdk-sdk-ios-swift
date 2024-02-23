//
//  ConferenceActions.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 23/02/2024.
//

import Foundation

public protocol ConferenceActions {
    func setAudioCodecs(codecs: [Codec]?) throws
    func setVideoCodecs(codecs: [Codec]?) throws
    func setClientMaxBitrate(bitrate: Int?) throws
    func setUserVolume(userId: String, volume: Double) throws
}

class _ConferenceActions: ConferenceActions {
    
    let parent: _Conference
    
    init(parent: _Conference) {
        self.parent = parent
    }
    
    func setAudioCodecs(codecs: [Codec]?) throws {
        let codecs = codecs ?? defaultAudioCodecs
        if codecs.count < 1 {
            throw ConferenceError.setCodecs(error: "At least one audio codec is required.")
        }
        
        self.parent.data.audioCodecs = codecs
    }
    
    func setVideoCodecs(codecs: [Codec]?) throws {
        let codecs = codecs ?? defaultVideoCodecs
        if codecs.count < 1 {
            throw ConferenceError.setCodecs(error: "At least one video codec is required.")
        }
        
        self.parent.data.videoCodecs = codecs
    }
    
    func setClientMaxBitrate(bitrate: Int?) throws {
        if let bitrate = bitrate {
            if bitrate < 1 || bitrate > 4_000_000 {
                throw ConferenceError.setClientMaxBitrate(error: "Value out of range. The value must be between 1 - 4_000_000")
            }
        }
        
        self.parent.data.maxCameraSenderBitrate = bitrate ?? defaultMaxCameraSenderBitrate
    }
    
    func setUserVolume(userId: String, volume: Double) throws {
        if self.parent.data.userData.clientId == userId {
            throw ConferenceError.setVolume(error: "Can not perform this action on yourself.")
        }
        
        if (volume > 1 || volume < 0) {
              throw ConferenceError.setVolume(error: "Can not perform this action (setUserVolume) using value out of range.")
        }
        
        guard let memberWithMedia = (self.parent.data.membersWithMedia.first { mwm in mwm.member.userID == userId }) else {
            throw ConferenceError.setVolume(error: "User not found")
        }
        
        memberWithMedia.audio.track?.source.volume = volume
    }
}
