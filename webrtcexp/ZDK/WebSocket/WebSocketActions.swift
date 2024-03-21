//
//  WebSocketActions.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 04/02/2024.
//

import Foundation
import WebKit

public protocol WebSocketActions {
    func open() async throws
    func open(onCompletion: @escaping (Result<Void, Error>) -> Void)
    func close() async throws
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
}
