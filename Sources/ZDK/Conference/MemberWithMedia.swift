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

public enum MediaStatus: String {
    case Unavailable = "unavailable"
    case Loading = "loading"
    case Ready = "ready"
    case Disabled = "disabled"
    case Hidden = "hidden"
}

public protocol MemberMedia {
    var status: MediaStatus { get }
}

public struct MemberAudioMedia: MemberMedia {
    public var status: MediaStatus
    public let track: RTCAudioTrack?
}

extension MemberAudioMedia: Equatable {
    public static func ==(ls: MemberAudioMedia, rs: MemberAudioMedia) -> Bool {
        return ls.status == rs.status && ls.track == rs.track
    }
}

public struct MemberVideoMedia: MemberMedia {
    public var status: MediaStatus
    public let track: RTCVideoTrack?
}

extension MemberVideoMedia: Equatable {
    public static func ==(ls: MemberVideoMedia, rs: MemberVideoMedia) -> Bool {
        return ls.status == rs.status && ls.track == rs.track
    }
}

public struct MemberWithMedia: Identifiable {
    public var id: String {
        get {
            self.member.id
        }
    }
    
    public let member: Room_Members_Public_Server_V1_Member
    public let video: MemberVideoMedia
    public let audio: MemberAudioMedia
}

extension MemberWithMedia: Equatable {
    public static func ==(ls: MemberWithMedia, rs: MemberWithMedia) -> Bool {
        return ls.member == rs.member && ls.video == rs.video && ls.audio == rs.audio
    }
}
