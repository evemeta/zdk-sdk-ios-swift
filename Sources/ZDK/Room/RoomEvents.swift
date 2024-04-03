//
//  RoomEvents.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 22/02/2024.
//

import Foundation
import zdkpb
import Combine

public protocol RoomEvents: AnyObject {
    func onCustomRoomPacket(_ packet: CustomRoomPacket)
    func onUserEntered(_ packet: Room_Rooms_Public_Server_V1_EnterRoomPacket)
    func onUserLeft(_ packet: Room_Rooms_Public_Server_V1_LeaveRoomPacket)
    func onUserKicked(_ packet: Room_Members_Public_Server_V1_KickMemberPacket)
}

public extension RoomEvents {
    func onCustomRoomPacket(_ packet: CustomRoomPacket) {}
    func onUserEntered(_ packet: Room_Rooms_Public_Server_V1_EnterRoomPacket) {}
    func onUserLeft(_ packet: Room_Rooms_Public_Server_V1_LeaveRoomPacket) {}
    func onUserKicked(_ packet: Room_Members_Public_Server_V1_KickMemberPacket) {}
}
