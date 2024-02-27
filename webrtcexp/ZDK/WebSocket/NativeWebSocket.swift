//
//  NativeWebSocket.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 26/02/2024.
//

import Foundation
import WebKit

class NativeWebSocketBridge: NSObject, WKScriptMessageHandler {
 
    private let webview: WKWebView
    private var instanceMap: [Int:URLSessionWebSocketTask] = [:]
    private let js = """
    
    window.wsInstancesMap = new Map();
    var nwsInstanceNumber = 0;
    class NativeWebsocket {
        constructor(...args) {
            this.readyState = 0;
            this.instanceNumber = nwsInstanceNumber++;
            console.log("NativeWebsocket::init");
            const url = args[0];
            const options = args.length == 2 ? args[1] : [];
            console.log(url);
            console.log(options);
            const data = {instanceNumber: this.instanceNumber, url: url, options: options};
            window.wsInstancesMap.set(this.instanceNumber, this);
            window.webkit.messageHandlers.nativeWebSocketImplMessageHandler.postMessage({name: "init", data: data});
        }
    
        close(){
            console.log("NativeWebsocket::close");
            window.webkit.messageHandlers.nativeWebSocketImplMessageHandler.postMessage({name: "close", data: {instanceNumber: this.instanceNumber}});
        }
    
        send(data){
            window.webkit.messageHandlers.nativeWebSocketImplMessageHandler.postMessage({name: "send", data: {instanceNumber: this.instanceNumber, data: Array.from(data)}});
            console.log("NativeWebsocket::send");
            console.log(data);
        }
    
        addEventListener(type, callback) {
            console.log("NativeWebsocket::addEventListener");
            console.log(type);
        }
    
        onmessage(event){
            console.log("NativeWebsocket::onmessage not overriden");
        }
    
        onopen(event){
            console.log("NativeWebsocket::onopen not overriden");
        }
    }
    
    window.WebSocket = NativeWebsocket;
    """
    
    init(webview: WKWebView) {
        self.webview = webview
        let script = WKUserScript(source: js, injectionTime: .atDocumentEnd, forMainFrameOnly: false)
        webview.configuration.userContentController.addUserScript(script)
        
        super.init()
        webview.configuration.userContentController.add(self, name: "nativeWebSocketImplMessageHandler")
    }
    
    
    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        guard let dict = message.body as? [String : AnyObject] else {
            return
        }

        guard let name = dict["name"]! as? String else {
            return
        }

        guard let data = dict["data"]! as? [String : AnyObject] else {
            return
        }
        
        switch name {
        case "send":
            let instanceNumber = data["instanceNumber"]! as! Int;
            guard let data = data["data"]! as? NSArray else {
                return
            }
            self.send(instanceNumber: instanceNumber, data: Data(data as! Array<UInt8>))
            return
        case "close":
            let instanceNumber = data["instanceNumber"]! as! Int;
            self.close(instanceNumber: instanceNumber)
            return
        case "init":
            let instanceNumber = data["instanceNumber"]! as! Int;
            let urlSession = URLSession(configuration: .default, delegate: NativeWebSocketDelegate(self, instanceNumber: instanceNumber), delegateQueue: nil)
            let url = data["url"]! as! String;
            let wsInstance = urlSession.webSocketTask(with: URL(string: url)!, protocols: ["binary"])
            
            self.readMessage(wsInstance, instanceNumber: instanceNumber)
            //URLSessionWebSocketTask
            
            self.instanceMap[instanceNumber] = wsInstance
            wsInstance.resume()
            return
        default:
            print("unhandeled nativews data: \(name) = \(dict)")
        }
        
    }
    
    fileprivate func send(instanceNumber: Int, data: Data){
        guard let wsInstance = self.instanceMap[instanceNumber] else { return }
        wsInstance.send(URLSessionWebSocketTask.Message.data(data)) { err in
            if err != nil {
                fatalError("failed to send ws message: \(err)")
            }
        }
    }
    
    fileprivate func passOpen(instanceNumber: Int){
        let call = """
            const wsInstance = window.wsInstancesMap.get(instanceNumber);
            wsInstance.readyState = 1;
            wsInstance.onopen();
        """
        Task{
            do {
                
                try await self.webview.callAsyncJavaScript(call, arguments: ["instanceNumber": instanceNumber], contentWorld: .page)
            }catch{
                fatalError("failed to pass message: \(error)")
            }
            
        }
    }
    
    fileprivate func passMessage(instanceNumber: Int, data: Data){
        let array = data.withUnsafeBytes { (pointer: UnsafePointer<UInt8>) -> [UInt8] in
            let buffer = UnsafeBufferPointer(start: pointer, count: data.count)
            return Array<UInt8>(buffer)
        }
        
        let call = """
            try{
                console.log("data");
                const uint8array = new Uint8Array(data);
                const blob = new Blob([uint8array.buffer], {type: 'application/octet-stream'});
                console.log(blob);
                window.wsInstancesMap.get(instanceNumber).onmessage(new MessageEvent("message", {
                    data: blob,
                }));
            }catch(err){
                console.log(err);
            }
            
        """
        Task{
            do {
                
                try await self.webview.callAsyncJavaScript(call, arguments: ["instanceNumber": instanceNumber, "data": array], contentWorld: .page)
            }catch{
                fatalError("failed to pass message: \(error)")
            }
            
        }
    }
    
    fileprivate func close(instanceNumber: Int){
        guard let wsInstance = self.instanceMap[instanceNumber] else { return }
        wsInstance.cancel()
        self.instanceMap.removeValue(forKey: instanceNumber)
        let call = """
            const wsInstance = window.wsInstancesMap.get(instanceNumber);
            wsInstance.readyState = 2;
            window.wsInstancesMap.delete(instanceNumber);
            wsInstance.readyState = 3;
            wsInstance.onclose({code: 1, reason: "", wasClean: true});
        """
        Task{
            try await self.webview.callAsyncJavaScript(call, arguments: ["instanceNumber": instanceNumber], contentWorld: .page)
        }
    }
    
    func readMessage(_ wsInstance: URLSessionWebSocketTask, instanceNumber: Int){
        wsInstance.receive { result in
                switch result {
                case .failure(let error):
                    print("Failed to receive message: \(error)")
                case .success(let message):
                    switch message {
                    case .string(let text):
                        print("Received text message: \(text)")
                    case .data(let data):
                        self.passMessage(instanceNumber: instanceNumber, data: data)
                    @unknown default:
                        fatalError()
                    }
                    
                    self.readMessage(wsInstance, instanceNumber: instanceNumber)
                }
            }
    }
    
}

class NativeWebSocketDelegate: NSObject, URLSessionTaskDelegate, URLSessionWebSocketDelegate {
    let parent: NativeWebSocketBridge
    let instanceNumber: Int
    
    init(_ parent: NativeWebSocketBridge, instanceNumber: Int) {
        self.parent = parent
        self.instanceNumber = instanceNumber
    }
    
    func urlSession(_ session: URLSession, webSocketTask: URLSessionWebSocketTask, didOpenWithProtocol protocol: String?) {
        self.parent.passOpen(instanceNumber: self.instanceNumber)
    }
    
    func urlSession(_ session: URLSession, task: URLSessionTask, didCompleteWithError error: Error?) {
        //close with error
        print("close with error: \(error)")
        self.parent.close(instanceNumber: self.instanceNumber)
    }
    
    func urlSession(_ session: URLSession, webSocketTask: URLSessionWebSocketTask, didCloseWith closeCode: URLSessionWebSocketTask.CloseCode, reason: Data?) {
        //close
        print("ws: close")
        self.parent.close(instanceNumber: self.instanceNumber)
    }
}


