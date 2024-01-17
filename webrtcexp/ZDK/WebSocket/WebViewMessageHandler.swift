//
//  WebViewMessageHandler.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 13/12/2023.
//

import Foundation
import WebKit
import Combine
import zdkpb

internal class WebViewMessageHandler: NSObject, WKScriptMessageHandler {
    let webview: WKWebView
    private let data: WKWebViewWebSocketData
    private let onAcknowledgePacket: PassthroughSubject<Websocket_Public_Server_V1_AcknowledgePacket, Never>
    private let messageHandlerFunc: (String, NSArray) -> ()
    private let js = """
    const initInterval = setInterval(() => {
        if(zdkLatestModules && zdkLatestModules.WebSocket){
            clearInterval(initInterval);
            const MESSAGE_TYPE = Symbol.for("protobuf-ts/message-type");
            zdkLatestModules.WebSocket.events._onMessage(message => window.webkit.messageHandlers.nativeMessageHandler.postMessage({name: message["name"], data: Array.from(message["data"])}));
            zdkLatestModules.WebSocket.events._onAcknowledgePacket$.subscribe({
                next: (v) => window.webkit.messageHandlers.nativeMessageHandler.postMessage({name: 'ack', data: Array.from(v[MESSAGE_TYPE].toBinary(v))}),
            });
            zdkLatestModules.WebSocket.data.status.onChange((value) => {
                window.webkit.messageHandlers.nativeMessageHandler.postMessage({name: "status", data: value});
            });
    
            window.webkit.messageHandlers.nativeMessageHandler.postMessage({name: "host", data: zdkLatestModules.User.config.host});
            window.webkit.messageHandlers.nativeMessageHandler.postMessage({name: "status", data: zdkLatestModules.WebSocket.data.status.val()});
            console.log("injection complete");
        }else{
            console.log("waiting...");
        }
    }, 100);
    
    const initIntervalUser = setInterval(() => {
        if(zdkLatestModules && zdkLatestModules.User){
            clearInterval(initIntervalUser);
            zdkLatestModules.User.data._token.onChange((value) => {
                window.webkit.messageHandlers.nativeMessageHandler.postMessage({name: "token", data: value});
            });
    
            window.webkit.messageHandlers.nativeMessageHandler.postMessage({name: "token", data: zdkLatestModules.User.data._token.val()});
    
            zdkLatestModules.User.data.clientId.onChange((value) => {
                window.webkit.messageHandlers.nativeMessageHandler.postMessage({name: "clientId", data: value});
            });
    
            window.webkit.messageHandlers.nativeMessageHandler.postMessage({name: "clientId", data: zdkLatestModules.User.data.clientId.val()});
            console.log("injection complete");
        }else{
            console.log("waiting...");
        }
    }, 100);
    """
    
    init(webview: WKWebView, data: WKWebViewWebSocketData, onAcknowledgePacket: PassthroughSubject<Websocket_Public_Server_V1_AcknowledgePacket, Never>, messageHandlerFunc: @escaping (String, NSArray) -> ()) {
        self.webview = webview
        self.data = data
        self.onAcknowledgePacket = onAcknowledgePacket
        self.messageHandlerFunc = messageHandlerFunc
        let script = WKUserScript(source: js, injectionTime: .atDocumentEnd, forMainFrameOnly: false)
        webview.configuration.userContentController.addUserScript(script)
        
        super.init()
        webview.configuration.userContentController.add(self, name: "nativeMessageHandler")
    }
    
    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        guard let dict = message.body as? [String : AnyObject] else {
            return
        }

        guard let name = dict["name"]! as? String else {
            return
        }
        
        switch name {
        case "status":
            let newStatus = TransportStatus(rawValue: dict["data"]! as! String)!
            if newStatus != data._status.value {
                data._status.value = newStatus
            }
            return
        case "host":
            data._host.value = dict["data"]! as! String
            print("host: \(data._host.value)")
            return
        case "token":
            guard let dictData = dict["data"] else {
                return
            }
            
            guard let token = dictData as? String else {
                return
            }
            data._token.value = token
            print("new token: \(token)")
            return
        case "clientId":
            guard let dictData = dict["data"] else {
                return
            }
            
            guard let value = dictData as? String else {
                return
            }
            data._clientId.value = value
            print("new clientId: \(value)")
            return
        case "ack":
            guard let data = dict["data"]! as? NSArray else {
                return
            }
            
            self.onAcknowledgePacket.send(try! Websocket_Public_Server_V1_AcknowledgePacket(serializedData: Data(data as! Array<UInt8>)))
            return
        default:
            guard let data = dict["data"]! as? NSArray else {
                return
            }
            
            self.messageHandlerFunc(name, data)
        }
        
    }
    
}
