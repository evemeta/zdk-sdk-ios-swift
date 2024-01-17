//
//  ConferenceData.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 15/12/2023.
//

import Foundation
import zdkpb
import Combine
import WebRTC

typealias StreamKind = Room_Streams_Public_Server_V1_Kind

enum SyncStatus: String {
    case unknown = "unknown"
    case idle = "idle"
    case loading = "loading"
}

struct SyncStatuses {
    let streams: SyncStatus
    let connections: SyncStatus
}

class ConferenceData {
    let senderConnectionState = CurrentValueSubject<RTCPeerConnectionState, Never>(.closed)
    let senderICEConnectionState = CurrentValueSubject<RTCIceConnectionState, Never>(.closed)
    let receiverConnectionState = CurrentValueSubject<RTCPeerConnectionState, Never>(.closed)
    let receiverICEConnectionState = CurrentValueSubject<RTCIceConnectionState, Never>(.closed)
    
    let isConferenceSyncing = CurrentValueSubject<Bool, Never>(true)
    let conferenceSyncStatuses = CurrentValueSubject<SyncStatuses, Never>(SyncStatuses(streams: .idle, connections: .idle))
    let streams = CurrentValueSubject<[Room_Streams_Public_Server_V1_Stream], Never>([])
    let connections = CurrentValueSubject<[Room_Connections_Public_Server_V1_Connection], Never>([])
    
    let clientId: ReadOnlyCurrentValueSubject<String?, Never>
    @Published var roomId: String? = nil
    
    init(clientId: ReadOnlyCurrentValueSubject<String?, Never>) {
        self.clientId = clientId
    }
    
    func handleStreamsUpdate(_ arr: NSArray){
        do {
            let streams = try (arr as! Array<Array<UInt8>>).map {data in
                return try Room_Streams_Public_Server_V1_Stream(serializedData: Data(data))
            }
            
            if self.streams.value != streams {
                self.streams.send(streams)
            }
            
        } catch {
            fatalError("failed to deserialize stream objects: \(error).")
        }
    }
    
    func handleConnectionsUpdate(_ arr: NSArray){
        do {
            let connections = try (arr as! Array<Array<UInt8>>).map {data in
                return try Room_Connections_Public_Server_V1_Connection(serializedData: Data(data))
            }
            
            if self.connections.value != connections {
                self.connections.send(connections)
            }
            
        } catch {
            fatalError("failed to deserialize connections objects: \(error).")
        }
    }
    
    func getClientStream(_ kind: StreamKind) -> Room_Streams_Public_Server_V1_Stream? {
        return streams.value.first { stream in
            stream.userID == clientId.value && stream.kind == kind
        }
    }
}
