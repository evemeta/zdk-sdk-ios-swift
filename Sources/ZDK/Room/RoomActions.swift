//
//  RoomActions.swift
//  ZDK
//
//  Created by Patryk Rogalski on 04/02/2024.
//

import Foundation

@globalActor public actor RoomActionsActor {
    public static var shared = RoomActionsActor()
}

public protocol RoomActions {
    
    /// Joins selected room.
    ///
    /// It gives the client the possibility to join to selected room and later with the use of ConferenceModule use it for video & audio.
    /// By default `joinRoom()` can be used to enter a room only if the user is not in any other room, unless `forceJoin` is set to true,
    /// attempt to join room while being in another or the same one will result in an error.
    ///
    /// - Parameters:
    ///     - roomId: The unique identifier for the room that the user wishes to enter.
    ///     - forceEnter: if set to true user will be able to join the room even if they're currently in a different room.
    ///
    /// - Throws: `WebSockerError.noConnection` if there is no connection, or `RoomError.alreadyInThisRoomt` if user is alredy in the this room, or `RoomError.failedToJoin` for any other reason.
    @RoomActionsActor func joinRoom(roomId: String, forceEnter: Bool) async throws
    
    /// Joins selected room.
    ///
    /// It gives the client the possibility to join to selected room and later with the use of ConferenceModule use it for video & audio.
    /// By default `joinRoom()` can be used to enter a room only if the user is not in any other room, attempt to join room while being in another or the same one will result in an error.
    ///
    /// - Parameters:
    ///     - roomId: The unique identifier for the room that the user wishes to enter.
    ///
    /// - Throws: `WebSockerError.noConnection` if there is no connection, or `RoomError.alreadyInThisRoomt` if user is alredy in the this room, or `RoomError.failedToJoin` for any other reason.
    @RoomActionsActor func joinRoom(roomId: String) async throws
    
    /// Leaves current room
    ///
    /// Removes user from the room. It automatically clears the state of the room e.g. by removing all room members or setting roomModule status to disconnected.
    /// Calling this is usually required before attempting to join another room.
    ///
    /// - Throws: `WebSockerError.noConnection` if there is no connection, or `RoomError.notInRoom` if user is not in a room, or `RoomError.failedToLeave` for any other reason.
    @RoomActionsActor func leaveRoom() async throws
    
    /// Broadcasts a custom packet.
    ///
    /// Sends custom packet to server. The packet will be broadcast to all users in the room (including the sender).
    ///
    ///  - Parameters:
    ///     - name: Name of the custom room packet. You can name it so that later it will be easier to distinguish between different types of custom packets.
    ///     - data: Any data that you want to transport by custom packet.
    ///
    /// - Throws: `WebSockerError.noConnection` if there is no connection, or `RoomError.notInRoom` if user is not in a room, or `RoomError.failedToSendCustomPacket` for any other reason.
    @RoomActionsActor func sendCustomRoomPacket(name: String, data: [String: String]) async throws
    
    /// Kicks member.
    ///
    /// Kicks the targeted user from the current room. In addition to being kicked it's possible to set a reason for kick which then can be displayed to the kicked user.
    ///
    ///  - Parameters:
    ///     - userId: User Id of the targeted user.
    ///     - reason: Cause for removing someone from a room.
    ///
    ///- Throws: `WebSockerError.noConnection` if there is no connection, or `RoomError.notInRoom` if user is not in a room, or `RoomError.cannotDoActionOnYourself` if user calls it on themselves, or `RoomError.failedToKick` for any other reason.
    @RoomActionsActor func kickMember(userId: String, reason: String?) async throws
    
    /// Blocks member.
    ///
    /// Blocks the targeted user, establishing a restriction that prevents the user from entering the current room, and if the user is currently in the room, they will be kicked out immediately.
    ///
    ///  - Parameters:
    ///     - userId: User Id of the targeted user.
    ///     - duration: Time in minutes the block remains active; 0 implies a permanent block.
    ///     - reason: Cause for removing someone from a room.
    ///
    ///- Throws: `WebSockerError.noConnection` if there is no connection, or `RoomError.notInRoom` if user is not in a room, or `RoomError.cannotDoActionOnYourself` if user calls it on themselves, or `RoomError.failedToBlock` for any other reason.
    @RoomActionsActor func blockMember(userId: String, duration: Int64, reason: String?) async throws
    
    /// Unblocks member.
    ///
    /// Removes the block on the targeted user, allowing entry to the room again. If the user was removed, they can now rejoin.
    ///
    ///  - Parameters:
    ///     - userId: User Id of the targeted user.
    ///
    ///- Throws: `WebSockerError.noConnection` if there is no connection, or `RoomError.notInRoom` if user is not in a room, or `RoomError.cannotDoActionOnYourself` if user calls it on themselves, or `RoomError.blockDoesNotExist` if specified user wasn't blocked, or `RoomError.failedToUnblock` for any other reason.
    @RoomActionsActor func unblockMember(userId: String) async throws
}

class _RoomActions: RoomActions {
    
    let parent: _RoomModule
    
    init(parent: _RoomModule) {
        self.parent = parent
    }
    
    func joinRoom(roomId: String, forceEnter: Bool) async throws {
        self.parent.amIDead()
        
        if self.parent.data.wsData.status != .connected {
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
    
    func joinRoom(roomId: String) async throws {
        try await self.joinRoom(roomId: roomId, forceEnter: false)
    }
    
    func leaveRoom() async throws {
        self.parent.amIDead()
        
        if self.parent.data.wsData.status != .connected {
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
    
    func sendCustomRoomPacket(name: String, data: [String: String]) async throws {
        self.parent.amIDead()
        
        if self.parent.data.wsData.status != .connected {
            throw WebSockerError.noConnection
        }
        
        if self.parent.data.roomId == nil || self.parent.data.status != .ready {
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

    func kickMember(userId: String, reason: String? = "") async throws {
        self.parent.amIDead()
        
        if self.parent.data.wsData.status != .connected {
            throw WebSockerError.noConnection
        }
        
        if self.parent.data.roomId == nil || self.parent.data.status != .ready {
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
        
        if jsResult.error != nil {
            throw RoomError.failedToKick(reason: jsResult.error!)
        }
    }
    
    func blockMember(userId: String, duration: Int64, reason: String? = "") async throws {
        self.parent.amIDead()
        
        if self.parent.data.wsData.status != .connected {
            throw WebSockerError.noConnection
        }
        
        if self.parent.data.roomId == nil || self.parent.data.status != .ready {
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
    
    func unblockMember(userId: String) async throws {
        self.parent.amIDead()
        
        if self.parent.data.wsData.status != .connected {
            throw WebSockerError.noConnection
        }
        
        if self.parent.data.roomId == nil || self.parent.data.status != .ready {
            throw RoomError.notInRoom
        }
        
        if self.parent.user.data.clientId == userId {
            throw RoomError.cannotDoActionOnYourself
        }
        
        if !self.parent.data.blockedMembersIds.contains(where: { $0 == userId }) {
            throw RoomError.blockDoesNotExist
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
            throw RoomError.failedToUnblock(reason: jsResult.error!)
        }
    }

}
