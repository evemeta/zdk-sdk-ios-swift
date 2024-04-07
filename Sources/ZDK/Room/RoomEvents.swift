//
//  RoomEvents.swift
//  ZDK
//
//  Created by Patryk Rogalski on 22/02/2024.
//

import Foundation
import zdkpb
import Combine

public protocol RoomEvents: AnyObject {
    
    /// onCustomRoomPacket
    ///
    /// Called whenever a user from the room (which we are in) send the custom room packet.
    func onCustomRoomPacket(_ packet: CustomRoomPacket)
    
    /// onUserEntered
    ///
    /// Called whenever a user enters the room which we are in.
    func onUserEntered(_ member: RoomMember)
    
    /// onUserLeft
    ///
    /// Called whenever a user leaves the room which we are in.
    func onUserLeft(_ member: RoomMember)
    
    /// onUserKicked
    /// 
    /// Called whenever any user from the room (including you) is kicked from the room.
    func onUserKicked(userId: String, reason: String)
    
}

public extension RoomEvents {
    func onCustomRoomPacket(_ packet: CustomRoomPacket) {}
    func onUserEntered(_ member: RoomMember) {}
    func onUserLeft(_ member: RoomMember) {}
    func onUserKicked(userId: String, reason: String) {}
}
