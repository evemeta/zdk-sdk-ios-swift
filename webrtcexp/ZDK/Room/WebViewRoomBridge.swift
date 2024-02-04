//
//  WebViewRoomBridge.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 24/01/2024.
//

import Foundation
import WebKit

internal class WebViewRoomBridgeHandler: NSObject, WKScriptMessageHandler {
    let webview: WKWebView
    private let data: RoomData
    private let js = """
    const initIntervalRoom = setInterval(() => {
        if(zdkLatestModules && zdkLatestModules.Room){
            clearInterval(initIntervalRoom);
            const MESSAGE_TYPE = Symbol.for("protobuf-ts/message-type");
            const roomHandler = window.webkit.messageHandlers.roomHandler;
    
            roomHandler.postMessage({name: "members", data: (zdkLatestModules.Room.data.members.val() ?? []).map((value) => Array.from(value[MESSAGE_TYPE].toBinary(value)))});
    //            roomHandler.postMessage({name: "roomSyncStatuses", data: zdkLatestModules.Room.data.syncStatuses.val()});
            roomHandler.postMessage({name: "status", data: zdkLatestModules.Room.data.status.val()});
            
            zdkLatestModules.Room.data.members.onChange((value) => {
                console.log("members");
                console.log(value);
                window.webkit.messageHandlers.roomHandler.postMessage({name: "members", data: value.map((value) => Array.from(value[MESSAGE_TYPE].toBinary(value)))});
            });
            
    //            zdkLatestModules.Room.data.syncStatuses.onChange((value) => {
    //                console.log("roomSyncStatuses");
    //                console.log(value);
    //                window.webkit.messageHandlers.roomHandler.postMessage({name: "roomSyncStatuses", data: value});
    //            });
    //    
            zdkLatestModules.Room.data.status.onChange((value) => {
                window.webkit.messageHandlers.roomHandler.postMessage({name: "status", data: value});
            });
    
            console.log("injection complete room");
        }else{
            console.log("waiting... room");
        }
    }, 100);
    """
    
    init(webview: WKWebView, data: RoomData) {
        print("WebViewRoomBridgeHandler")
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
            
            self.data.handleUpdate(data, subject: self.data.members)
            break
//        case "roomSyncStatuses":
//            guard let data = dict["data"]! as? [String : String] else {
//                return
//            }
//            
//            self.data.syncStatuses = RoomSyncStatuses(room: SyncStatus(rawValue: data["room"]!)!, members: SyncStatus(rawValue: data["members"]!)!, restrictions: SyncStatus(rawValue: data["restrictions"]!)!)
//            break
        case "status":
            let newStatus = RoomStatus(rawValue: dict["data"]! as! String)!
            if newStatus != data.status {
                data.status = newStatus
            }
            return
        default:
            print("unhandeled data in roomHandler")
            print(dict)
            break
        }
        
    }
    
}
