//
//  MemberWithMedia.swift
//  ZDK
//
//  Created by Patryk Rogalski on 24/01/2024.
//

import Foundation
import Combine
import zdkpb
import WebRTC

public enum MediaStatus: String {
    /// User doesn't have the required device or did not allow the page/device to use it.
    case Unavailable = "unavailable"
    /// The user turned on their device but the server is waiting to get the stream from it.
    case Loading = "loading"
    /// The stream from the device is ready to use, client can display it in the UI.
    case Ready = "ready"
    /// User disabled (muted) the stream.
    case Disabled = "disabled"
    /// Client disabled the other user's stream locally on their own device. Meanwhile, the other users in the room can still have the stream displayed, no one is notified that you disabled other user's streams locally.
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

/// MemberWithMedia
///
/// The MemberWithMedia in the ConferenceModule serves as an advanced tool for accessing combined data from both the Room and Conference modules. Specifically, it integrates data from the members of the RoomModule with the media-related data from the ConferenceModule. This amalgamation results in a comprehensive view of each user, showcasing their MediaStreams which represent either their audio or video. Additionally, each MediaStream is accompanied by its respective status, indicating its current operational state. This status provides valuable insights, such as determining if a user has muted their audio or deactivated their camera during a video call.
public struct MemberWithMedia: Identifiable {
    public var id: String {
        get {
            self.member.id
        }
    }
    
    public let member: RoomMember
    public let video: MemberVideoMedia
    public let audio: MemberAudioMedia
}

extension MemberWithMedia: Equatable {
    public static func ==(ls: MemberWithMedia, rs: MemberWithMedia) -> Bool {
        return ls.member == rs.member && ls.video == rs.video && ls.audio == rs.audio
    }
}
