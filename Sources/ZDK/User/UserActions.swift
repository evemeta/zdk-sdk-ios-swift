//
//  UserActions.swift
//  ZDK
//
//  Created by Patryk Rogalski on 02/02/2024.
//

import Foundation
import zdkpb

@globalActor public actor UserActionsActor {
    public static var shared = UserActionsActor()
}

public protocol UserActions {
    /// Initiaties user, using the `token` as identification.
    ///
    /// Initiates a user connection using a token as identification within the ZDK system.
    /// The token is a critical credential that packages user-specific data, as allocated by implementator, which may encompass elements like nickname, full name, and avatar.
    ///
    /// - Parameters:
    ///   - token: A unique string that validates and represents a user in the ZDK framework.
    ///
    /// - Returns: Authenticated user's information
    ///
    /// - Throws: `UserError.alreadyOpen` if user is already initiated, or `UserError.failedToOpen` if the operation faield for any other reason.
    @UserActionsActor func open(token: String) async throws -> User
    
    /// Closes user, and releases all data.
    ///
    /// Executes the disconnection of the user from the ZDK system.
    /// This action should be invoked to cleanly terminate the user's session and ensure that all associated resources are properly released.
    ///
    ///- Throws: `UserError.alreadyClosed` if user is already closed.
    @UserActionsActor func close() async throws
    
    func close(onCompletion: @escaping (Result<Void, Error>) -> Void)
}

public class _UserActions: UserActions {
    let parent: _UserModule
    
    init(parent: _UserModule) {
        self.parent = parent
    }
    
    public func open(token: String) async throws -> User {
        self.parent.amIDead()
        
        if self.parent._data.status == .active {
            throw UserError.alreadyOpen
        }
        
        let call = """
            try {
                const MESSAGE_TYPE = Symbol.for("protobuf-ts/message-type");
                const result = await window.userModuleInstance.actions.open(token);
                return {"result": Array.from(result[MESSAGE_TYPE].toBinary(result)), "error": null};
            }catch(err){
                return {"result": null, "error": err.toString()};
            }
        """
        let result = try await self.parent.webviewBridge.webview.callAsyncJavaScript(call, arguments: ["token": token], contentWorld: .page)
        let jsResult = JSResult<NSArray>(r: result)
        
        if jsResult.error != nil {
            throw UserError.failedToOpen(messsage: "failed to open user: \(jsResult.error ?? "")")
        }
        
        return try User(serializedData: Data(jsResult.result as! Array<UInt8>))
    }
    
    public func close() async throws {
        self.parent.amIDead()
        
        if self.parent._data.status != .active {
            throw UserError.alreadyClosed
        }
        
        let call = """
        try {
            window.userModuleInstance.actions.close();
        } catch(err) {
            return {"result": null, "error": err.toString()};
        }
        """
        let result = try await self.parent.webviewBridge.webview.callAsyncJavaScript(call, arguments: [:], contentWorld: .page)
        let jsResult = JSResult<NSArray>(r: result)
        
        if jsResult.error != nil {
            throw UserError.failedToClose(messsage: "failed to close user: \(jsResult.error ?? "")")
        }
    }
    
    
}
