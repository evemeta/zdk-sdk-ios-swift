//
//  RoomChatActionsExtension.swift
//  
//
//  Created by Patryk Rogalski on 04/04/2024.
//

import Foundation

extension RoomChatActions {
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
