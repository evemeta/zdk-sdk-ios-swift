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
    
    static let logger = Logger(subsystem: "com.evemeta.zdk", category: String(describing: Room.self))
    
    let websocket: _InternalWebSocket
    let user: _User
    public internal(set) lazy var actions: RoomActions = { _RoomActions(parent: self) }()
    let data: RoomData
    var webviewBridge: WebViewRoomBridgeHandler
    
    init(core: Core, websocket: WebSocket, user: User) {
        self.websocket = (websocket as! _InternalWebSocket)
        self.user = (user as! _User)
        self.data = RoomData(wsData: websocket.data, userData: user.data)
        self.webviewBridge = WebViewRoomBridgeHandler(webview: (core as! WebViewCore).webview, data: self.data)
        super.init()
        self.setupHandlers()
    }
    
    deinit {
        _Room.logger.debug("deinit")
    }
    
    
    
}
