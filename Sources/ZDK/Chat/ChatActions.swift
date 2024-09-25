//
//  ChatActions.swift
//  ZDK
//
//  Created by Sylwia Fluder on 14/02/2024.
//

import Foundation

@globalActor public actor ChatActionsActor {
    public static var shared = ChatActionsActor()
}

public protocol ChatActions {
    /// Joins selected chat.
    ///
    /// The function allows a user to enter an existing chat, where it automatically displays past messages, helping the user get up to speed with the conversation's history.
    ///
    /// - Parameters:
    ///     - chatId: The unique identifier for the chat that the user wishes to enter.
    ///
    /// - Throws: `WebSockerError.noConnection` if there is no connection, or `ChatError.alreadyInThisChat` if user is alredy in the chat, or `ChatError.failedToJoin` for any other reason.
    @ChatActionsActor func joinChat(chatId: String) async throws
    
    /// Leaves selected chat.
    ///
    /// This feature ends the user's participation in the current chat session and stops the flow of messages from that chat, effectively removing the user from the conversation.
    ///
    /// - Parameters:
    ///     - chatId: The unique identifier for the chat that the user wishes to leave.
    ///
    /// - Throws: `WebSockerError.noConnection` if there is no connection, or `ChatError.notInChat` if user is not in the chat, or `ChatError.failedToLeave` for any other reason.
    @ChatActionsActor func leaveChat(chatId: String) async throws
    
    /// Sends a new message on the given chat.
    ///
    /// This feature sends a new message from the user to the chat, allowing for real-time communication with other participants.
    ///
    /// - Parameters:
    ///     - chatId:  The unique identifier for the chat to which the message will be sent.
    ///     - content: The text of the message to be sent, with a maximum length of 256 characters.
    /// - Throws: `WebSockerError.noConnection` if there is no connection, or `ChatError.notInChat` if user is not in the chat, `ChatError.loading` if chat is still being loaded, `ChatError.doesNotExist` if chat does not exist, or `ChatError.failedToSend` for any other reason.
    @ChatActionsActor func sendMessage(chatId: String, content: String) async throws
    
    /// Updates selected chat message in the given chat.
    ///
    /// This feature allows a user to modify the content of an existing message in the chat, enabling corrections or updates to be made to the message after it has been sent.
    ///
    /// - Parameters:
    ///     - chatId: Unique identifier of the chat containing the message to be updated.
    ///     - messageId: Identifier of the specific message that is to be altered.
    ///     - content: The updated text or new content that will replace the original message.
    ///
    /// - Throws: `WebSockerError.noConnection` if there is no connection, or `ChatError.notInChat` if user is not in the chat, `ChatError.loading` if chat is still being loaded, `ChatError.doesNotExist` if chat does not exist, or `ChatError.failedToDelete` for any other reason.
    @ChatActionsActor func updateMessage(chatId: String, messageId: String, content: String) async throws
    
    /// Deletes selected chat message in the given chat.
    ///
    /// This feature removes a specific message from the chat history, making it no longer visible to participants in the conversation.
    ///
    /// - Parameters:
    ///     - chatId: The unique identifier for the chat session where the message is located.
    ///     - messageId: The specific identifier assigned to the message that needs to be deleted.
    ///
    /// - Throws: `WebSockerError.noConnection` if there is no connection, or `ChatError.notInChat` if user is not in the chat, `ChatError.loading` if chat is still being loaded, `ChatError.doesNotExist` if chat does not exist, or `ChatError.failedToUpdate` for any other reason.
    @ChatActionsActor func deleteMessage(chatId: String, messageId: String) async throws
    
    /// Attempts to resend selected chat message in the given chat.
    ///
    /// This feature is used to attempt to send a message again if the initial attempt to send it failed.
    ///
    /// - Parameters:
    ///     - chatId: The identifier of the chat where the message failed to send initially.
    ///     - messageId: The identifier of the message that is to be resent.
    ///
    /// - Throws: `WebSockerError.noConnection` if there is no connection, or `ChatError.notInChat` if user is not in the chat, `ChatError.loading` if chat is still being loaded, `ChatError.doesNotExist` if chat does not exist, or `ChatError.invalidParameter` if the message is still being sent, or `ChatError.failedToDelete` for any other reason.
    @ChatActionsActor func resendMessage(chatId: String, messageId: String) async throws
    
    /// Blocks selected user on the selected chat.
    ///
    /// This feature restricts a specific user from participating in the chat, preventing them from sending messages or viewing new activity.
    ///
    /// - Parameters:
    ///   - chatId: Identifier for the specific chat where the action will be applied.
    ///   - chatMemberId: Unique identifier of the chat member who will be subject to the block.
    ///   - duration: Time in minutes for which the block will be effective, with a value of 0 indicating a permanent block.
    ///   - reason: Explanation or justification for implementing the block on the chat member.
    ///
    /// - Throws: `WebSockerError.noConnection` if there is no connection, or `ChatError.failedToBlock` for any other reason.
    @ChatActionsActor func blockChatMember(chatId: String, chatMemberId: String, duration: Int, reason: String?) async throws
    
    /// Blocks selected user on the slected chat.
    ///
    /// This feature restricts a specific user from participating in the chat, preventing them from sending messages or viewing new activity.
    ///
    /// - Parameters:
    ///   - chatId: Identifier for the specific chat where the action will be applied.
    ///   - chatMemberId: Unique identifier of the chat member who will be subject to the block.
    ///   - duration: Time in minutes for which the block will be effective, with a value of 0 indicating a permanent block.
    ///
    /// - Throws: `WebSockerError.noConnection` if there is no connection, or `ChatError.failedToBlock` for any other reason.
    @ChatActionsActor func blockChatMember(chatId: String, chatMemberId: String, duration: Int) async throws
    
    /// Unblocks selected user on the given chat.
    ///
    /// This feature reverses a previously set block on a user in the chat, restoring their ability to send messages and view new chat activity.
    ///
    /// - Parameters:
    ///   - chatId: Identifier for the specific chat where the action will be applied.
    ///   - chatMemberId: Unique identifier of the chat member who will be subject to the unblock.
    ///
    /// - Throws: `WebSockerError.noConnection` if there is no connection, or `ChatError.failedToUnblock` for any other reason.
    @ChatActionsActor func unblockChatMember(chatId: String, chatMemberId: String) async throws
    
    /// Mutes selected user on the given chat.
    ///
    /// This feature temporarily disables a user's ability to send messages in the chat, while they can still view messages from other participants.
    ///
    /// - Parameters:
    ///   - chatId: Identifier for the specific chat where the action will be applied.
    ///   - chatMemberId: Unique identifier of the chat member who will be subject to the mute.
    ///   - duration: Time in minutes for which the mute will be effective, with a value of 0 indicating a permanent mute.
    ///   - reason: Explanation or justification for implementing the mute on the chat member.
    ///
    /// - Throws: `WebSockerError.noConnection` if there is no connection, or `ChatError.failedToMute` for any other reason.
    @ChatActionsActor func muteChatMember(chatId: String, chatMemberId: String, duration: Int, reason: String?) async throws
    
    /// Mutes selected user on the given chat.
    ///
    /// This feature temporarily disables a user's ability to send messages in the chat, while they can still view messages from other participants.
    ///
    /// - Parameters:
    ///   - chatId: Identifier for the specific chat where the action will be applied.
    ///   - chatMemberId: Unique identifier of the chat member who will be subject to the mute.
    ///   - duration: Time in minutes for which the mute will be effective, with a value of 0 indicating a permanent mute.
    ///
    /// - Throws: `WebSockerError.noConnection` if there is no connection, or `ChatError.failedToMute` for any other reason.
    @ChatActionsActor func muteChatMember(chatId: String, chatMemberId: String, duration: Int) async throws
    
    /// Unmutes selected user on the given chat.
    ///
    /// This feature restores a previously muted user's ability to send messages in the chat.
    ///
    /// - Parameters:
    ///   - chatId: Identifier for the specific chat where the action will be applied.
    ///   - chatMemberId: Unique identifier of the chat member who will be subject to the unmute.
    ///
    /// - Throws: `WebSockerError.noConnection` if there is no connection, or `ChatError.failedToUnmute` for any other reason.
    @ChatActionsActor func unmuteChatMember(chatId: String, chatMemberId: String) async throws
    
    /// Kicks selected user from the given chat.
    ///
    /// This feature removes a user from the chat, blocking them from sending or seeing messages.
    /// However, the user has the option to re-enter the chat anytime afterward.
    ///
    /// - Parameters:
    ///   - chatId: Identifier for the specific chat where the action will be applied.
    ///   - chatMemberId: Unique identifier of the chat member who will be subject to the kick.
    ///   - reason: Explanation or justification for implementing the kick on the chat member.
    ///
    /// - Throws: `WebSockerError.noConnection` if there is no connection, or `ChatError.failedToKick` for any other reason.
    @ChatActionsActor func kickChatMember(chatId: String, chatMemberId: String, reason: String?) async throws
    
    /// Kicks selected user from the given chat.
    ///
    /// This feature removes a user from the chat, blocking them from sending or seeing messages.
    /// However, the user has the option to re-enter the chat anytime afterward.
    ///
    /// - Parameters:
    ///   - chatId: Identifier for the specific chat where the action will be applied.
    ///   - chatMemberId: Unique identifier of the chat member who will be subject to the kick.
    ///   - reason: Explanation or justification for implementing the kick on the chat member.
    ///
    /// - Throws: `WebSockerError.noConnection` if there is no connection, or `ChatError.failedToKick` for any other reason.
    @ChatActionsActor func kickChatMember(chatId: String, chatMemberId: String) async throws
}

public class _ChatActions: ChatActions {
    let parent: _ChatModule
    
    init(parent: _ChatModule) {
        self.parent = parent
    }
    
    public func joinChat(chatId: String) async throws {
        self.parent.amIDead()
        
        if self.parent.data.wsData.status != .connected {
            throw WebSockerError.noConnection
        }
        
        if self.parent.data.chats.contains(where: {$0.id == chatId}) {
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
    
    public func leaveChat(chatId: String) async throws {
        self.parent.amIDead()
        
        if self.parent.data.wsData.status != .connected {
            throw WebSockerError.noConnection
        }
                
        if !self.parent.data.chatsIds.contains(chatId) {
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
    
    public func sendMessage(chatId: String, content: String) async throws {
        self.parent.amIDead()
        
        if self.parent.data.wsData.status != .connected {
            throw WebSockerError.noConnection
        }
        
        let chat = self.parent.data.chats.first { $0.id == chatId }
        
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
    
    public func updateMessage(chatId: String, messageId: String, content: String) async throws {
        self.parent.amIDead()
        
        if self.parent.data.wsData.status != .connected {
            throw WebSockerError.noConnection
        }
                
        let chat = self.parent.data.chats.first { $0.id == chatId }
        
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
    
    public func deleteMessage(chatId: String, messageId: String) async throws {
        self.parent.amIDead()
        
        if self.parent.data.wsData.status != .connected {
            throw WebSockerError.noConnection
        }
                
        let chat = self.parent.data.chats.first { $0.id == chatId }
        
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
    
    public func resendMessage(chatId: String, messageId: String) async throws {
        self.parent.amIDead()
        
        if self.parent.data.wsData.status != .connected {
            throw WebSockerError.noConnection
        }
                
        let chat = self.parent.data.chats.first { $0.id == chatId }
        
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
    
    public func blockChatMember(chatId: String, chatMemberId: String, duration: Int, reason: String?) async throws {
        self.parent.amIDead()
        
        if self.parent.data.wsData.status != .connected {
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
    
    public func blockChatMember(chatId: String, chatMemberId: String, duration: Int) async throws {
        return try await self.blockChatMember(chatId: chatId, chatMemberId: chatMemberId, duration: duration, reason: nil)
    }

    public func unblockChatMember(chatId: String, chatMemberId: String) async throws {
        self.parent.amIDead()
        
        if self.parent.data.wsData.status != .connected {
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
    
    public func muteChatMember(chatId: String, chatMemberId: String, duration: Int, reason: String?) async throws {
        self.parent.amIDead()
        
        if self.parent.data.wsData.status != .connected {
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
    
    public func muteChatMember(chatId: String, chatMemberId: String, duration: Int) async throws {
        return try await self.muteChatMember(chatId: chatId, chatMemberId: chatMemberId, duration: duration, reason: nil)
    }
    
    public func unmuteChatMember(chatId: String, chatMemberId: String) async throws {
        self.parent.amIDead()
        
        if self.parent.data.wsData.status != .connected {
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

    public func kickChatMember(chatId: String, chatMemberId: String, reason: String?) async throws {
        self.parent.amIDead()
        
        if self.parent.data.wsData.status != .connected {
            throw WebSockerError.noConnection
        }
     
        let call = """
            try {
                const result = await window.chatModuleInstance.actions.kickChatMember(chatId, chatMemberId, reason);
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
    
    public func kickChatMember(chatId: String, chatMemberId: String) async throws {
        return try await self.kickChatMember(chatId: chatId, chatMemberId: chatMemberId, reason: nil)
    }
    
}

