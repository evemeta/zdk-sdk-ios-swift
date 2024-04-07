//
//  WebSocketData.swift
//  ZDK
//
//  Created by Patryk Rogalski on 26/12/2023.
//

import Foundation
import Combine
import zdkpb

public enum TransportStatus: String {
    case unknown = "unknown"
    
    /// The WebSocket is inactive, waiting for a command to initiate a connection.
    case idle = "idle"
    
    /// The WebSocket is in the process of establishing a connection.
    case loading = "loading"
    
    /// A WebSocket connection has been established successfully.
    case connected = "connected"
    
    /// The connection has been lost. Reconnection attempts will commence automatically.
    case interrupted = "interrupted"
}

public class WebSocketData {
    let _host = CurrentValueSubject<String, Never>("")
    
    /// Status of the WebSocketModule
    ///
    /// This getter allows querying the current status of the WebSocket module, which mirrors the state of the WebSocket connection:
    /// ```
    /// idle - The WebSocket is inactive, waiting for a command to initiate a connection.
    /// loading - The WebSocket is in the process of establishing a connection.
    /// connected - A WebSocket connection has been established successfully.
    /// interrupted - The connection has been lost. Reconnection attempts will commence automatically.
    /// ```
    @Published public internal(set) var status: TransportStatus = .idle
    
}
