//
//  WebViewCoreBridge.swift
//  ZDK
//
//  Created by Patryk Rogalski on 18/03/2024.
//

import Foundation
import WebKit

internal class WebViewCoreBridgeHandler: NSObject, WKScriptMessageHandler {
    let webview: WKWebView
    private let js = """
          window.onerror = function (message, file, line, col, error) {
             const errMsg = `${message} (${file}:${line}:${col})`;
             window.webkit.messageHandlers.coreHandler.postMessage({name: "error", data: errMsg});
             return false;
          };
    
    """
    
    init(webview: WKWebView) {
        self.webview = webview
        let script = WKUserScript(source: js, injectionTime: .atDocumentStart, forMainFrameOnly: true)
        self.webview.configuration.userContentController.addUserScript(script)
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
            
            WebViewCoreModule.logger.error("An error had occured in webview: \(errMsg)")
            return
        default:
            print("unhandeled data in coreHandler")
            print(dict)
            break
        }
        
        
    }
    
}
