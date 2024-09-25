//
//  WebViewUserBridge.swift
//  ZDK
//
//  Created by Patryk Rogalski on 31/01/2024.
//

import Foundation
import WebKit

internal class WebViewUserBridgeHandler: NSObject, WKScriptMessageHandler {
    let webview: WKWebView
    private let data: UserData
    private let js = """
        window.userModuleInstance = user.createUser({
          config: {host: "%host%"}
        });
    
        const handler = window.webkit.messageHandlers.userHandler;

        window.userModuleInstance.data._token.onAutoChange((value) => {
            handler.postMessage({name: "token", data: value});
        });

        window.userModuleInstance.data.status.onAutoChange((value) => {
            handler.postMessage({name: "status", data: value});
        });

        window.userModuleInstance.data.clientId.onAutoChange((value) => {
            handler.postMessage({name: "clientId", data: value});
        });
    
        window.userModuleInstance.data.clientNickname.onAutoChange((value) => {
            handler.postMessage({name: "clientNickname", data: value});
        });
    
    """
    
    init(webview: WKWebView, data: UserData) {
        self.webview = webview
        self.data = data
        let script = WKUserScript(source: js.replacingOccurrences(of: "%host%", with: data.coreData.host), injectionTime: .atDocumentEnd, forMainFrameOnly: false)
    
        self.webview.configuration.userContentController.addUserScript(script)
        
        super.init()
        self.webview.configuration.userContentController.add(self, name: "userHandler")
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
        case "token":
            guard let dictData = dict["data"] else {
                return
            }
            
            guard let token = dictData as? String else {
                return
            }
            data.token = token
            data.coreData.token = token
            return
        case "clientId":
            guard let dictData = dict["data"] else {
                return
            }
            
            guard let value = dictData as? String else {
                return
            }
            data.clientId = value
            return
            
        case "clientNickname":
            guard let dictData = dict["data"] else {
                return
            }
            
            guard let value = dictData as? String else {
                return
            }
            data.clientNickname = value
            return
        case "status":
            let newStatus = UserStatus(rawValue: dict["data"]! as! String)!
            if newStatus != data.status {
                data.status = newStatus
            }
            return
        default:
            print("unhandeled data in userHandler")
            print(dict)
            break
        }
        
    }
    
}
