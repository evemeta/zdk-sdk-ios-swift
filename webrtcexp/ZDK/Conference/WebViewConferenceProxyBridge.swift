//
//  WebViewConferenceProxyBridge.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 13/12/2023.
//

import Foundation
import WebKit

internal class WebViewConferenceProxyBridgeHandler: NSObject, WKScriptMessageHandler {
    private let data: ConferenceData
    private let js = """
    window.cpModuleInstance = conferenceProxy.createConferenceProxy({
          userModule: window.userModuleInstance,
          webSocketModule: window.wsModuleInstance,
          roomModule: window.roomModuleInstance
    });
    
    const conferenceProxyHandler = window.webkit.messageHandlers.conferenceProxyHandler;
    window.cpModuleInstance.data.serviceConnectionStatus.onAutoChange((value) => {
        console.log("serviceConnectionStatus");
        console.log(value);
        window.webkit.messageHandlers.conferenceProxyHandler.postMessage({name: "serviceConnectionStatus", data: value});
    });
    window.cpModuleInstance.data.isConferenceSyncing.onAutoChange((value) => {
        console.log("isConferenceSyncing");
        console.log(value);
        window.webkit.messageHandlers.conferenceProxyHandler.postMessage({name: "isConferenceSyncing", data: value});
    });
        //window.cpModuleInstance.data.streams.onAutoChange((value) => {
        //    console.log("streams");
        //    console.log(value);
        //    window.webkit.messageHandlers.conferenceProxyHandler.postMessage({name: "streams", data: (value ?? []).map((value) => Array.from(JSON.stringify(value)).map(letter => letter.charCodeAt(0)))});
        //});
    window.cpModuleInstance.data.connections.onAutoChange((value) => {
        console.log("connections");
        console.log(value);
        window.webkit.messageHandlers.conferenceProxyHandler.postMessage({name: "connections", data: (value ?? []).map((value) => Array.from(JSON.stringify(value)).map(letter => letter.charCodeAt(0)))});
    });
    window.cpModuleInstance.data.conferenceSyncStatuses.onAutoChange((value) => {
        console.log("conferenceSyncStatuses");
        console.log(value);
        window.webkit.messageHandlers.conferenceProxyHandler.postMessage({name: "conferenceSyncStatuses", data: value});
    });
    """
    
    init(webview: WKWebView, data: ConferenceData) {
        print("WebViewConferenceProxyBridgeHandler")
        self.data = data
        let script = WKUserScript(source: js, injectionTime: .atDocumentEnd, forMainFrameOnly: false)
        webview.configuration.userContentController.addUserScript(script)
        
        super.init()
        webview.configuration.userContentController.add(self, name: "conferenceProxyHandler")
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
        
        switch name{
        case "conferenceSyncStatuses":
            guard let data = dict["data"]! as? [String : String] else {
                return
            }
            
            self.data.conferenceSyncStatuses = ConferenceSyncStatuses(streams: self.data.conferenceSyncStatuses.streams, connections: SyncStatus(rawValue: data["connections"]!)!)
//            self.data.conferenceSyncStatuses = ConferenceSyncStatuses(streams: SyncStatus(rawValue: data["streams"]!)!, connections: SyncStatus(rawValue: data["connections"]!)!)
            break
        case "streams":
            guard let data = dict["data"]! as? NSArray else {
                return
            }
            
            self.data.handleUpdate(data, subject: self.data.streams, fromJSON: true)
            break
        case "connections":
            guard let data = dict["data"]! as? NSArray else {
                return
            }
            
            self.data.handleUpdate(data, subject: self.data.connections, fromJSON: true)
            break
        case "isConferenceSyncing":
            guard let data = dict["data"]! as? Int else {
                return
            }
            
            self.data.isConferenceSyncing = data == 1 ? true : false
            break
        default:
            print("unhandled data in conferenceProxyHandler")
            print(dict)
            break
        }
        
    }
    
}
