//
//  RoomModule.swift
//  ZDK
//
//  Created by Patryk Rogalski on 24/01/2024.
//

import Foundation
import os
import Combine
import WebKit
import zdkpb

public enum RoomError: Error {
    /// User is not in a room.
    case notInRoom
    /// User is alredy in the same room.
    case alreadyInThisRoom
    /// Failed to join room.
    case failedToJoin(reason: String)
    /// Failed to leave room.
    case failedToLeave(reason: String)
    /// Failed to send custom packet.
    case failedToSendCustomPacket(reason: String)
    /// Failed to kick user from the room.
    case failedToKick(reason: String)
    /// Failed to block a user.
    case failedToBlock(reason: String)
    /// Failed to unlock a user.
    case failedToUnblock(reason: String)
    /// This action cannot be performed on themselves
    case cannotDoActionOnYourself
    /// Cannot unblock user that is not blocked.
    case blockDoesNotExist
    case invalidParameter(reason: String)
}

/// RoomModule
///
/// The Room module in ZDK primarily handles user entry and exits from rooms. Acting as a foundational layer, it can be enhanced with additional modules to bring in diverse functionalities specific to the room's purpose. Users have the flexibility to choose which modules to integrate based on their needs.
public protocol RoomModule {
    var data: RoomData { get }
    var actions: RoomActions { get }
    func addEventListener(_ delegate: RoomEvents)
    
    /// Destroys Module
    ///
    /// Use this function if you're planning to not use any of the functions in this module.
    /// This will clean up everything to the state as if it was never used.
    /// However, keep in mind that if you destroy a module that is used by another one as a dependency it will break.
    func destroy()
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
