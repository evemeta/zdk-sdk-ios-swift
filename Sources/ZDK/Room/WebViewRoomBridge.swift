//
//  WebViewRoomBridge.swift
//  ZDK
//
//  Created by Patryk Rogalski on 24/01/2024.
//

import Foundation
import WebKit

internal class WebViewRoomBridgeHandler: NSObject, WKScriptMessageHandler {
    let webview: WKWebView
    private let data: RoomData
    private let js = """
    BigInt.prototype["toJSON"] = function () {
      return this.toString();
    };
    window.roomModuleInstance = room.createRoom({
      userModule: window.userModuleInstance,
      webSocketModule: window.wsModuleInstance,
    });
    
    const roomHandler = window.webkit.messageHandlers.roomHandler;
    
    //roomHandler.postMessage({name: "members", data: (zdkLatestModules.Room.data.members.val() ?? []).map((value) => Array.from(JSON.toString(value)).map(letter => letter.charCodeAt(0)))});
    
    window.roomModuleInstance.data.members.onAutoChange((value) => {
        console.log("members");
        console.log(value);
        window.webkit.messageHandlers.roomHandler.postMessage({name: "members", data: (value ?? []).map((value) => Array.from(JSON.stringify(value)).map(letter => letter.charCodeAt(0)))});
    });
    
    roomHandler.postMessage({name: "blockedMembersIds", data: (zdkLatestModules.Room.data.blockedMembersIds.val() ?? []).map((value) => value)});
    
    window.roomModuleInstance.data.blockedMembersIds.onChange((value) => {
        console.log("restrictions");
        console.log(value);
        window.webkit.messageHandlers.roomHandler.postMessage({name: "blockedMembersIds", data: value.map((value) => value)});
    });
    
    window.roomModuleInstance.data.status.onAutoChange((value) => {
        window.webkit.messageHandlers.roomHandler.postMessage({name: "status", data: value});
    });
    
    window.roomModuleInstance.data.chatId.onAutoChange((value) => {
       window.webkit.messageHandlers.roomHandler.postMessage({name: "chatId", data: value || undefined});
    });
    
    window.roomModuleInstance.data.capacity.onAutoChange((value) => {
       window.webkit.messageHandlers.roomHandler.postMessage({name: "capacity", data: Number(value || -1)});
    });
    """
    
    init(webview: WKWebView, data: RoomData) {
        self.webview = webview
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
            
            self.data.handleUpdate(data, variable: &self.data.members, fromJSON: true)
            break
        case "blockedMembersIds":
            guard let data = dict["data"]! as? NSArray else {
                return
            }
            
            self.data.handleUpdate(data, variable: &self.data.blockedMembersIds)
            break
        case "status":
            let newStatus = RoomStatus(rawValue: dict["data"]! as! String)!
            if newStatus != data.status {
                data.status = newStatus
            }
            return
        case "chatId":
            guard let data = dict["data"] as? String else {
                return
            }
            
            self.data.chatId = data
            return
        case "capacity":
            guard let data = dict["data"] as? Int else {
                return
            }
            
            self.data.capacity = data
            return
        default:
            print("unhandled data in roomHandler")
            print(dict)
            break
        }
        
    }
    
}
