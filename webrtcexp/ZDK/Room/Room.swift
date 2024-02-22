//
//  Room.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 24/01/2024.
//

import Foundation
import os
import Combine
import WebKit
import zdkpb

public enum RoomError: Error {
    case notInRoom
    case alreadyInThisRoom
    case failedToJoin(reason: String)
    case failedToLeave(reason: String)
    case failedToSendCustomPacket(reason: String)
    case cannotDoActionOnYourself
    case doesNotExist(reason: String)
    case invalidParameter(reason: String)
}

public protocol Room {
    var data: RoomData { get }
    var actions: RoomActions { get }
    func addEventListener(_ delegate: RoomEvents)
}

public func createRoom(core: Core, websocket: WebSocket, user: User) -> Room {
    return _Room(core: core, websocket: websocket, user: user)
}

class _Room: Module<RoomEvents>, Room {
    
    private static let logger = Logger(subsystem: "com.evemeta.zdk", category: String(describing: Room.self))
    
    let websocket: _InternalWebSocket
    let user: _User
    public internal(set) lazy var actions: RoomActions = { _RoomActions(parent: self) }()
    let data: RoomData
    var webviewBridge: WebViewRoomBridgeHandler
    
    init(core: Core, websocket: WebSocket, user: User) {
        self.websocket = (websocket as! _InternalWebSocket)
        self.user = (user as! _User)
        self.data = RoomData(wsData: websocket.data)
        self.webviewBridge = WebViewRoomBridgeHandler(webview: (core as! WebViewCore).webview, data: self.data)
        super.init()
        [
            self.websocket.addPacketHandler(self.handleRoomJoinPacket),
            self.websocket.addPacketHandler(self.handleRoomLeavePacket),
            self.websocket.addPacketHandler(self.handleKickMemberPacket),
        ].forEach { $0.store(in: &cancellableSet) }
    }
    
    deinit {
        _Room.logger.debug("deinit")
    }
    
    private func handleInvokeRoomActionPacket(_ packet: Room_Rooms_Public_Server_V1_InvokeRoomActionPacket){
        _Room.logger.debug("handleInvokeRoomActionPacket")
        let customRoomPacket = CustomRoomPacket(userId: packet.userID, name: packet.name, data: packet.data)
        self.events.forEach { delegate in
            delegate.onCustomRoomPacket(customRoomPacket)
        }
    
    }
    
    private func handleKickMemberPacket(_ packet: Room_Members_Public_Server_V1_KickMemberPacket){
        _Room.logger.debug("handleKickMemberPacket")
        self.events.forEach { delegate in
            delegate.onUserKicked(packet)
        }
    
    }
    
    private func handleRoomJoinPacket(_ packet: Room_Rooms_Public_Server_V1_EnterRoomPacket){
        _Room.logger.debug("handleRoomJoinPacket")
        self.events.forEach { delegate in
            delegate.onUserEntered(packet)
        }
        
        if self.data.roomId == packet.member.roomID {
            return
        }
        
        self.data.roomId = packet.member.roomID
    }
    
    private func handleRoomLeavePacket(_ packet: Room_Rooms_Public_Server_V1_LeaveRoomPacket){
        _Room.logger.debug("handleRoomLeavePacket")
        self.events.forEach { delegate in
            delegate.onUserLeft(packet)
        }
        
        if self.data.roomId == nil {
            return
        }
        
        self.data.roomId = nil
    }
    
}
