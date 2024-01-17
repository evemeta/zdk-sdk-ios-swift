//
//  WebSocket.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 30/11/2023.
//

import Foundation
import zdkpb
import SwiftProtobuf
import WebKit

enum WebSockerError: Error {
    case alreadyAttached
}

typealias UnregisterPacketHandler = () -> ()

private class Handler {
    let handlerFunc: (SwiftProtobuf.Message) -> ()
    
    init<T : SwiftProtobuf.Message>(_ handlerFunc: @escaping (T) -> ()){
        self.handlerFunc = {(a) -> () in
            handlerFunc(a as! T)
        }
    }
}

private class WebSocketPacketHandler {
    var packetHandlers: [String:[Handler]] = [:]
    private let packetTypes: [String:SwiftProtobuf.Message.Type] = {
        let types: [SwiftProtobuf.Message.Type] = [
            Room_Rooms_Public_Server_V1_EnterRoomPacket.self,
            Room_Connections_Public_Server_V1_CreateConnectionPacket.self,
            Sfu_Public_Server_V1_ConnectPacket.self,
            Sfu_Public_Server_V1_IceCandidatePacket.self,
        ]
        
        return types.enumerated().reduce(into: [String: SwiftProtobuf.Message.Type]()) { $0[$1.element.protoMessageName] = $1.element }
    }()
    
    
    func handleIncomingPacket(_ name: String, _ dataArray: NSArray){
        if !self.packetTypes.keys.contains(name) {
            print("Received unsupported packet: \(name).")
            return
        }
        if !self.packetHandlers.keys.contains(name) {
            print("There is no handler for this packet: \(name).")
            return
        }
        do{
            let packet = try self.packetTypes[name]!.init(serializedData: Data(dataArray as! Array<UInt8>))
            for handler in self.packetHandlers[name]! {
                handler.handlerFunc(packet)
            }
        }catch{
            print("Unexpected error when deserializing packet: \(error).")
        }
    }
}

func createWebSocket() -> WebSocket {
    return WKWebViewWebSocket()
}

protocol WebSocket {
//    func attach(_ webview: WKWebView) throws
}

protocol _InternalWebSocket: WebSocket{
    func addPacketHandler<T : SwiftProtobuf.Message>(_ handlerFunc: @escaping (T) -> ()) -> UnregisterPacketHandler
}

class WKWebViewWebSocket: _InternalWebSocket {

    private let wsph: WebSocketPacketHandler
    private var wvmh: WebViewMessageHandler?
    
    init(){
        print("WKWebViewWebSocket:init")
        self.wsph = WebSocketPacketHandler()
    }
    
    func attach(_ webview: WKWebView) throws {
        if self.wvmh != nil {
            throw WebSockerError.alreadyAttached
        }
        
        self.wvmh = WebViewMessageHandler(webview: webview, messageHandlerFunc: self.wsph.handleIncomingPacket)
    }
    
    func addPacketHandler<T : SwiftProtobuf.Message>(_ handlerFunc: @escaping (T) -> ()) -> UnregisterPacketHandler {
        print("addPacketHandler: \(T.protoMessageName)")
        var handlers = self.wsph.packetHandlers[T.protoMessageName] ?? []
        let handler = Handler(handlerFunc)
        handlers.append(handler)
        self.wsph.packetHandlers[T.protoMessageName] = handlers
        
        return {
            self.wsph.packetHandlers[T.protoMessageName]!.removeAll(where: { $0 === handler })
        }
    }
    
}

private class WebViewMessageHandler: NSObject, WKScriptMessageHandler {
    private let messageHandlerFunc: (String, NSArray) -> ()
    private let js = """
    const initInterval = setInterval(() => {
        if(zdkLatestModules && zdkLatestModules.WebSocket){
            clearInterval(initInterval);
            zdkLatestModules.WebSocket.events._onMessage(message => window.webkit.messageHandlers.nativeMessageHandler.postMessage({name: message["name"], data: Array.from(message["data"])}));
            console.log("injection complete");
        }else{
            console.log("waiting...");
        }
    }, 100);
    """
    
    init(webview: WKWebView, messageHandlerFunc: @escaping (String, NSArray) -> ()) {
        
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

        print(dict["name"]!)
        guard let name = dict["name"]! as? String else {
            return
        }
        
        guard let data = dict["data"]! as? NSArray else {
            return
        }
        
        self.messageHandlerFunc(name, data)
    }
    
}
