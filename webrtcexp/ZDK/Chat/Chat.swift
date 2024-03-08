//
//  Chat.swift
//  webrtcexp
//
//  Created by Sylwia Fluder on 14/02/2024.
//

import Foundation
import Combine
import os

public enum ChatError: Error {
    case notInChat
    case alreadyInThisChat
    case failedToJoin(reason: String)
    case failedToLeave(reason: String)
    case doesNotExist(reason: String)
    case invalidParameter(reason: String)
    case loading(reason: String?)
    case failedToSend(reason: String)
    case failedToUpdate(reason: String)
    case failedToDelete(reason: String)
    case failedToBlock(reason: String)
    case failedToUnblock(reason: String)
    case failedToMute(reason: String)
    case failedToUnmute(reason: String)
    case failedToKick(reason: String)
}

public protocol Chat {
    var data: ChatData { get }
    var actions: ChatActions { get }
}

public func createChat(core: Core, websocket: WebSocket) -> Chat {
    return _Chat(core: core, websocket: websocket)
}

class _Chat: Chat {
    private static let logger = Logger(subsystem: "com.evemeta.zdk", category: String(describing: User.self))
    
    private let websocket: _InternalWebSocket
    private var cancellableSet: Set<AnyCancellable> = []
    let _data: ChatData
    public internal(set) lazy var actions: ChatActions = { _ChatActions(parent: self) }()
    var webviewBridge: WebViewChatBridgeHandler
    
    var data: ChatData {
        get {
            return self._data
        }
    }
    
    init(core: Core, websocket: WebSocket) {
        self.websocket = (websocket as! _InternalWebSocket)
        self._data = ChatData(coreData: core.data, wsData: websocket.data)
        self.webviewBridge = WebViewChatBridgeHandler(webview: (core as! WebViewCore).webview, data: self._data)
        
    }
    
    private func compareArrays(array1: [String], array2: [String]) -> (added: [String], removed: [String]) {
        let set1 = Set(array1)
        let set2 = Set(array2)

        let added = Array(set2.subtracting(set1))
        let removed = Array(set1.subtracting(set2))

        return (added, removed)
    }
}
