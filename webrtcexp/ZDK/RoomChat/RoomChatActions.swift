//
//  RoomChatActions.swift
//  webrtcexp
//
//  Created by Sylwia Fluder on 08/03/2024.
//

import Foundation

public protocol RoomChatActions {
    func sendMessage(content: String) async throws
    func updateMessage(messageId: String, content: String) async throws
    func deleteMessage(messageId: String) async throws
    func resendMessage(messageId: String) async throws
    func blockChatMember(chatMemberId: String, duration: Int, reason: String?) async throws
    func unblockChatMember(chatMemberId: String) async throws
    func muteChatMember(chatMemberId: String, duration: Int, reason: String?) async throws
    func unmuteChatMember(chatMemberId: String) async throws
    func kickChatMember(chatMemberId: String, reason: String?) async throws
}

public class _RoomChatActions: RoomChatActions {
    let parent: _RoomChat
    
    init(parent: _RoomChat) {
        self.parent = parent
    }
    
    public func sendMessage(content: String) async throws {
        let chatId = self.parent.data.chatId.value;
        
        if (chatId == nil) {
            throw ChatError.notInChat;
        }
        
        return try await self.parent.chat.actions.sendMessage(chatId: chatId!, content: content)
    }
    
    public func updateMessage(messageId: String, content: String) async throws {
        let chatId = self.parent.data.chatId.value;
        
        if (chatId == nil) {
            throw ChatError.notInChat;
        }
        
        return try await self.parent.chat.actions.updateMessage(chatId: chatId!, messageId: messageId, content: content)
    }
    
    public func deleteMessage(messageId: String) async throws {
        let chatId = self.parent.data.chatId.value;
        
        if (chatId == nil) {
            throw ChatError.notInChat;
        }
        
        return try await self.parent.chat.actions.deleteMessage(chatId: chatId!, messageId: messageId)

    }
    
    public func resendMessage(messageId: String) async throws {
        let chatId = self.parent.data.chatId.value;
        
        if (chatId == nil) {
            throw ChatError.notInChat;
        }
        
        return try await self.parent.chat.actions.resendMessage(chatId: chatId!, messageId: messageId)
    }
    
    public func blockChatMember(chatMemberId: String, duration: Int, reason: String?) async throws {
        let chatId = self.parent.data.chatId.value;
        
        if (chatId == nil) {
            throw ChatError.notInChat;
        }
        
        return try await self.parent.chat.actions.blockChatMember(chatId: chatId!, chatMemberId: chatMemberId, duration: duration, reason: reason)
    }

    public func unblockChatMember(chatMemberId: String) async throws {
        let chatId = self.parent.data.chatId.value;
        
        if (chatId == nil) {
            throw ChatError.notInChat;
        }
        
        return try await self.parent.chat.actions.unblockChatMember(chatId: chatId!, chatMemberId: chatMemberId)
    }
    
    public func muteChatMember(chatMemberId: String, duration: Int, reason: String?) async throws {
        let chatId = self.parent.data.chatId.value;
        
        if (chatId == nil) {
            throw ChatError.notInChat;
        }
        
        return try await self.parent.chat.actions.muteChatMember(chatId: chatId!, chatMemberId: chatMemberId, duration: duration, reason: reason)
    }
    
    public func unmuteChatMember(chatMemberId: String) async throws {
        let chatId = self.parent.data.chatId.value;
        
        if (chatId == nil) {
            throw ChatError.notInChat;
        }
        
        return try await self.parent.chat.actions.unmuteChatMember(chatId: chatId!, chatMemberId: chatMemberId)
    }

    public func kickChatMember(chatMemberId: String, reason: String?) async throws {
        let chatId = self.parent.data.chatId.value;
        
        if (chatId == nil) {
            throw ChatError.notInChat;
        }
        
        return try await self.parent.chat.actions.kickChatMember(chatId: chatId!, chatMemberId: chatMemberId, reason: reason)
    }
}
