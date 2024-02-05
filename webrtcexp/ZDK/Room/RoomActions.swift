//
//  RoomActions.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 04/02/2024.
//

import Foundation

public protocol RoomActions {
    func joinRoom(roomId: String) async throws
    func leaveRoom() async throws
}

class _RoomActions: RoomActions {
    let parent: _Room
    
    init(parent: _Room) {
        self.parent = parent
    }
    
    func joinRoom(roomId: String) async throws {
        if self.parent.data.wsData.status.value != .connected {
            throw WebSockerError.noConnection
        }
        
        if roomId == self.parent.data.roomId {
            throw RoomError.alreadyInThisRoom
        }
        
        let call = """
            try {
                const result = await zdkLatestModules.Room.actions.joinRoom(roomId);
                console.log("room join ok");
                return {"result": "ok", "error": null};
            }catch(err){
                console.log("room join fail: " + err);
                return {"result": null, "error": err.toString()};
            }
        """
        let result = try await self.parent.webviewBridge.webview.callAsyncJavaScript(call, arguments: ["roomId": roomId], contentWorld: .page)
        let jsResult = JSResult<String>(r: result)
        if jsResult.error != nil {
            throw RoomError.failedToJoin(reason: jsResult.error!)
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
                const result = await zdkLatestModules.Room.actions.leaveRoom();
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
}
