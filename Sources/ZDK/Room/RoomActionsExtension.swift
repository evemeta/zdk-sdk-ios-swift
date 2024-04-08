//
//  RoomActionsExtension.swift
//  
//
//  Created by Patryk Rogalski on 04/04/2024.
//

import Foundation

public extension RoomActions {
    
    func joinRoom(roomId: String, forceEnter: Bool, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.joinRoom(roomId: roomId, forceEnter: forceEnter)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
            
        }
    }
    
    func joinRoom(roomId: String, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.joinRoom(roomId: roomId)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
    
    func leaveRoom(onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.leaveRoom()
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
            
        }
    }
    
    func sendCustomRoomPacket(name: String, data: [String: String], onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.sendCustomRoomPacket(name: name, data: data)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
    
    func kickMember(userId: String, reason: String?, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.kickMember(userId: userId, reason: reason)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
    
    func blockMember(userId: String, duration: Int64, reason: String?, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.blockMember(userId: userId, duration: duration, reason: reason)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
    
    func unblockMember(userId: String, onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.unblockMember(userId: userId)
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
}
