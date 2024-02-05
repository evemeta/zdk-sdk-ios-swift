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
        guard let wvmh = self.parent.wvmh else {
            throw WebSockerError.notInitialized
        }
        
        if self.parent._data.status.value == .connected {
            throw WebSockerError.alreadyOpened
        }
        
        let sendCall = """
                try {
                  await zdkLatestModules.WebSocket.actions.open();
                }
                catch(err) {
                  console.log("ws err");
                  console.log(err);
                }
        """
        
        await wvmh.webview.callAsyncJavaScript(sendCall, arguments: [:], in: nil, in: .page)
        
        let status = try await self.parent._data._status.filter({ s in
            return s == .connected || s == .interrupted
        }).async()
        
        if status != .connected {
            throw WebSockerError.connectionFailed
        }
    }
    
}
