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

func createWebSocket(core: Core) -> WebSocket {
    return WKWebViewWebSocket(core: core)
}

public protocol WebSocketData {
    var status: ReadOnlyCurrentValueSubject<TransportStatus, Never> { get }
}

public protocol WebSocket {
    var data: WebSocketData { get }
    var actions: WebSocketActions { get }
    //    func attach(_ webview: WKWebView) throws
}

protocol _InternalWebSocket: WebSocket{
    func addPacketHandler<T : SwiftProtobuf.Message>(_ handlerFunc: @escaping (T) -> ()) -> AnyCancellable
    func sendPacket<T : SwiftProtobuf.Message>(_ packet: T, waitForAcknowledgePacket: Bool) async throws
}


class WKWebViewWebSocket: _InternalWebSocket {
    
    private var cancellableSet: Set<AnyCancellable> = []
    let wsph: WebSocketPacketHandler
    public internal(set) lazy var actions: WebSocketActions = { _WebSocketActions(parent: self) }()
    var wvmh: WebViewMessageHandler?
    let onAcknowledgePacket = PassthroughSubject<Websocket_Public_Server_V1_AcknowledgePacket, Never>()
    let _data: WKWebViewWebSocketData = WKWebViewWebSocketData()
    
    var data: WebSocketData {
        get {
            _data
        }
    }
    
    init(core: Core){
        print("WKWebViewWebSocket:init")
        self.wsph = WebSocketPacketHandler()
        self._data._status.sink { receiveValue in
            print("ws status: \(receiveValue)")
        }.store(in: &cancellableSet)
        self._data._status.value = .idle
        
        self.wvmh = WebViewMessageHandler(webview: (core as! WebViewCore).webview, data: self._data, onAcknowledgePacket: self.onAcknowledgePacket, messageHandlerFunc: self.wsph.handleIncomingPacket)
    }
    
    func addPacketHandler<T : SwiftProtobuf.Message>(_ handlerFunc: @escaping (T) -> ()) -> AnyCancellable {
        return self.wsph.addPacketHandler(handlerFunc)
    }
    
    func sendPacket<T : SwiftProtobuf.Message>(_ packet: T) async throws {
        try await self.sendPacket(packet, waitForAcknowledgePacket: false)
    }
    
    func sendPacket<T : SwiftProtobuf.Message>(_ packet: T, waitForAcknowledgePacket: Bool = true) async throws {
        guard let wvmh = self.wvmh else {
            throw WebSockerError.notInitialized
        }
        
        if self._data.status.value != .connected {
            throw WebSockerError.noConnection
        }
        
        guard let message = try? self.prepareMessage(packet) else {
            throw WebSockerError.failedToPrepareMessage
        }
        
        let sendCall = """
                try {
                  zdkLatestModules.WebSocket.webSocket.next(new Uint8Array(data));
                }
                catch(err) {
                  console.log("ws err");
                  console.log(err);
                }
        """
        try await wvmh.webview.callAsyncJavaScript(sendCall, arguments: ["data": [UInt8](message.serializedData())], in: nil, in: .page)
        if waitForAcknowledgePacket {
            let result = try await Publishers
                .Merge(
                    self.onAcknowledgePacket.filter { ack in
                        ack.tag == message.tag
                    }.map({v in v as Any}).first(), self._data._status.first(where: {newStatus in newStatus != .connected}).map({v in v as Any})
                ).async()
            
            if let ack = result as? Websocket_Public_Server_V1_AcknowledgePacket {
                if ack.error != "" {
                    throw WebSockerError.ackError(error: ack.error)
                }
            }else{
                throw WebSockerError.ackError(error: "State changed to disconnected while waiting for AcknowledgePacket")
            }
            
        }
    }
    
    
    
    private func prepareMessage<T : SwiftProtobuf.Message>(_ packet: T) throws -> Websocket_Public_Client_V1_Message {
        var message = Websocket_Public_Client_V1_Message()
        message.name = T.protoMessageName
        message.data = try packet.serializedData()
        message.tag = UUID().uuidString
        
        return message
    }
    
}
