//
//  RoomChatActions.swift
//  webrtcexp
//
//  Created by Sylwia Fluder on 08/03/2024.
//

import Foundation

public protocol RoomChatActions {
    func sendMessage(content: String) async throws
    func sendMessage(content: String, onCompletion: @escaping (Result<Void, Error>) -> Void)
    func updateMessage(messageId: String, content: String) async throws
    func updateMessage(messageId: String, content: String, onCompletion: @escaping (Result<Void, Error>) -> Void)
    func deleteMessage(messageId: String) async throws
    func deleteMessage(messageId: String, onCompletion: @escaping (Result<Void, Error>) -> Void)
    func resendMessage(messageId: String) async throws
    func resendMessage(messageId: String, onCompletion: @escaping (Result<Void, Error>) -> Void)
    func blockChatMember(chatMemberId: String, duration: Int, reason: String?) async throws
    func blockChatMember(chatMemberId: String, duration: Int, reason: String?, onCompletion: @escaping (Result<Void, Error>) -> Void)
    func blockChatMember(chatMemberId: String, duration: Int) async throws
    func blockChatMember(chatMemberId: String, duration: Int, onCompletion: @escaping (Result<Void, Error>) -> Void)
    func unblockChatMember(chatMemberId: String) async throws
    func unblockChatMember(chatMemberId: String, onCompletion: @escaping (Result<Void, Error>) -> Void)
    func muteChatMember(chatMemberId: String, duration: Int, reason: String?) async throws
    func muteChatMember(chatMemberId: String, duration: Int, reason: String?, onCompletion: @escaping (Result<Void, Error>) -> Void)
    func muteChatMember(chatMemberId: String, duration: Int) async throws
    func muteChatMember(chatMemberId: String, duration: Int,  onCompletion: @escaping (Result<Void, Error>) -> Void)
    func unmuteChatMember(chatMemberId: String) async throws
    func unmuteChatMember(chatMemberId: String, onCompletion: @escaping (Result<Void, Error>) -> Void)
    func kickChatMember(chatMemberId: String, reason: String?) async throws
    func kickChatMember(chatMemberId: String, reason: String?, onCompletion: @escaping (Result<Void, Error>) -> Void)
    func kickChatMember(chatMemberId: String) async throws
    func kickChatMember(chatMemberId: String, onCompletion: @escaping (Result<Void, Error>) -> Void)
}

public class _RoomChatActions: RoomChatActions {
    let parent: _RoomChatModule
    
    init(parent: _RoomChatModule) {
        self.parent = parent
    }
    
    public func sendMessage(content: String) async throws {
        let chatId = self.parent.data.chatId.value;
        
        if (chatId == nil) {
            throw ChatError.notInChat;
        }
        
        return try await self.parent.chat.actions.sendMessage(chatId: chatId!, content: content)
    }
    
    public func sendMessage(content: String, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.sendMessage(content: content)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
    
    public func updateMessage(messageId: String, content: String) async throws {
        let chatId = self.parent.data.chatId.value;
        
        if (chatId == nil) {
            throw ChatError.notInChat;
        }
        
        return try await self.parent.chat.actions.updateMessage(chatId: chatId!, messageId: messageId, content: content)
    }
    
    public func updateMessage(messageId: String, content: String, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.updateMessage(messageId: messageId, content: content)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
    
    public func deleteMessage(messageId: String) async throws {
        let chatId = self.parent.data.chatId.value;
        
        if (chatId == nil) {
            throw ChatError.notInChat;
        }
        
        return try await self.parent.chat.actions.deleteMessage(chatId: chatId!, messageId: messageId)

    }
    
    public func deleteMessage(messageId: String, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.deleteMessage(messageId: messageId)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
    
    public func resendMessage(messageId: String) async throws {
        let chatId = self.parent.data.chatId.value;
        
        if (chatId == nil) {
            throw ChatError.notInChat;
        }
        
        return try await self.parent.chat.actions.resendMessage(chatId: chatId!, messageId: messageId)
    }
    
    public func resendMessage(messageId: String, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.resendMessage(messageId: messageId)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
    
    public func blockChatMember(chatMemberId: String, duration: Int, reason: String?) async throws {
        let chatId = self.parent.data.chatId.value;
        
        if (chatId == nil) {
            throw ChatError.notInChat;
        }
        
        return try await self.parent.chat.actions.blockChatMember(chatId: chatId!, chatMemberId: chatMemberId, duration: duration, reason: reason)
    }
    
    public func blockChatMember(chatMemberId: String, duration: Int, reason: String?, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.blockChatMember(chatMemberId: chatMemberId, duration: duration, reason: reason)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
            
        }
    }
    
    public func blockChatMember(chatMemberId: String, duration: Int) async throws {
        return try await self.blockChatMember(chatMemberId: chatMemberId, duration: duration, reason: nil)
    }
    
    public func blockChatMember(chatMemberId: String, duration: Int, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.blockChatMember(chatMemberId: chatMemberId, duration: duration)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
            
        }
    }

    public func unblockChatMember(chatMemberId: String) async throws {
        let chatId = self.parent.data.chatId.value;
        
        if (chatId == nil) {
            throw ChatError.notInChat;
        }
        
        return try await self.parent.chat.actions.unblockChatMember(chatId: chatId!, chatMemberId: chatMemberId)
    }
    
    public func unblockChatMember(chatMemberId: String, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.unblockChatMember(chatMemberId: chatMemberId)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
            
        }
    }
    
    public func muteChatMember(chatMemberId: String, duration: Int, reason: String?) async throws {
        let chatId = self.parent.data.chatId.value;
        
        if (chatId == nil) {
            throw ChatError.notInChat;
        }
        
        return try await self.parent.chat.actions.muteChatMember(chatId: chatId!, chatMemberId: chatMemberId, duration: duration, reason: reason)
    }
    
    public func muteChatMember(chatMemberId: String, duration: Int, reason: String?, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.muteChatMember(chatMemberId: chatMemberId, duration: duration, reason: reason)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
            
        }
    }
    
    public func muteChatMember(chatMemberId: String, duration: Int) async throws {
        return try await self.muteChatMember(chatMemberId: chatMemberId, duration: duration, reason: nil)
    }
    
    public func muteChatMember(chatMemberId: String, duration: Int, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.muteChatMember(chatMemberId: chatMemberId, duration: duration)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
            
        }
    }
    
    public func unmuteChatMember(chatMemberId: String) async throws {
        let chatId = self.parent.data.chatId.value;
        
        if (chatId == nil) {
            throw ChatError.notInChat;
        }
        
        return try await self.parent.chat.actions.unmuteChatMember(chatId: chatId!, chatMemberId: chatMemberId)
    }
    
    public func unmuteChatMember(chatMemberId: String, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.unmuteChatMember(chatMemberId: chatMemberId)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
            
        }
    }

    public func kickChatMember(chatMemberId: String, reason: String?) async throws {
        let chatId = self.parent.data.chatId.value;
        
        if (chatId == nil) {
            throw ChatError.notInChat;
        }
        
        return try await self.parent.chat.actions.kickChatMember(chatId: chatId!, chatMemberId: chatMemberId, reason: reason)
    }
    
    public func kickChatMember(chatMemberId: String, reason: String?, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.kickChatMember(chatMemberId: chatMemberId, reason: reason)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
            
        }
    }
    
    public func kickChatMember(chatMemberId: String) async throws {
        return try await self.kickChatMember(chatMemberId: chatMemberId, reason: nil)
    }
    
    public func kickChatMember(chatMemberId: String, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.kickChatMember(chatMemberId: chatMemberId)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
            
        }
    }
}
