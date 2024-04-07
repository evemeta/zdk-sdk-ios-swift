//
//  WebSocketActions.swift
//  ZDK
//
//  Created by Patryk Rogalski on 04/02/2024.
//

import Foundation
import WebKit
import SwiftProtobuf
import zdkpb
import Combine

@globalActor public actor WebSocketActionsActor {
    public static var shared = WebSocketActionsActor()
}

public protocol WebSocketActions {
    /// Attempts to open connection with the server.
    ///
    /// Executes the process to establish a WebSocket connection.
    /// It is essential to ensure that the User Module is correctly configured prior to invoking this action.
    ///
    /// - Returns: Nothing is returned if connection had been established.
    ///
    /// - Throws: `WebSockerError.alreadyOpened` if connection is already open, or `WebSockerError.connectionFailed` is connection couldn't be established.
    @WebSocketActionsActor func open() async throws
    
    /// Closes connection with the server.
    ///
    /// Initiates the closure or termination of the active WebSocket connection.
    /// This action should be used to explicitly close the connection when it is no longer needed or when the application is preparing to shut down or restart its connection processes.
    ///
    /// - Throws: `WebSockerError.noConnection` if connection is already closed.
    @WebSocketActionsActor func close() async throws
    
    /// Sends packet if connection is open
    ///
    /// - Throws: `WebSockerError.noConnection`if not connected with the server, or `WebSockerError.failedToPrepareMessage` if the packet cannot be prepared, or `WebSockerError.ackError` if the packet wasn't acknowledged by the server.
    @WebSocketActionsActor func sendPacket<T : SwiftProtobuf.Message>(_ packet: T, waitForAcknowledgePacket: Bool) async throws
    
}

class _WebSocketActions: WebSocketActions {
    let parent: WKWebViewWebSocketModule
    
    init(parent: WKWebViewWebSocketModule) {
        self.parent = parent
    }
    
    func open() async throws {
        self.parent.amIDead()
        
        let currentStatus = self.parent.data.status
        if currentStatus == .connected || currentStatus == .loading {
            throw WebSockerError.alreadyOpened
        }
        
        self.parent.data.status = .loading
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
        
        let status = try await self.parent.data.$status.filter({ s in
            return s == .connected || s == .interrupted
        }).async()
        
        if status != .connected {
            throw WebSockerError.connectionFailed
        }
    }

    func close() async throws {
        self.parent.amIDead()
        
        if self.parent.data.status == .idle {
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

    func sendPacket<T : SwiftProtobuf.Message>(_ packet: T) async throws {
        try await self.sendPacket(packet, waitForAcknowledgePacket: false)
    }

    func sendPacket<T : SwiftProtobuf.Message>(_ packet: T, waitForAcknowledgePacket: Bool = true) async throws {
        self.parent.amIDead()
        
        if self.parent.data.status != .connected {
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
                    }.map({v in v as Any}).first(), self.parent.data.$status.first(where: {newStatus in newStatus != .connected}).map({v in v as Any})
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
