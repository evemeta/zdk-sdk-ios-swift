//
//  RoomHandlers.swift
//  ZDK
//
//  Created by Patryk Rogalski on 23/02/2024.
//

import Foundation
import zdkpb

extension _RoomModule {
    
    func setupHandlers(){
        [
            self.websocket.addPacketHandler(self.handleRoomJoinPacket),
            self.websocket.addPacketHandler(self.handleRoomLeavePacket),
            self.websocket.addPacketHandler(self.handleKickMemberPacket),
            self.websocket.addPacketHandler(self.handleInvokeRoomActionPacket),
        ].forEach { $0.store(in: &cancellableSet) }
    }
    
    private func handleInvokeRoomActionPacket(_ packet: Room_Rooms_Public_Server_V1_InvokeRoomActionPacket){
        _RoomModule.logger.debug("handleInvokeRoomActionPacket")
        let customRoomPacket = CustomRoomPacket(userId: packet.userID, name: packet.name, data: packet.data)
        self.events.forEach { delegate in
            delegate.onCustomRoomPacket(customRoomPacket)
        }
    
    }
    
    private func handleKickMemberPacket(_ packet: Room_Members_Public_Server_V1_KickMemberPacket){
        _RoomModule.logger.debug("handleKickMemberPacket")
        defer {
            self.events.forEach { delegate in
                delegate.onUserKicked(userId: packet.userID, reason: packet.reason)
            }
        }
    
    }
    
    private func handleRoomJoinPacket(_ packet: Room_Rooms_Public_Server_V1_EnterRoomPacket){
        _RoomModule.logger.debug("handleRoomJoinPacket")
        defer {
            self.events.forEach { delegate in
                delegate.onUserEntered(packet.member)
            }
        }
        
        if self.data.roomId == packet.member.roomID {
            return
        }
        
        self.data.roomId = packet.member.roomID
    }
    
    private func handleRoomLeavePacket(_ packet: Room_Rooms_Public_Server_V1_LeaveRoomPacket){
        _RoomModule.logger.debug("handleRoomLeavePacket")
        defer {
            self.events.forEach { delegate in
                delegate.onUserLeft(packet.member)
            }
        }
        
        if self.data.roomId == nil {
            return
        }
        
        self.data.roomId = nil
    }
}
