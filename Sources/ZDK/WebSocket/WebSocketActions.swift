//
//  WebSocketActions.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 04/02/2024.
//

import Foundation
import WebKit
import SwiftProtobuf
import zdkpb
import Combine

public protocol WebSocketActions {
    func open() async throws
    func open(onCompletion: @escaping (Result<Void, Error>) -> Void)
    func close() async throws
    func sendPacket<T : SwiftProtobuf.Message>(_ packet: T, waitForAcknowledgePacket: Bool) async throws
    func close(onCompletion: @escaping (Result<Void, Error>) -> Void)
}

class _WebSocketActions: WebSocketActions {
    let parent: WKWebViewWebSocketModule
    
    init(parent: WKWebViewWebSocketModule) {
        self.parent = parent
    }
    
    func open() async throws {
        let currentStatus = self.parent._data.status.value
        if currentStatus == .connected || currentStatus == .loading {
            throw WebSockerError.alreadyOpened
        }
        
        self.parent._data._status.value = .loading
        let sendCall = """
                try {
                  await window.wsModuleInstance.actions.open();
                }
                catch(err) {
                  console.log("ws err");
                  console.log(err);
                }
        """
        
        await self.parent.wvmh.webview.callAsyncJavaScript(sendCall, arguments: [:], in: nil, in: .page)
        
        let status = try await self.parent._data._status.filter({ s in
            return s == .connected || s == .interrupted
        }).async()
        
        if status != .connected {
            throw WebSockerError.connectionFailed
        }
    }
    
    public func open(onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.open()
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }

    func close() async throws {
        if self.parent._data.status.value == .idle {
            throw WebSockerError.noConnection
        }
        
        let sendCall = """
                try {
                  await window.wsModuleInstance.actions.close();
                }
                catch(err) {
                  console.log("ws err");
                  console.log(err);
                }
        """
        
        await self.parent.wvmh.webview.callAsyncJavaScript(sendCall, arguments: [:], in: nil, in: .page)
    }

    public func close(onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.close()
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }

    func sendPacket<T : SwiftProtobuf.Message>(_ packet: T) async throws {
        try await self.sendPacket(packet, waitForAcknowledgePacket: false)
    }

    func sendPacket<T : SwiftProtobuf.Message>(_ packet: T, waitForAcknowledgePacket: Bool = true) async throws {
        if self.parent._data.status.value != .connected {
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
        try await self.parent.wvmh.webview.callAsyncJavaScript(sendCall, arguments: ["data": [UInt8](message.serializedData())], in: nil, in: .page)
        if waitForAcknowledgePacket {
            let result = try await Publishers
                .Merge(
                    self.parent.onAcknowledgePacket.filter { ack in
                        ack.tag == message.tag
                    }.map({v in v as Any}).first(), self.parent._data._status.first(where: {newStatus in newStatus != .connected}).map({v in v as Any})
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
        return try Websocket_Public_Client_V1_Message.with {
            $0.name = T.protoMessageName
            $0.data = try packet.serializedData()
            $0.tag = UUID().uuidString
        }
    }
}
