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
}

class _WebSocketActions: WebSocketActions {
    let parent: WKWebViewWebSocket
    
    init(parent: WKWebViewWebSocket) {
        self.parent = parent
    }
    
    func open() async throws {
        if self.parent._data.status.value == .connected {
            throw WebSockerError.alreadyOpened
        }
        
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
}
