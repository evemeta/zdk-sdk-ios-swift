//
//  WebSocketData.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 26/12/2023.
//

import Foundation
import Combine
import zdkpb

public enum TransportStatus: String {
    case unknown = "unknown"
    case idle = "idle"
    case loading = "loading"
    case connected = "connected"
    case interrupted = "interrupted"
}

class WKWebViewWebSocketData : WebSocketData {
    let _host = CurrentValueSubject<String, Never>("")
    let _status = CurrentValueSubject<TransportStatus, Never>(.idle)
    
    public var status: ReadOnlyCurrentValueSubject<TransportStatus, Never> {
        get {
            ReadOnlyCurrentValueSubject<TransportStatus, Never>(self._status)
        }
    }
    
}
