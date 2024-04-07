//
//  RoomChatActions.swift
//  ZDK
//
//  Created by Sylwia Fluder on 08/03/2024.
//

import Foundation

@globalActor public actor RoomChatActionsActor {
    public static var shared = RoomChatActionsActor()
}

public protocol RoomChatActions {
    /// Sends a new message on the room chat.
    ///
    /// This sends a new message from the user to the room chat, allowing for real-time communication with other participants.
    ///
    /// - Parameters:
    ///     - content: The text of the message to be sent, with a maximum length of 256 characters.
    /// - Throws: `WebSockerError.noConnection` if there is no connection, or `ChatError.notInChat` if user is not in the chat, `ChatError.loading` if chat is still being loaded, `ChatError.doesNotExist` if chat does not exist, or `ChatError.failedToSend` for any other reason.
    @RoomChatActionsActor func sendMessage(content: String) async throws
    
    /// Updates selected chat message in the room chat.
    ///
    /// This feature allows a user to modify the content of an existing message in the room chat, enabling corrections or updates to be made to the message after it has been sent.
    ///
    /// - Parameters:
    ///     - messageId: Identifier of the specific message that is to be altered.
    ///     - content: The updated text or new content that will replace the original message.
    ///
    /// - Throws: `WebSockerError.noConnection` if there is no connection, or `ChatError.notInChat` if user is not in the chat, `ChatError.loading` if chat is still being loaded, `ChatError.doesNotExist` if chat does not exist, or `ChatError.failedToDelete` for any other reason.
    @RoomChatActionsActor func updateMessage(messageId: String, content: String) async throws
    
    /// Deletes selected chat message in the room chat.
    ///
    /// This feature removes a specific message from the room chat history, making it no longer visible to participants in the conversation.
    ///
    /// - Parameters:
    ///     - messageId: The specific identifier assigned to the message that needs to be deleted.
    ///
    /// - Throws: `WebSockerError.noConnection` if there is no connection, or `ChatError.notInChat` if user is not in the chat, `ChatError.loading` if chat is still being loaded, `ChatError.doesNotExist` if chat does not exist, or `ChatError.failedToUpdate` for any other reason.
    @RoomChatActionsActor func deleteMessage(messageId: String) async throws
    
    /// Attempts to resend selected chat message in the room chat.
    ///
    /// This feature is used to attempt to send a message again if the initial attempt to send it failed.
    ///
    /// - Parameters:
    ///     - messageId: The identifier of the message that is to be resent.
    ///
    /// - Throws: `WebSockerError.noConnection` if there is no connection, or `ChatError.notInChat` if user is not in the chat, `ChatError.loading` if chat is still being loaded, `ChatError.doesNotExist` if chat does not exist, or `ChatError.invalidParameter` if the message is still being sent, or `ChatError.failedToDelete` for any other reason.
    @RoomChatActionsActor func resendMessage(messageId: String) async throws
    
    /// Blocks selected user on the room chat.
    ///
    /// This feature restricts a specific user from participating in the room chat, preventing them from sending messages or viewing new activity.
    ///
    /// - Parameters:
    ///   - chatMemberId: Unique identifier of the chat member who will be subject to the block.
    ///   - duration: Time in minutes for which the block will be effective, with a value of 0 indicating a permanent block.
    ///   - reason: Explanation or justification for implementing the block on the chat member.
    ///
    /// - Throws: `WebSockerError.noConnection` if there is no connection, or `ChatError.failedToBlock` for any other reason.
    @RoomChatActionsActor func blockChatMember(chatMemberId: String, duration: Int, reason: String?) async throws
    
    /// Blocks selected user on the room chat.
    ///
    /// This feature restricts a specific user from participating in the room chat, preventing them from sending messages or viewing new activity.
    ///
    /// - Parameters:
    ///   - chatMemberId: Unique identifier of the chat member who will be subject to the block.
    ///   - duration: Time in minutes for which the block will be effective, with a value of 0 indicating a permanent block.
    ///
    /// - Throws: `WebSockerError.noConnection` if there is no connection, or `ChatError.failedToBlock` for any other reason.
    @RoomChatActionsActor func blockChatMember(chatMemberId: String, duration: Int) async throws
    
    /// Unblocks selected user on the room chat.
    ///
    /// This feature reverses a previously set block on a user in the room chat, restoring their ability to send messages and view new chat activity.
    ///
    /// - Parameters:
    ///   - chatMemberId: Unique identifier of the chat member who will be subject to the unblock.
    ///
    /// - Throws: `WebSockerError.noConnection` if there is no connection, or `ChatError.failedToUnblock` for any other reason.
    @RoomChatActionsActor func unblockChatMember(chatMemberId: String) async throws
    
    /// Mutes selected user on the room chat.
    ///
    /// This feature temporarily disables a user's ability to send messages in the room chat, while they can still view messages from other participants.
    ///
    /// - Parameters:
    ///   - chatMemberId: Unique identifier of the chat member who will be subject to the mute.
    ///   - duration: Time in minutes for which the mute will be effective, with a value of 0 indicating a permanent mute.
    ///   - reason: Explanation or justification for implementing the mute on the chat member.
    ///
    /// - Throws: `WebSockerError.noConnection` if there is no connection, or `ChatError.failedToMute` for any other reason.
    @RoomChatActionsActor func muteChatMember(chatMemberId: String, duration: Int, reason: String?) async throws
    
    /// Mutes selected user on the room chat.
    ///
    /// This feature temporarily disables a user's ability to send messages in the room chat, while they can still view messages from other participants.
    ///
    /// - Parameters:
    ///   - chatMemberId: Unique identifier of the chat member who will be subject to the mute.
    ///   - duration: Time in minutes for which the mute will be effective, with a value of 0 indicating a permanent mute.
    ///
    /// - Throws: `WebSockerError.noConnection` if there is no connection, or `ChatError.failedToMute` for any other reason.
    @RoomChatActionsActor func muteChatMember(chatMemberId: String, duration: Int) async throws
    
    /// Unmutes selected user on the room chat.
    ///
    /// This feature restores a previously muted user's ability to send messages in the room chat.
    ///
    /// - Parameters:
    ///   - chatMemberId: Unique identifier of the chat member who will be subject to the unmute.
    ///
    /// - Throws: `WebSockerError.noConnection` if there is no connection, or `ChatError.failedToUnmute` for any other reason.
    @RoomChatActionsActor func unmuteChatMember(chatMemberId: String) async throws
    
    /// Kicks selected user from the room chat.
    ///
    /// This feature removes a user from the room chat, blocking them from sending or seeing messages.
    /// However, the user has the option to re-enter the chat anytime afterward.
    ///
    /// - Parameters:
    ///   - chatMemberId: Unique identifier of the chat member who will be subject to the kick.
    ///   - reason: Explanation or justification for implementing the kick on the chat member.
    ///
    /// - Throws: `WebSockerError.noConnection` if there is no connection, or `ChatError.failedToKick` for any other reason.
    @RoomChatActionsActor func kickChatMember(chatMemberId: String, reason: String?) async throws
    
    /// Kicks selected user from the room chat.
    ///
    /// This feature removes a user from the room chat, blocking them from sending or seeing messages.
    /// However, the user has the option to re-enter the chat anytime afterward.
    ///
    /// - Parameters:
    ///   - chatMemberId: Unique identifier of the chat member who will be subject to the kick.
    ///
    /// - Throws: `WebSockerError.noConnection` if there is no connection, or `ChatError.failedToKick` for any other reason.
    @RoomChatActionsActor func kickChatMember(chatMemberId: String) async throws
}

public class _RoomChatActions: RoomChatActions {
    let parent: _RoomChatModule
    
    init(parent: _RoomChatModule) {
        self.parent = parent
    }
    
    public func sendMessage(content: String) async throws {
        self.parent.amIDead()
        
        let chatId = self.parent.data.roomData.chatId
        
        if (chatId == nil) {
            throw ChatError.notInChat;
        }
        
        return try await self.parent.chat.actions.sendMessage(chatId: chatId!, content: content)
    }
    
    public func updateMessage(messageId: String, content: String) async throws {
        self.parent.amIDead()
        
        let chatId = self.parent.data.roomData.chatId
        
        if (chatId == nil) {
            throw ChatError.notInChat;
        }
        
        return try await self.parent.chat.actions.updateMessage(chatId: chatId!, messageId: messageId, content: content)
    }
    
    public func deleteMessage(messageId: String) async throws {
        self.parent.amIDead()
        
        let chatId = self.parent.data.roomData.chatId
        
        if (chatId == nil) {
            throw ChatError.notInChat;
        }
        
        return try await self.parent.chat.actions.deleteMessage(chatId: chatId!, messageId: messageId)

    }
    
    public func resendMessage(messageId: String) async throws {
        self.parent.amIDead()
        
        let chatId = self.parent.data.roomData.chatId
        
        if (chatId == nil) {
            throw ChatError.notInChat;
        }
        
        return try await self.parent.chat.actions.resendMessage(chatId: chatId!, messageId: messageId)
    }
    
    public func blockChatMember(chatMemberId: String, duration: Int, reason: String?) async throws {
        self.parent.amIDead()
        
        let chatId = self.parent.data.roomData.chatId
        
        if (chatId == nil) {
            throw ChatError.notInChat;
        }
        
        return try await self.parent.chat.actions.blockChatMember(chatId: chatId!, chatMemberId: chatMemberId, duration: duration, reason: reason)
    }
    
    public func blockChatMember(chatMemberId: String, duration: Int) async throws {
        return try await self.blockChatMember(chatMemberId: chatMemberId, duration: duration, reason: nil)
    }

    public func unblockChatMember(chatMemberId: String) async throws {
        self.parent.amIDead()
        
        let chatId = self.parent.data.roomData.chatId
        
        if (chatId == nil) {
            throw ChatError.notInChat;
        }
        
        return try await self.parent.chat.actions.unblockChatMember(chatId: chatId!, chatMemberId: chatMemberId)
    }
    
    public func muteChatMember(chatMemberId: String, duration: Int, reason: String?) async throws {
        self.parent.amIDead()
        
        let chatId = self.parent.data.roomData.chatId
        
        if (chatId == nil) {
            throw ChatError.notInChat;
        }
        
        return try await self.parent.chat.actions.muteChatMember(chatId: chatId!, chatMemberId: chatMemberId, duration: duration, reason: reason)
    }
    
    public func muteChatMember(chatMemberId: String, duration: Int) async throws {
        return try await self.muteChatMember(chatMemberId: chatMemberId, duration: duration, reason: nil)
    }
    
    public func unmuteChatMember(chatMemberId: String) async throws {
        self.parent.amIDead()
        
        let chatId = self.parent.data.roomData.chatId
        
        if (chatId == nil) {
            throw ChatError.notInChat;
        }
        
        return try await self.parent.chat.actions.unmuteChatMember(chatId: chatId!, chatMemberId: chatMemberId)
    }

    public func kickChatMember(chatMemberId: String, reason: String?) async throws {
        self.parent.amIDead()
        
        let chatId = self.parent.data.roomData.chatId
        
        if (chatId == nil) {
            throw ChatError.notInChat;
        }
        
        return try await self.parent.chat.actions.kickChatMember(chatId: chatId!, chatMemberId: chatMemberId, reason: reason)
    }
    
    public func kickChatMember(chatMemberId: String) async throws {
        return try await self.kickChatMember(chatMemberId: chatMemberId, reason: nil)
    }

}
