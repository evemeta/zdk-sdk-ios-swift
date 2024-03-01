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
}

public func createRoom(core: Core, websocket: WebSocket, user: User) -> Room {
    return _Room(core: core, websocket: websocket, user: user)
}

class _Room: Room {
    private static let logger = Logger(subsystem: "com.evemeta.zdk", category: String(describing: Room.self))
    
    let websocket: _InternalWebSocket
    let user: _User
    public internal(set) lazy var actions: RoomActions = { _RoomActions(parent: self) }()
    let data: RoomData
    var webviewBridge: WebViewRoomBridgeHandler
    private var cancellableSet: Set<AnyCancellable> = []
    
    init(core: Core, websocket: WebSocket, user: User) {
        self.websocket = (websocket as! _InternalWebSocket)
        self.user = (user as! _User)
        self.data = RoomData(wsData: websocket.data, userData: user.data)
        self.webviewBridge = WebViewRoomBridgeHandler(webview: (core as! WebViewCore).webview, data: self.data)
        [
            self.websocket.addPacketHandler(self.handleRoomJoinPacket),
            self.websocket.addPacketHandler(self.handleRoomLeavePacket),
        ].forEach { $0.store(in: &cancellableSet) }
    }
    
    deinit {
        _Room.logger.debug("deinit")
        for cancel in cancellableSet {
            cancel.cancel()
        }
    }
    
    private func handleRoomJoinPacket(_ packet: Room_Rooms_Public_Server_V1_EnterRoomPacket){
        if self.data.roomId == packet.member.roomID {
            return
        }
        
        self.data.roomId = packet.member.roomID
    }
    
    private func handleRoomLeavePacket(_ packet: Room_Rooms_Public_Server_V1_LeaveRoomPacket){
        if self.data.roomId != nil {
            return
        }
        
        self.data.roomId = nil
    }
    
}
