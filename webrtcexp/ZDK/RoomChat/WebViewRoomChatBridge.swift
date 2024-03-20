//
//  WebViewRoomChatBridge.swift
//  webrtcexp
//
//  Created by Sylwia Fluder on 19/03/2024.
//

import Foundation
import WebKit
import zdkpb

internal class WebViewRoomChatBridgeHandler: NSObject, WKScriptMessageHandler {
    let webview: WKWebView
    private let js = """
    window.roomChatModuleInstance = roomChat.createRoomChat({
        userModule: window.userModuleInstance,
        webSocketModule: window.wsModuleInstance,
        roomModule: window.roomModuleInstance,
        chatsModule: window.chatModuleInstance
    });
    
    const roomChatHandler = window.webkit.messageHandlers.roomChatHandler;
        
    window.roomChatModuleInstance.data._fullState.val(x => {
        console.log(x)
    })
    
    const initIntervalChat = setInterval(() => {
    }, 100);

    """
    
    init(webview: WKWebView) {
        print("WebViewRoomChatBridgeHandler")
        self.webview = webview
        let script = WKUserScript(source: js, injectionTime: .atDocumentEnd, forMainFrameOnly: false)

        
        super.init()
        self.webview.configuration.userContentController.add(self, name: "roomChatHandler")
        self.webview.configuration.userContentController.addUserScript(script)

    }
    
    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        guard let dict = message.body as? [String : AnyObject] else {
            print("not a map")
            print(message.body)
            return
        }
        
        guard let name = dict["name"]! as? String else {
            return
        }
        
        switch name {
        default:
            print("unhandeled data in chatHandler")
            print(dict)
            break
        }
        
    }
    
    private func compareArrays(array1: [String], array2: [String]) -> (added: [String], removed: [String]) {
        let set1 = Set(array1)
        let set2 = Set(array2)

        let added = Array(set2.subtracting(set1))
        let removed = Array(set1.subtracting(set2))

        return (added, removed)
      }
    
}
