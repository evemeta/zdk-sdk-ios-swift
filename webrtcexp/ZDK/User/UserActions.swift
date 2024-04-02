//
//  UserActions.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 02/02/2024.
//

import Foundation
import zdkpb

public protocol UserActions {
    func open(token: String) async throws -> User_Users_Public_Server_V1_User
    func open(token: String, onCompletion: @escaping (Result<User_Users_Public_Server_V1_User, Error>) -> Void)
    func close() async throws
    func close(onCompletion: @escaping (Result<Void, Error>) -> Void)
}

public class _UserActions: UserActions {
    let parent: _UserModule
    
    init(parent: _UserModule) {
        self.parent = parent
    }
    
    public func open(token: String) async throws -> User_Users_Public_Server_V1_User {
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
            fatalError("failed to open user: \(jsResult.error ?? "")")
        }
    
        return try User_Users_Public_Server_V1_User(serializedData: Data(jsResult.result as! Array<UInt8>))
    }
    
    public func open(token: String, onCompletion: @escaping (Result<User_Users_Public_Server_V1_User, Error>) -> Void) {
        Task {
            do {
                let result = try await self.open(token: token)
                onCompletion(.success(result))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
    
    public func close() async throws {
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
            fatalError("failed to open user: \(jsResult.error ?? "")")
        }
    }
    
    public func close(onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.close()
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
}
