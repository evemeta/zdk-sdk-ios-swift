//
//  UserActionsExtension.swift
//  
//
//  Created by Patryk Rogalski on 04/04/2024.
//

import Foundation
import zdkpb

extension UserActions {
    
    /// Initiaties user, using the `token` as identification.
    ///
    /// Initiates a user connection using a token as identification within the ZDK system.
    /// The token is a critical credential that packages user-specific data, as allocated by implementator, which may encompass elements like nickname, full name, and avatar.
    ///
    /// - Parameters:
    ///   - token: A unique string that validates and represents a user in the ZDK framework.
    ///   - onCompletion: A closure that will execute with either "Authenticated user's information" or an error after completion.
    public func open(token: String, onCompletion: @escaping (Result<User, Error>) -> Void) {
        Task {
            do {
                let result = try await self.open(token: token)
                onCompletion(.success(result))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
    
    /// Closes user, and releases all data.
    ///
    /// Executes the disconnection of the user from the ZDK system.
    /// This action should be invoked to cleanly terminate the user's session and ensure that all associated resources are properly released.
    ///
    /// - Parameters:
    ///   - onCompletion: A closure that will execute upon completion.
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
