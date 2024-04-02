//
//  RoomChat.swift
//  webrtcexp
//
//  Created by Sylwia Fluder on 08/03/2024.
//

import Foundation
import Combine
import os

public func createRoomChatModule(core: CoreModule, websocket: WebSocketModule, chat: ChatModule, room: RoomModule) -> RoomChatModule {
    return _RoomChatModule(core: core, websocket: websocket, chat: chat, room: room)
}

public protocol RoomChatModule {
    var data: RoomChatData { get }
    var actions: RoomChatActions { get }
}

class _RoomChatModule: RoomChatModule {
    private static let logger = Logger(subsystem: "com.evemeta.zdk", category: String(describing: _RoomChatModule.self))
    
    private let websocket: _InternalWebSocketModule
    internal let chat: ChatModule
    private var cancellableSet: Set<AnyCancellable> = []
    let _data: RoomChatData
    public internal(set) lazy var actions: RoomChatActions = { _RoomChatActions(parent: self) }()
    var webviewBridge: WebViewRoomChatBridgeHandler
    
    var data: RoomChatData {
        get {
            return self._data
        }
    }
    
    init(core: CoreModule, websocket: WebSocketModule, chat: ChatModule, room: RoomModule) {
        print("room chat haj haj")
        self.websocket = (websocket as! _InternalWebSocketModule)
        self.chat = chat
        self._data = RoomChatData(coreData: core.data, wsData: websocket.data, chatData: chat.data, roomData: room.data)
        self.webviewBridge = WebViewRoomChatBridgeHandler(webview: (core as! WebViewCoreModule).webview)
    }
    
    deinit {
        print("room chat baj baj")
    }
}
