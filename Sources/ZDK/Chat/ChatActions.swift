//
//  ChatActions.swift
//  webrtcexp
//
//  Created by Sylwia Fluder on 14/02/2024.
//

import Foundation

public protocol ChatActions {
    func joinChat(chatId: String) async throws
    func joinChat(chatId: String, onCompletion: @escaping (Result<Void, Error>) -> Void)
    func leaveChat(chatId: String) async throws
    func leaveChat(chatId: String, onCompletion: @escaping (Result<Void, Error>) -> Void)
    func sendMessage(chatId: String, content: String) async throws
    func sendMessage(chatId: String, content: String, onCompletion: @escaping (Result<Void, Error>) -> Void)
    func updateMessage(chatId: String, messageId: String, content: String) async throws
    func updateMessage(chatId: String, messageId: String, content: String, onCompletion: @escaping (Result<Void, Error>) -> Void)
    func deleteMessage(chatId: String, messageId: String) async throws
    func deleteMessage(chatId: String, messageId: String, onCompletion: @escaping (Result<Void, Error>) -> Void)
    func resendMessage(chatId: String, messageId: String) async throws
    func resendMessage(chatId: String, messageId: String, onCompletion: @escaping (Result<Void, Error>) -> Void)
    func blockChatMember(chatId: String, chatMemberId: String, duration: Int, reason: String?) async throws
    func blockChatMember(chatId: String, chatMemberId: String, duration: Int, reason: String?, onCompletion: @escaping (Result<Void, Error>) -> Void)
    func blockChatMember(chatId: String, chatMemberId: String, duration: Int) async throws
    func blockChatMember(chatId: String, chatMemberId: String, duration: Int, onCompletion: @escaping (Result<Void, Error>) -> Void)
    func unblockChatMember(chatId: String, chatMemberId: String) async throws
    func unblockChatMember(chatId: String, chatMemberId: String, onCompletion: @escaping (Result<Void, Error>) -> Void)
    func muteChatMember(chatId: String, chatMemberId: String, duration: Int, reason: String?) async throws
    func muteChatMember(chatId: String, chatMemberId: String, duration: Int, reason: String?, onCompletion: @escaping (Result<Void, Error>) -> Void)
    func muteChatMember(chatId: String, chatMemberId: String, duration: Int) async throws
    func muteChatMember(chatId: String, chatMemberId: String, duration: Int, onCompletion: @escaping (Result<Void, Error>) -> Void)
    func unmuteChatMember(chatId: String, chatMemberId: String) async throws
    func unmuteChatMember(chatId: String, chatMemberId: String, onCompletion: @escaping (Result<Void, Error>) -> Void)
    func kickChatMember(chatId: String, chatMemberId: String, reason: String?) async throws
    func kickChatMember(chatId: String, chatMemberId: String, reason: String?, onCompletion: @escaping (Result<Void, Error>) -> Void)
    func kickChatMember(chatId: String, chatMemberId: String) async throws
    func kickChatMember(chatId: String, chatMemberId: String, onCompletion: @escaping (Result<Void, Error>) -> Void)
}

public class _ChatActions: ChatActions {
    let parent: _ChatModule
    
    init(parent: _ChatModule) {
        self.parent = parent
    }
    
    public func joinChat(chatId: String) async throws {
        if self.parent.data.wsData.status.value != .connected {
            throw WebSockerError.noConnection
        }
        
        if self.parent.data.chats.value.contains(where: {$0.id == chatId}) {
            throw ChatError.alreadyInThisChat
        }
        
        let call = """
            try {
                const result = await window.chatModuleInstance.actions.joinChat(chatId);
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
    
    public func joinChat(chatId: String, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.joinChat(chatId: chatId)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
            
        }
    }
    
    public func leaveChat(chatId: String) async throws {
        if self.parent.data.wsData.status.value != .connected {
            throw WebSockerError.noConnection
        }
                
        if !self.parent.data.chatsIds.value.contains(chatId) {
            throw ChatError.notInChat
        }
        
        let call = """
            try {
                const result = await window.chatModuleInstance.actions.leaveChat(chatId);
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
    
    public func leaveChat(chatId: String, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.leaveChat(chatId: chatId)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
    
    public func sendMessage(chatId: String, content: String) async throws {
        if self.parent.data.wsData.status.value != .connected {
            throw WebSockerError.noConnection
        }
        
        let chat = self.parent.data.chats.value.first { $0.id == chatId }
        
        if (chat == nil) {
            throw ChatError.notInChat
        }
        
        if(chat?.status == .loading) {
            throw ChatError.loading(reason: "The chat has not loaded yet")
        }
        
        let call = """
            try {
                const result = await window.chatModuleInstance.actions.sendMessage(chatId, content);
                console.log("send message ok");
                return {"result": "ok", "error": null};
            } catch(err){
                console.log("send message fail: " + err);
                return {"result": null, "error": err.toString()};
            }
        """
        let result = try await self.parent.webviewBridge.webview.callAsyncJavaScript(call, arguments: ["chatId": chatId, "content": content], contentWorld: .page)
        let jsResult = JSResult<String>(r: result)
        print(jsResult)
        if jsResult.error != nil {
            throw ChatError.failedToSend(reason: jsResult.error!)
        }
    }
    
    public func sendMessage(chatId: String, content: String, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.sendMessage(chatId: chatId, content: content)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
    
    public func updateMessage(chatId: String, messageId: String, content: String) async throws {
        if self.parent.data.wsData.status.value != .connected {
            throw WebSockerError.noConnection
        }
                
        let chat = self.parent.data.chats.value.first { $0.id == chatId }
        
        if (chat == nil) {
            throw ChatError.notInChat
        }
        
        if(chat?.status == .loading) {
            throw ChatError.loading(reason: "The chat has not loaded yet")
        }
        
        let msgToUpdate = chat!.messages.first { $0.id == messageId }
        if msgToUpdate == nil {
            throw ChatError.doesNotExist(reason: "Message you are trying to update does not exist")
        }
        
        let msgSendingStatus = msgToUpdate?.sendingStatus
        if msgSendingStatus != .ready {
            throw ChatError.loading(reason: "The message was not sent correctly. Unable to update")
        }
        
        let call = """
            try {
                const result = await window.chatModuleInstance.actions.updateMessage(chatId, messageId, content);
                console.log("update message ok");
                return {"result": "ok", "error": null};
            } catch(err){
                console.log("update message fail: " + err);
                return {"result": null, "error": err.toString()};
            }
        """
        let result = try await self.parent.webviewBridge.webview.callAsyncJavaScript(call, arguments: ["chatId": chatId, "messageId": messageId, "content": content], contentWorld: .page)
        let jsResult = JSResult<String>(r: result)
        print(jsResult)
        if jsResult.error != nil {
            throw ChatError.failedToUpdate(reason: jsResult.error!)
        }
        
    }
    
    public func updateMessage(chatId: String, messageId: String, content: String, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.updateMessage(chatId: chatId, messageId: messageId, content: content)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
    
    public func deleteMessage(chatId: String, messageId: String) async throws {
        if self.parent.data.wsData.status.value != .connected {
            throw WebSockerError.noConnection
        }
                
        let chat = self.parent.data.chats.value.first { $0.id == chatId }
        
        if (chat == nil) {
            throw ChatError.notInChat
        }
        
        if(chat?.status == .loading) {
            throw ChatError.loading(reason: "The chat has not loaded yet")
        }
        
        let msgToDelete = chat!.messages.first { $0.id == messageId }
        if msgToDelete == nil {
            throw ChatError.doesNotExist(reason: "Message you are trying to delete does not exist")
        }
        
        let msgSendingStatus = msgToDelete?.sendingStatus
        if msgSendingStatus != .ready {
            throw ChatError.loading(reason: "The message was not sent correctly. Unable to delete")
        }
        
        let call = """
            try {
                const result = await window.chatModuleInstance.actions.deleteMessage(chatId, messageId);
                console.log("delete message ok");
                return {"result": "ok", "error": null};
            } catch(err){
                console.log("delete message fail: " + err);
                return {"result": null, "error": err.toString()};
            }
        """
        let result = try await self.parent.webviewBridge.webview.callAsyncJavaScript(call, arguments: ["chatId": chatId, "messageId": messageId], contentWorld: .page)
        let jsResult = JSResult<String>(r: result)
        print(jsResult)
        if jsResult.error != nil {
            throw ChatError.failedToDelete(reason: jsResult.error!)
        }
    }
    
    public func deleteMessage(chatId: String, messageId: String, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.deleteMessage(chatId: chatId, messageId: messageId)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
    
    public func resendMessage(chatId: String, messageId: String) async throws {
        if self.parent.data.wsData.status.value != .connected {
            throw WebSockerError.noConnection
        }
                
        let chat = self.parent.data.chats.value.first { $0.id == chatId }
        
        if (chat == nil) {
            throw ChatError.notInChat
        }
        
        if(chat?.status == .loading) {
            throw ChatError.loading(reason: "The chat has not loaded yet")
        }
        
        let msgToResend = chat!.messages.first { $0.id == messageId }
        if msgToResend == nil {
            throw ChatError.doesNotExist(reason: "Message you are trying to resend does not exist")
        }
        
        let msgSendingStatus = msgToResend?.sendingStatus
        if msgSendingStatus != .interrupted {
            throw ChatError.invalidParameter(reason: "Message you are trying to resend is not in interrupted state")
        }
        
        let call = """
            try {
                const result = await window.chatModuleInstance.actions.resendMessage(chatId, messageId);
                console.log("resend message ok");
                return {"result": "ok", "error": null};
            } catch(err){
                console.log("resend message fail: " + err);
                return {"result": null, "error": err.toString()};
            }
        """
        let result = try await self.parent.webviewBridge.webview.callAsyncJavaScript(call, arguments: ["chatId": chatId, "messageId": messageId], contentWorld: .page)
        let jsResult = JSResult<String>(r: result)
        print(jsResult)
        if jsResult.error != nil {
            throw ChatError.failedToDelete(reason: jsResult.error!)
        }
    }
    
    public func resendMessage(chatId: String, messageId: String, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.resendMessage(chatId: chatId, messageId: messageId)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
    
    public func blockChatMember(chatId: String, chatMemberId: String, duration: Int, reason: String?) async throws {
        if self.parent.data.wsData.status.value != .connected {
            throw WebSockerError.noConnection
        }
     
        let call = """
            try {
                const result = await window.chatModuleInstance.actions.blockChatMember(chatId, chatMemberId, duration, reason);
                console.log("block chat member ok");
                return {"result": "ok", "error": null};
            } catch(err){
                console.log("unblock message fail: " + err);
                return {"result": null, "error": err.toString()};
            }
        """
        let result = try await self.parent.webviewBridge.webview.callAsyncJavaScript(call, arguments: ["chatId": chatId, "chatMemberId": chatMemberId, "duration": duration, "reason": reason ?? ""], contentWorld: .page)
        let jsResult = JSResult<String>(r: result)
        print(jsResult)
        if jsResult.error != nil {
            throw ChatError.failedToBlock(reason: jsResult.error!)
        }
    }
    
    public func blockChatMember(chatId: String, chatMemberId: String, duration: Int, reason: String?, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.blockChatMember(chatId: chatId, chatMemberId: chatMemberId, duration: duration, reason: reason)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
    
    public func blockChatMember(chatId: String, chatMemberId: String, duration: Int) async throws {
        return try await self.blockChatMember(chatId: chatId, chatMemberId: chatMemberId, duration: duration, reason: nil)
    }
    
    public func blockChatMember(chatId: String, chatMemberId: String, duration: Int, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.blockChatMember(chatId: chatId, chatMemberId: chatMemberId, duration: duration)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }

    public func unblockChatMember(chatId: String, chatMemberId: String) async throws {
        if self.parent.data.wsData.status.value != .connected {
            throw WebSockerError.noConnection
        }
     
        let call = """
            try {
                const result = await window.chatModuleInstance.actions.unblockChatMember(chatId, chatMemberId);
                console.log("unblock chat member ok");
                return {"result": "ok", "error": null};
            } catch(err){
                console.log("unblock chat member fail: " + err);
                return {"result": null, "error": err.toString()};
            }
        """
        let result = try await self.parent.webviewBridge.webview.callAsyncJavaScript(call, arguments: ["chatId": chatId, "chatMemberId": chatMemberId], contentWorld: .page)
        let jsResult = JSResult<String>(r: result)
        print(jsResult)
        if jsResult.error != nil {
            throw ChatError.failedToUnblock(reason: jsResult.error!)
        }
    }
    
    public func unblockChatMember(chatId: String, chatMemberId: String, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.unblockChatMember(chatId: chatId, chatMemberId: chatMemberId)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
    
    public func muteChatMember(chatId: String, chatMemberId: String, duration: Int, reason: String?) async throws {
        if self.parent.data.wsData.status.value != .connected {
            throw WebSockerError.noConnection
        }
     
        let call = """
            try {
                const result = await window.chatModuleInstance.actions.muteChatMember(chatId, chatMemberId, duration, reason);
                console.log("mute chat member ok");
                return {"result": "ok", "error": null};
            } catch(err){
                console.log("mute message fail: " + err);
                return {"result": null, "error": err.toString()};
            }
        """
        let result = try await self.parent.webviewBridge.webview.callAsyncJavaScript(call, arguments: ["chatId": chatId, "chatMemberId": chatMemberId, "duration": duration, "reason": reason ?? ""], contentWorld: .page)
        let jsResult = JSResult<String>(r: result)
        print(jsResult)
        if jsResult.error != nil {
            throw ChatError.failedToMute(reason: jsResult.error!)
        }
    }
    
    public func muteChatMember(chatId: String, chatMemberId: String, duration: Int, reason: String?, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.muteChatMember(chatId: chatId, chatMemberId: chatMemberId, duration: duration, reason: reason)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
    
    public func muteChatMember(chatId: String, chatMemberId: String, duration: Int) async throws {
        return try await self.muteChatMember(chatId: chatId, chatMemberId: chatMemberId, duration: duration, reason: nil)
    }
    
    public func muteChatMember(chatId: String, chatMemberId: String, duration: Int, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.muteChatMember(chatId: chatId, chatMemberId: chatMemberId, duration: duration)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
    
    public func unmuteChatMember(chatId: String, chatMemberId: String) async throws {
        if self.parent.data.wsData.status.value != .connected {
            throw WebSockerError.noConnection
        }
     
        let call = """
            try {
                const result = await window.chatModuleInstance.actions.unmuteChatMember(chatId, chatMemberId);
                console.log("unmute chat member ok");
                return {"result": "ok", "error": null};
            } catch(err){
                console.log("unmute chat member fail: " + err);
                return {"result": null, "error": err.toString()};
            }
        """
        let result = try await self.parent.webviewBridge.webview.callAsyncJavaScript(call, arguments: ["chatId": chatId, "chatMemberId": chatMemberId], contentWorld: .page)
        let jsResult = JSResult<String>(r: result)
        print(jsResult)
        if jsResult.error != nil {
            throw ChatError.failedToUnmute(reason: jsResult.error!)
        }
    }
    
    public func unmuteChatMember(chatId: String, chatMemberId: String, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.unmuteChatMember(chatId: chatId, chatMemberId: chatMemberId)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }

    public func kickChatMember(chatId: String, chatMemberId: String, reason: String?) async throws {
        if self.parent.data.wsData.status.value != .connected {
            throw WebSockerError.noConnection
        }
     
        let call = """
            try {
                const result = await window.chatModuleInstanceactions.kickChatMember(chatId, chatMemberId, reason);
                console.log("kick chat member ok");
                return {"result": "ok", "error": null};
            } catch(err){
                console.log("kick message fail: " + err);
                return {"result": null, "error": err.toString()};
            }
        """
        let result = try await self.parent.webviewBridge.webview.callAsyncJavaScript(call, arguments: ["chatId": chatId, "chatMemberId": chatMemberId, "reason": reason ?? ""], contentWorld: .page)
        let jsResult = JSResult<String>(r: result)
        print(jsResult)
        if jsResult.error != nil {
            throw ChatError.failedToKick(reason: jsResult.error!)
        }
    }
    
    public func kickChatMember(chatId: String, chatMemberId: String, reason: String?, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.kickChatMember(chatId: chatId, chatMemberId: chatMemberId, reason: reason)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
    
    public func kickChatMember(chatId: String, chatMemberId: String) async throws {
        return try await self.kickChatMember(chatId: chatId, chatMemberId: chatMemberId, reason: nil)
    }
    
    public func kickChatMember(chatId: String, chatMemberId: String, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.kickChatMember(chatId: chatId, chatMemberId: chatMemberId)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
}
