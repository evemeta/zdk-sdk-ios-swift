//
//  WebSocket.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 30/11/2023.
//

import Foundation
import zdkpb
import SwiftProtobuf
import WebKit
import Combine
import GRPC

public enum WebSockerError: Error {
    case alreadyAttached
    case alreadyOpened
    case failedToPrepareMessage
    case noConnection
    case connectionFailed
    case notInitialized
    case ackError(error: String)
}

func createWebSocketModule(core: CoreModule, user: UserModule) -> WebSocketModule {
    return WKWebViewWebSocketModule(core: core)
}

public protocol WebSocketData {
    var status: ReadOnlyCurrentValueSubject<TransportStatus, Never> { get }
}

public protocol WebSocketModule {
    var data: WebSocketData { get }
    var actions: WebSocketActions { get }
    //    func attach(_ webview: WKWebView) throws
}

protocol _InternalWebSocketModule: WebSocketModule{
    func addPacketHandler<T : SwiftProtobuf.Message>(_ handlerFunc: @escaping (T) -> ()) -> AnyCancellable
}


class WKWebViewWebSocketModule: Module<WebSocketEvents>, _InternalWebSocketModule {
    
    let wsph: WebSocketPacketHandler
    let nws: NativeWebSocketBridge
    public internal(set) lazy var actions: WebSocketActions = { _WebSocketActions(parent: self) }()
    var wvmh: WebViewMessageHandler
    let onAcknowledgePacket = PassthroughSubject<Websocket_Public_Server_V1_AcknowledgePacket, Never>()
    let _data: WKWebViewWebSocketData = WKWebViewWebSocketData()
    
    var data: WebSocketData {
        get {
            _data
        }
    }
    
    init(core: CoreModule){
        print("WKWebViewWebSocket:init")
        self.wsph = WebSocketPacketHandler()
        self._data._status.value = .idle
        
        self.nws = NativeWebSocketBridge(webview: (core as! WebViewCoreModule).webview)
        self.wvmh = WebViewMessageHandler(webview: (core as! WebViewCoreModule).webview, data: self._data, onAcknowledgePacket: self.onAcknowledgePacket, messageHandlerFunc: self.wsph.handleIncomingPacket)
    }
    
    func addPacketHandler<T : SwiftProtobuf.Message>(_ handlerFunc: @escaping (T) -> ()) -> AnyCancellable {
        return self.wsph.addPacketHandler(handlerFunc)
    }
    
    
    
}
