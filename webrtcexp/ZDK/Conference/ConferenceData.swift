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

struct ConferenceSyncStatuses {
    let streams: SyncStatus
    let connections: SyncStatus
}

class ConferenceData: DataRepository {
    var sender: SenderPeerConnection? = nil
    var receiver: ReceiverPeerConnection? = nil
    
    let userData: UserData
    let roomData: RoomData
    let senderConnectionState = CurrentValueSubject<RTCPeerConnectionState, Never>(.closed)
    let senderICEConnectionState = CurrentValueSubject<RTCIceConnectionState, Never>(.closed)
    let receiverConnectionState = CurrentValueSubject<RTCPeerConnectionState, Never>(.closed)
    let receiverICEConnectionState = CurrentValueSubject<RTCIceConnectionState, Never>(.closed)
    
    @Published var  isConferenceSyncing = true
    @Published var conferenceSyncStatuses = ConferenceSyncStatuses(streams: .idle, connections: .idle)
    let streams = CurrentValueSubject<[Room_Streams_Public_Server_V1_Stream], Never>([])
    let connections = CurrentValueSubject<[Room_Connections_Public_Server_V1_Connection], Never>([])
    @Published var membersWithMedia: [MemberWithMedia] = []
    
    
    init(userData: UserData, roomData: RoomData) {
        self.userData = userData
        self.roomData = roomData
    }
    
    func getClientStream(_ kind: StreamKind) -> Room_Streams_Public_Server_V1_Stream? {
        return self.streams.value.first { stream in
            stream.userID == self.userData.clientId && stream.kind == kind
        }
    }
    
    func getTrackFor(mediaType: RTCRtpMediaType, userId: String) -> RTCMediaStreamTrack? {
        guard let userTranscivers = self.receiver?.usedTranscivers[mediaType]![userId] else {
            return nil
        }
        
        return userTranscivers.first?.receiver.track
    }
}
