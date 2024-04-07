//
//  ConferenceData.swift
//  ZDK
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
public typealias RoomStream = Room_Streams_Public_Server_V1_Stream
public typealias RoomConnection = Room_Connections_Public_Server_V1_Connection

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
    /// Not connected with any room.
    case idle = "idle"
    /// Client is connected to a room, and we're trying to establish audio & video session.
    case loading = "loading"
    /// Client is connected to a room, and we've established audio & video session.
    case ready = "ready"
    /// Connection was interrupted, we're trying to recover. This status indicates that there is still data to work with but some of it might be out of date. In general it's good idea to signal to the user that connection was interupted.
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
    
    /// Status of the ConferenceModule.
    @Published public internal(set) var status: ConferenceStatus = .idle
    /// Selected video codecs, in order of preference.
    @Published public internal(set) var videoCodecs: [Codec] = defaultVideoCodecs
    /// Selected audio codecs, in order of preference.
    @Published public internal(set) var audioCodecs: [Codec] = defaultAudioCodecs
    /// Returns current max bitrate for camera.
    @Published public internal(set) var maxCameraSenderBitrate = defaultMaxCameraSenderBitrate
    /// If the current status of the module is `.loading` or `.reloading` value is equal to `true`
    @Published public internal(set) var isConferenceSyncing = false
    /// Individual statuses to check whether RoomStreams or RoomConnections are being updated.
    @Published public internal(set) var conferenceSyncStatuses = ConferenceSyncStatuses(streams: .idle, connections: .idle)
    /// Returns [MemberWithMedia] which combines data from Room Members and Video&Audio information about the member.
    @Published public internal(set) var membersWithMedia: [MemberWithMedia] = []
    /// Additional details for all incoming tracks.
    @Published public internal(set) var receiveTrackInfos: [String:TrackInfo] = [:]
    /// Returns the currently speaking user or nil if no user met the `speakerAudioLevelThreshold` criteria.
    @Published public internal(set) var currentSpeaker: Speaker? = nil
    /// List of all audio tracks with their `audioLevel` allowing the implementator to implement speaker/s indication in the UI.
    @Published public internal(set) var speakers: [Speaker] = []
    /// Minimal threshold value for audio to consider it as "Active".
    @Published public var speakerAudioLevelThreshold: Double = 0.025
    
    @Published var streams: [RoomStream] = []
    @Published var connections: [RoomConnection] = []
    @Published var remoteSpeakers: [Speaker] = []
    @Published var localSpeaker: Speaker? = nil
    @Published var activeSfuSubs: [SfuSub] = []
    let streamPackets = PassthroughSubject<StreamPacket, Never>()
    let connectionPackets = PassthroughSubject<ConnectionPacket, Never>()
    
    
    init(userData: UserData, roomData: RoomData) {
        self.userData = userData
        self.roomData = roomData
    }
    
    func getClientStream(_ kind: StreamKind) -> RoomStream? {
        return self.streams.first { stream in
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
