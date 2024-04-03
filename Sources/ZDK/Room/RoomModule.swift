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

public protocol RoomModule {
    var data: RoomData { get }
    var actions: RoomActions { get }
    func addEventListener(_ delegate: RoomEvents)
}

public func createRoomModule(core: CoreModule, websocket: WebSocketModule, user: UserModule) -> RoomModule {
    return _RoomModule(core: core, websocket: websocket, user: user)
}

class _RoomModule: Module<RoomEvents>, RoomModule {
    
    static let logger = Logger(subsystem: "com.evemeta.zdk", category: String(describing: RoomModule.self))
    
    let websocket: _InternalWebSocketModule
    let user: _UserModule
    public internal(set) lazy var actions: RoomActions = { _RoomActions(parent: self) }()
    let data: RoomData
    var webviewBridge: WebViewRoomBridgeHandler
    
    init(core: CoreModule, websocket: WebSocketModule, user: UserModule) {
        self.websocket = (websocket as! _InternalWebSocketModule)
        self.user = (user as! _UserModule)
        self.data = RoomData(wsData: websocket.data, userData: user.data)
        self.webviewBridge = WebViewRoomBridgeHandler(webview: (core as! WebViewCoreModule).webview, data: self.data)
        super.init()
        self.setupHandlers()
    }
    
    deinit {
        _RoomModule.logger.debug("deinit")
    }
    
    
    
}
