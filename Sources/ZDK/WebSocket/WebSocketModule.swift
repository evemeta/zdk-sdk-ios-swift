//
//  WebSocketModule.swift
//  ZDK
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
    /// Connection with the server is already open.
    case alreadyOpened
    case failedToPrepareMessage
    /// There is no connection with the server.
    case noConnection
    /// Unable to connect with the server.
    case connectionFailed
    /// Module is not initialized.
    case notInitialized
    case ackError(error: String)
}

/// Creates WebSocket module.
func createWebSocketModule(core: CoreModule, user: UserModule) -> WebSocketModule {
    return WKWebViewWebSocketModule(core: core)
}

/// WebSocket module.
///
/// The WebSocket module in ZDK provides users with a seamless connection to our ZDK server.
/// It is dedicated to ensuring that packets are accurately read and dispatched.
/// Notably, in cases where the connection is disrupted, this module possesses a built-in mechanism to attempt reconnection, ensuring persistent communication and enhanced user experience.
public protocol WebSocketModule {
    var data: WebSocketData { get }
    var actions: WebSocketActions { get }
    
    /// Destroys Module
    ///
    /// Use this function if you're planning to not use any of the functions in this module.
    /// This will clean up everything to the state as if it was never used.
    /// However, keep in mind that if you destroy a module that is used by another one as a dependency it will break.
    func destroy()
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
    var data: WebSocketData = WebSocketData()
    
    init(core: CoreModule){
        self.wsph = WebSocketPacketHandler()
        self.data.status = .idle
        
        self.nws = NativeWebSocketBridge(webview: (core as! WebViewCoreModule).webview)
        self.wvmh = WebViewMessageHandler(webview: (core as! WebViewCoreModule).webview, data: self.data, onAcknowledgePacket: self.onAcknowledgePacket, messageHandlerFunc: self.wsph.handleIncomingPacket)
    }
    
    func addPacketHandler<T : SwiftProtobuf.Message>(_ handlerFunc: @escaping (T) -> ()) -> AnyCancellable {
        return self.wsph.addPacketHandler(handlerFunc)
    }
    
    
    
}
