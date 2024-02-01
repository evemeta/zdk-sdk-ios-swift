//
//  MemberWithMedia.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 24/01/2024.
//

import Foundation
import Combine
import zdkpb
import WebRTC

enum MediaStatus {
    case Unavailable
    case Loading
    case Ready
    case Disabled
    case Hidden
}

protocol MemberMedia {
    var status: MediaStatus { get }
}

struct MemberAudioMedia: MemberMedia {
    var status: MediaStatus
    let track: RTCAudioTrack?
}

extension MemberAudioMedia: Equatable {
    static func ==(ls: MemberAudioMedia, rs: MemberAudioMedia) -> Bool {
        return ls.status == rs.status && ls.track == rs.track
    }
}

struct MemberVideoMedia: MemberMedia {
    var status: MediaStatus
    let track: RTCVideoTrack?
}

extension MemberVideoMedia: Equatable {
    static func ==(ls: MemberVideoMedia, rs: MemberVideoMedia) -> Bool {
        return ls.status == rs.status && ls.track == rs.track
    }
}

struct MemberWithMedia {
    let member: Room_Members_Public_Server_V1_Member
    let video: MemberVideoMedia
    let audio: MemberAudioMedia
}

extension MemberWithMedia: Equatable {
    static func ==(ls: MemberWithMedia, rs: MemberWithMedia) -> Bool {
        return ls.member == rs.member && ls.video == rs.video && ls.audio == rs.audio
    }
}
