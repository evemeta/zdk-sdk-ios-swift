//
//  User.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 31/01/2024.
//

import Foundation

import Foundation
import os
import Combine
import WebKit

public protocol User {
    var data: UserData { get }
    var actions: UserActions { get }
}

public func createUser(core: Core, websocket: WebSocket) -> User {
    return _User(core: core, websocket: websocket)
}

class _User: User {
    private static let logger = Logger(subsystem: "com.evemeta.zdk", category: String(describing: User.self))
    
    private let websocket: _InternalWebSocket
    private var cancellableSet: Set<AnyCancellable> = []
    let _data: UserData
    public internal(set) lazy var actions: UserActions = { UserActions(parent: self) }()
    var webviewBridge: WebViewUserBridgeHandler
    
    var data: UserData {
        get {
            return self._data
        }
    }
    
    init(core: Core, websocket: WebSocket) {
        self.websocket = (websocket as! _InternalWebSocket)
        self._data = UserData(coreData: core.data)
        self.webviewBridge = WebViewUserBridgeHandler(webview: (core as! WebViewCore).webview, data: self._data)
    }
    
}
