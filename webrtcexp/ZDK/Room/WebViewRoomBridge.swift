//
//  WebViewRoomBridge.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 24/01/2024.
//

import Foundation
import WebKit

internal class WebViewRoomBridgeHandler: NSObject, WKScriptMessageHandler {
    private let data: RoomData
    private let js = """
    const initInterval3 = setInterval(() => {
        if(zdkLatestModules && zdkLatestModules.Room){
            clearInterval(initInterval3);
            const MESSAGE_TYPE = Symbol.for("protobuf-ts/message-type");
            const roomHandler = window.webkit.messageHandlers.roomHandler;
    
            roomHandler.postMessage({name: "members", data: (zdkLatestModules.Room.data.members.val() ?? []).map((value) => Array.from(value[MESSAGE_TYPE].toBinary(value)))});
    
            
            zdkLatestModules.Room.data.members.onChange((value) => {
                console.log("members");
                console.log(value);
                window.webkit.messageHandlers.roomHandler.postMessage({name: "members", data: value.map((value) => Array.from(value[MESSAGE_TYPE].toBinary(value)))});
            });
            
            console.log("injection complete 3");
        }else{
            console.log("waiting... 3");
        }
    }, 100);
    """
    
    init(webview: WKWebView, data: RoomData) {
        print("WebViewRoomBridgeHandler")
        self.data = data
        let script = WKUserScript(source: js, injectionTime: .atDocumentEnd, forMainFrameOnly: false)
        webview.configuration.userContentController.addUserScript(script)
        
        super.init()
        webview.configuration.userContentController.add(self, name: "roomHandler")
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
        case "members":
            guard let data = dict["data"]! as? NSArray else {
                return
            }
            
            self.data.handleUpdate(data, subject: self.data.members)
            break
        default:
            print("unhandeled data in roomHandler")
            print(dict)
            break
        }
        
    }
    
}
