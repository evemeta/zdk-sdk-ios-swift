//
//  ChatActions.swift
//  webrtcexp
//
//  Created by Sylwia Fluder on 14/02/2024.
//

import Foundation

public protocol ChatActions {
    func joinChat(chatId: String) async throws
    func leaveChat(chatId: String) async throws
}

public class _ChatActions: ChatActions {
    let parent: _Chat
    
    init(parent: _Chat) {
        self.parent = parent
    }
    
    public func joinChat(chatId: String) async throws {
        if self.parent.data.wsData.status.value != .connected {
            throw WebSockerError.noConnection
        }
        
        // temporary solution, to fix later
        if self.parent.data.chatsIds.value.contains(chatId) {
            throw ChatError.alreadyInThisChat
        }
        
        let call = """
            try {
                const result = await zdkLatestModules.Chats.actions.joinChat(chatId);
                console.log("chat join ok");
                return {"result": "ok", "error": null};
            }catch(err){
                console.log("room join fail: " + err);
                return {"result": null, "error": err.toString()};
            }
        """
        let result = try await self.parent.webviewBridge.webview.callAsyncJavaScript(call, arguments: ["chatId": chatId], contentWorld: .page)
        let jsResult = JSResult<String>(r: result)
        print(jsResult)
        if jsResult.error != nil {
            throw ChatError.failedToJoin(reason: jsResult.error!)
        }
        
    }
    
    public func leaveChat(chatId: String) async throws {
        if self.parent.data.wsData.status.value != .connected {
            throw WebSockerError.noConnection
        }
        
        print(self.parent.data.chatsIds.value)
        
//        if !self.parent.data.chatsIds.value.contains(chatId) {
//            throw ChatError.notInChat
//        }
        
        let call = """
            try {
                const result = await zdkLatestModules.Chats.actions.leaveChat(chatId);
                console.log("chat leave ok");
                return {"result": "ok", "error": null};
            }catch(err){
                console.log("room join fail: " + err);
                return {"result": null, "error": err.toString()};
            }
        """
        let result = try await self.parent.webviewBridge.webview.callAsyncJavaScript(call, arguments: ["chatId": chatId], contentWorld: .page)
        let jsResult = JSResult<String>(r: result)
        print(jsResult)
        if jsResult.error != nil {
            throw ChatError.failedToLeave(reason: jsResult.error!)
        }
        
    }
}
