//
//  RoomChatModule.swift
//  ZDK
//
//  Created by Sylwia Fluder on 08/03/2024.
//

import Foundation
import Combine
import os

public func createRoomChatModule(core: CoreModule, websocket: WebSocketModule, chat: ChatModule, room: RoomModule) -> RoomChatModule {
    return _RoomChatModule(core: core, websocket: websocket, chat: chat, room: room)
}

/// RoomChatModule
///
/// The RoomChat module in ZDK acts as a bridge between the Chats and Room modules, streamlining the chat experience within a specific room.
/// By serving as this intermediary, it offers users direct access to the chat associated with the current room without any additional complexities.
public protocol RoomChatModule {
    var data: RoomChatData { get }
    var actions: RoomChatActions { get }
    
    /// Destroys Module
    ///
    /// Use this function if you're planning to not use any of the functions in this module.
    /// This will clean up everything to the state as if it was never used.
    /// However, keep in mind that if you destroy a module that is used by another one as a dependency it will break.
    func destroy()
}

class _RoomChatModule: Module<RoomChatEvents>, RoomChatModule {
    private static let logger = Logger(subsystem: "com.evemeta.zdk", category: String(describing: _RoomChatModule.self))
    
    private let websocket: _InternalWebSocketModule
    internal let chat: ChatModule
    let _data: RoomChatData
    public internal(set) lazy var actions: RoomChatActions = { _RoomChatActions(parent: self) }()
    var webviewBridge: WebViewRoomChatBridgeHandler
    
    var data: RoomChatData {
        get {
            return self._data
        }
    }
    
    init(core: CoreModule, websocket: WebSocketModule, chat: ChatModule, room: RoomModule) {
        self.websocket = (websocket as! _InternalWebSocketModule)
        self.chat = chat
        self._data = RoomChatData(coreData: core.data, wsData: websocket.data, chatData: chat.data, roomData: room.data)
        self.webviewBridge = WebViewRoomChatBridgeHandler(webview: (core as! WebViewCoreModule).webview)
    }

}
