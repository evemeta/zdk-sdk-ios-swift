//
//  RoomChat.swift
//  webrtcexp
//
//  Created by Sylwia Fluder on 08/03/2024.
//

import Foundation
import Combine
import os

public func createRoomChat(core: Core, websocket: WebSocket, chat: Chat, room: Room) -> RoomChat {
    return _RoomChat(core: core, websocket: websocket, chat: chat, room: room)
}

public protocol RoomChat {
    var data: RoomChatData { get }
    var actions: RoomChatActions { get }
}

class _RoomChat: RoomChat {
    private static let logger = Logger(subsystem: "com.evemeta.zdk", category: String(describing: User.self))
    
    private let websocket: _InternalWebSocket
    internal let chat: Chat
    private var cancellableSet: Set<AnyCancellable> = []
    let _data: RoomChatData
    public internal(set) lazy var actions: RoomChatActions = { _RoomChatActions(parent: self) }()
    var webviewBridge: WebViewRoomChatBridgeHandler
    
    var data: RoomChatData {
        get {
            return self._data
        }
    }
    
    init(core: Core, websocket: WebSocket, chat: Chat, room: Room) {
        print("room chat haj haj")
        self.websocket = (websocket as! _InternalWebSocket)
        self.chat = chat
        self._data = RoomChatData(coreData: core.data, wsData: websocket.data, chatData: chat.data, roomData: room.data)
        self.webviewBridge = WebViewRoomChatBridgeHandler(webview: (core as! WebViewCore).webview)
    }
    
    deinit {
        print("room chat baj baj")
    }
}
