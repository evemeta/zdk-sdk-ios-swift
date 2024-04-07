//
//  WebSocketActionsExtension.swift
//
//
//  Created by Patryk Rogalski on 04/04/2024.
//

import Foundation

extension WebSocketActions {
    
    /// Attempts to open connection with the server.
    ///
    /// Executes the process to establish a WebSocket connection.
    /// It is essential to ensure that the User Module is correctly configured prior to invoking this action.
    ///
    /// - Parameters:
    ///     - onCompletion: A closure that will execute with either Void on success or Error on failure.
    ///
    /// - Throws: `WebSockerError.alreadyOpened` if connection is already open, or `WebSockerError.connectionFailed` is connection couldn't be established.
    public func open(onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
            do {
                try await self.open()
                onCompletion(.success(()))
            } catch {
                onCompletion(.failure(error))
            }
        }
    }
    
    /// Closes connection with the server.
    ///
    /// Initiates the closure or termination of the active WebSocket connection.
    /// This action should be used to explicitly close the connection when it is no longer needed or when the application is preparing to shut down or restart its connection processes.
    ///
    /// - Parameters:
    ///     - onCompletion: A closure that will execute with either Void on success or Error on failure.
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
