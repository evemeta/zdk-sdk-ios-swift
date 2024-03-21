//
//  RoomActions.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 04/02/2024.
//

import Foundation

public protocol RoomActions {
    func joinRoom(roomId: String, forceEnter: Bool) async throws
    func joinRoom(roomId: String, forceEnter: Bool, onCompletion: @escaping (Result<Void, Error>) -> Void)
    func joinRoom(roomId: String) async throws
    func joinRoom(roomId: String, onCompletion: @escaping (Result<Void, Error>) -> Void)
    func leaveRoom() async throws
    func leaveRoom(onCompletion: @escaping (Result<Void, Error>) -> Void)
    func sendCustomRoomPacket(name: String, data: [String: String]) async throws
    func sendCustomRoomPacket(name: String, data: [String: String], onCompletion: @escaping (Result<Void, Error>) -> Void)
    func kickMember(userId: String, reason: String?) async throws
    func kickMember(userId: String, reason: String?, onCompletion: @escaping (Result<Void, Error>) -> Void)
    func blockMember(userId: String, duration: Int64, reason: String?) async throws
    func blockMember(userId: String, duration: Int64, reason: String?, onCompletion: @escaping (Result<Void, Error>) -> Void)
    func unblockMember(userId: String) async throws
    func unblockMember(userId: String, onCompletion: @escaping (Result<Void, Error>) -> Void)
}

class _RoomActions: RoomActions {
    
    let parent: _RoomModule
    
    init(parent: _RoomModule) {
        self.parent = parent
    }
    
    func joinRoom(roomId: String, forceEnter: Bool) async throws {
        if self.parent.data.wsData.status.value != .connected {
            throw WebSockerError.noConnection
        }
        
        if roomId == self.parent.data.roomId {
            throw RoomError.alreadyInThisRoom
        }
        
        let call = """
            try {
                const result = await window.roomModuleInstance.actions.joinRoom(roomId, force);
                console.log("room join ok");
                return {"result": "ok", "error": null};
            }catch(err){
                console.log("room join fail: " + err);
                return {"result": null, "error": err.toString()};
            }
        """
        let result = try await self.parent.webviewBridge.webview.callAsyncJavaScript(call, arguments: ["roomId": roomId, "force": forceEnter], contentWorld: .page)
        let jsResult = JSResult<String>(r: result)
        print(jsResult)
        if jsResult.error != nil {
            throw RoomError.failedToJoin(reason: jsResult.error!)
        }
        
    }
    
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
    
    func joinRoom(roomId: String) async throws {
        try await self.joinRoom(roomId: roomId, forceEnter: false)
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
    
    func leaveRoom() async throws {
        if self.parent.data.wsData.status.value != .connected {
            throw WebSockerError.noConnection
        }
        
        if self.parent.data.roomId == nil {
            throw RoomError.notInRoom
        }
        
        let call = """
            try {
                const result = await window.roomModuleInstance.actions.leaveRoom();
                return {"result": "ok", "error": null};
            }catch(err){
                return {"result": null, "error": err.toString()};
            }
        """
        let result = try await self.parent.webviewBridge.webview.callAsyncJavaScript(call, arguments: [:], contentWorld: .page)
        let jsResult = JSResult<String>(r: result)
        if jsResult.error != nil {
            throw RoomError.failedToLeave(reason: jsResult.error!)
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
    
    func sendCustomRoomPacket(name: String, data: [String: String]) async throws {
        if self.parent.data.wsData.status.value != .connected {
            throw WebSockerError.noConnection
        }
        
        if self.parent.data.roomId == nil {
            throw RoomError.notInRoom
        }
        
        if self.parent.data.status != .ready {
            throw RoomError.notInRoom
        }
        
        let call = """
            try {
                const result = await window.roomModuleInstance.actions.sendCustomRoomPacket(name, data);
                return {"result": "ok", "error": null};
            }catch(err){
                return {"result": null, "error": err.toString()};
            }
        """
        let result = try await self.parent.webviewBridge.webview.callAsyncJavaScript(call, arguments: ["name": name, "data": data], contentWorld: .page)
        let jsResult = JSResult<String>(r: result)
        if jsResult.error != nil {
            throw RoomError.failedToSendCustomPacket(reason: jsResult.error!)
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
    
    func kickMember(userId: String, reason: String? = "") async throws {
        
        if self.parent.data.wsData.status.value != .connected {
            throw WebSockerError.noConnection
        }
        
        if self.parent.data.roomId == nil {
            throw RoomError.notInRoom
        }
        
        if self.parent.data.status != .ready {
            throw RoomError.notInRoom
        }
        
        if self.parent.user.data.clientId == userId {
            throw RoomError.cannotDoActionOnYourself
        }
        
        let call = """
            try {
                const result = await window.roomModuleInstance.actions.kickMember(userId, reason);
                return {"result": "ok", "error": null};
            }catch(err){
                return {"result": null, "error": err.toString()};
            }
        """
        let result = try await self.parent.webviewBridge.webview.callAsyncJavaScript(call, arguments: ["userId": userId, "reason": reason ?? ""], contentWorld: .page)
        let jsResult = JSResult<String>(r: result)
        print("KICK MEMBER", jsResult)
        
        if jsResult.error != nil {
            throw RoomError.failedToSendCustomPacket(reason: jsResult.error!)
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
    
    func blockMember(userId: String, duration: Int64, reason: String? = "") async throws {
        
        if self.parent.data.wsData.status.value != .connected {
            throw WebSockerError.noConnection
        }
        
        if self.parent.data.roomId == nil {
            throw RoomError.notInRoom
        }
        
        if self.parent.data.status != .ready {
            throw RoomError.notInRoom
        }
        
        if self.parent.user.data.clientId == userId {
            throw RoomError.cannotDoActionOnYourself
        }
                
        let call = """
            try {
                const result = await window.roomModuleInstance.actions.blockMember(userId, duration, reason);
                return {"result": "ok", "error": null};
            }catch(err){
                return {"result": null, "error": err.toString()};
            }
        """
        let result = try await self.parent.webviewBridge.webview.callAsyncJavaScript(call, arguments: ["userId": userId, "duration": duration, "reason": reason ?? ""], contentWorld: .page)
        let jsResult = JSResult<String>(r: result)
        if jsResult.error != nil {
            throw RoomError.failedToSendCustomPacket(reason: jsResult.error!)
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
    
    func unblockMember(userId: String) async throws {
        if self.parent.data.wsData.status.value != .connected {
            throw WebSockerError.noConnection
        }
        
        if self.parent.data.roomId == nil {
            throw RoomError.notInRoom
        }
        
        if self.parent.data.status != .ready {
            throw RoomError.notInRoom
        }
        
        if self.parent.user.data.clientId == userId {
            throw RoomError.cannotDoActionOnYourself
        }
        
        if !self.parent.data.blockedMembersIds.value.contains(where: { $0 == userId }) {
            throw RoomError.doesNotExist(reason: "Cannot unblock member which is not blocked")
        }
                
        let call = """
            try {
                const result = await window.roomModuleInstance.actions.unblockMember(userId);
                return {"result": "ok", "error": null};
            }catch(err){
                return {"result": null, "error": err.toString()};
            }
        """
        let result = try await self.parent.webviewBridge.webview.callAsyncJavaScript(call, arguments: ["userId": userId], contentWorld: .page)
        let jsResult = JSResult<String>(r: result)
        if jsResult.error != nil {
            throw RoomError.failedToSendCustomPacket(reason: jsResult.error!)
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
