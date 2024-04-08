//
//  ChatActionsExtension.swift
//  
//
//  Created by Patryk Rogalski on 04/04/2024.
//

import Foundation

public extension ChatActions {
    func joinChat(chatId: String, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.joinChat(chatId: chatId)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
            
        }
    }
    
    func leaveChat(chatId: String, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.leaveChat(chatId: chatId)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
    
    func sendMessage(chatId: String, content: String, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.sendMessage(chatId: chatId, content: content)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
    
    func updateMessage(chatId: String, messageId: String, content: String, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.updateMessage(chatId: chatId, messageId: messageId, content: content)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
    
    func deleteMessage(chatId: String, messageId: String, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.deleteMessage(chatId: chatId, messageId: messageId)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
    
    func resendMessage(chatId: String, messageId: String, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.resendMessage(chatId: chatId, messageId: messageId)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
    
    func blockChatMember(chatId: String, chatMemberId: String, duration: Int, reason: String?, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.blockChatMember(chatId: chatId, chatMemberId: chatMemberId, duration: duration, reason: reason)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
    
    func blockChatMember(chatId: String, chatMemberId: String, duration: Int, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.blockChatMember(chatId: chatId, chatMemberId: chatMemberId, duration: duration)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
    
    func unblockChatMember(chatId: String, chatMemberId: String, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.unblockChatMember(chatId: chatId, chatMemberId: chatMemberId)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
    
    func muteChatMember(chatId: String, chatMemberId: String, duration: Int, reason: String?, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.muteChatMember(chatId: chatId, chatMemberId: chatMemberId, duration: duration, reason: reason)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
    
    func muteChatMember(chatId: String, chatMemberId: String, duration: Int, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.muteChatMember(chatId: chatId, chatMemberId: chatMemberId, duration: duration)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
    
    func unmuteChatMember(chatId: String, chatMemberId: String, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.unmuteChatMember(chatId: chatId, chatMemberId: chatMemberId)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
    
    func kickChatMember(chatId: String, chatMemberId: String, reason: String?, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.kickChatMember(chatId: chatId, chatMemberId: chatMemberId, reason: reason)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
    
    func kickChatMember(chatId: String, chatMemberId: String, onCompletion: @escaping (Result<Void, Error>) -> Void) {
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
