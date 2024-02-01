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

class Room {
    private static let logger = Logger(subsystem: "com.evemeta.zdk", category: String(describing: Room.self))
    
    private let websocket: _InternalWebSocket
    let data: RoomData = RoomData()
    private var webviewBridge: WebViewRoomBridgeHandler?
    private var cancellableSet: Set<AnyCancellable> = []
    
    init(websocket: WebSocket) {
        self.websocket = (websocket as! _InternalWebSocket)
        self.websocket.addOnWebViewAttachListener(self.onWebViewAttach)
    }
    
    private func onWebViewAttach(_ webview: WKWebView){
        self.webviewBridge = WebViewRoomBridgeHandler(webview: webview, data: self.data)
    }
}
