//
//  WebViewCoreBridge.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 18/03/2024.
//

import Foundation
import WebKit

internal class WebViewCoreBridgeHandler: NSObject, WKScriptMessageHandler {
    let webview: WKWebView
    
    init(webview: WKWebView) {
        print("core bridge")
        self.webview = webview
        super.init()
        self.webview.configuration.userContentController.add(self, name: "coreHandler")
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
        case "error":
            guard let dictData = dict["data"] else {
                return
            }
            
            guard let errMsg = dictData as? String else {
                return
            }
            
            WebViewCore.logger.error("An error had occured in webview: \(errMsg)")
            return
        default:
            print("unhandeled data in coreHandler")
            print(dict)
            break
        }
        
        
    }
    
}
