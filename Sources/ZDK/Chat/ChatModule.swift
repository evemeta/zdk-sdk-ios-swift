//
//  ChatModule.swift
//  ZDK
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

/// ChatModule
///
/// The Chats module is responsible for managing chats. It provides actions to send, update, delete, and resend messages, as well as accessors to retrieve chat-related data.
/// When the Chats module is integrated with the Room module, it enables users to seamlessly send and receive messages within a room, enriching the in-room communication experience.
public protocol ChatModule {
    var data: ChatData { get }
    var actions: ChatActions { get }
    func addEventListener(_ delegate: ChatEvents)

    /// Destroys Module
    ///
    /// Use this function if you're planning to not use any of the functions in this module.
    /// This will clean up everything to the state as if it was never used.
    /// However, keep in mind that if you destroy a module that is used by another one as a dependency it will break.
    func destroy()
}

public func createChatModule(core: CoreModule, websocket: WebSocketModule) -> ChatModule {
    return _ChatModule(core: core, websocket: websocket)
}

class _ChatModule: Module<ChatEvents>, ChatModule {
    
    static let logger = Logger(subsystem: "com.evemeta.zdk", category: String(describing: ChatModule.self))
    
    let websocket: _InternalWebSocketModule
    let _data: ChatData
    public internal(set) lazy var actions: ChatActions = { _ChatActions(parent: self) }()
    var webviewBridge: WebViewChatBridgeHandler

    var data: ChatData {
        get {
            return self._data
        }
    }
    
    init(core: CoreModule, websocket: WebSocketModule) {
        self.websocket = (websocket as! _InternalWebSocketModule)
        self._data = ChatData(coreData: core.data, wsData: websocket.data)
        self.webviewBridge = WebViewChatBridgeHandler(webview: (core as! WebViewCoreModule).webview, data: self._data)
    }
}
