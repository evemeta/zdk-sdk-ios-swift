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


let defaultVideoCodecs = [Codec.VP9, Codec.VP8, Codec.AV1]
let defaultAudioCodecs = [Codec.OPUS]
let defaultMaxCameraSenderBitrate = 500_000

typealias StreamKind = Room_Streams_Public_Server_V1_Kind

public struct ConferenceSyncStatuses {
    let streams: SyncStatus
    let connections: SyncStatus
}

enum ConnectionPacket {
    case create(Room_Connections_Public_Server_V1_CreateConnectionPacket)
    case delete(Room_Connections_Public_Server_V1_DeleteConnectionPacket)
    case update(Room_Connections_Public_Server_V1_UpdateConnectionPacket)
}

enum StreamPacket {
    case create(Room_Streams_Public_Server_V1_CreateStreamPacket)
    case delete(Room_Streams_Public_Server_V1_DeleteStreamPacket)
    case update(Room_Streams_Public_Server_V1_UpdateStreamPacket)
}

public enum ConferenceStatus: String {
    case idle = "idle"
    case loading = "loading"
    case ready = "ready"
    case reloading = "reloading"
}

public class ConferenceData: DataRepository {
    @Published var sender: SenderPeerConnection? = nil
    @Published var receiver: ReceiverPeerConnection? = nil
    
    let userData: UserData
    let roomData: RoomData
    let _senderConnectionState = CurrentValueSubject<RTCPeerConnectionState, Never>(.closed)
    let _senderICEConnectionState = CurrentValueSubject<RTCIceConnectionState, Never>(.closed)
    let _receiverConnectionState = CurrentValueSubject<RTCPeerConnectionState, Never>(.closed)
    let _receiverICEConnectionState = CurrentValueSubject<RTCIceConnectionState, Never>(.closed)
    
    public var senderConnectionState: AnyPublisher<RTCPeerConnectionState, Never> {
        get {
            return _senderConnectionState.eraseToAnyPublisher()
        }
    }
    
    public var receiverConnectionState: AnyPublisher<RTCPeerConnectionState, Never> {
        get {
            return _receiverConnectionState.eraseToAnyPublisher()
        }
    }
    
    @Published public internal(set) var status: ConferenceStatus = .idle
    @Published public internal(set) var videoCodecs: [Codec] = defaultVideoCodecs
    @Published public internal(set) var audioCodecs: [Codec] = defaultAudioCodecs
    @Published public internal(set) var maxCameraSenderBitrate = defaultMaxCameraSenderBitrate
    @Published public internal(set) var isConferenceSyncing = true
    @Published public internal(set) var conferenceSyncStatuses = ConferenceSyncStatuses(streams: .idle, connections: .idle)
    public let streams = CurrentValueSubject<[Room_Streams_Public_Server_V1_Stream], Never>([])
    public let connections = CurrentValueSubject<[Room_Connections_Public_Server_V1_Connection], Never>([])
    @Published var activeSfuSubs: [SfuSub] = []
    @Published public internal(set) var membersWithMedia: [MemberWithMedia] = []
    @Published public internal(set) var receiveTrackInfos: [String:TrackInfo] = [:]
    @Published public internal(set) var currentSpeaker: Speaker? = nil
    @Published var remoteSpeakers: [Speaker] = []
    @Published var localSpeaker: Speaker? = nil
    @Published public internal(set) var speakers: [Speaker] = []
    public var speakerAudioLevelThreshold: Double = 0.025
    
    let streamPackets = PassthroughSubject<StreamPacket, Never>()
    let connectionPackets = PassthroughSubject<ConnectionPacket, Never>()
    
    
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
