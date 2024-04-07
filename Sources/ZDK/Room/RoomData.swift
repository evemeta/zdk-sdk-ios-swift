//
//  RoomData.swift
//  ZDK
//
//  Created by Patryk Rogalski on 24/01/2024.
//

import Foundation
import zdkpb
import Combine
import SwiftProtobuf

public typealias RoomMember = Room_Members_Public_Server_V1_Member

public enum RoomStatus: String {
    /// Not connected to any room.
    case idle = "idle"
    /// Trying to connect to selected room.
    case loading = "loading"
    /// Connected and data about the room and its members are available.
    case ready = "ready"
    /// because of connection lost, the room state can be temporarily desynchronized, this state appear after we are trying to synchronize all the data again. You can still show the user the whole room UI based on old data, but you can inform them that we are 'reloading' it and soon user will be fully connected.
    case reloading = "reloading"
}

public struct RoomSyncStatuses {
    let room: SyncStatus
    let members: SyncStatus
    let restrictions: SyncStatus
}

public struct CustomRoomPacket {
    let userId: String
    let name: String
    let data: Dictionary<String, String>
}

public class RoomData: DataRepository {
    let wsData: WebSocketData
    let userData: UserData
    
    /// Gives access to list of members in the room. If the client did not enter any room, empty list will be returned.
    @Published public internal(set) var members: [RoomMember] = []
    
    @Published public internal(set) var blockedMembersIds: [String] = []
    
    /// Gives access to chatId associated with the room. If the client did not enter any room, nil will be returned.
    @Published public internal(set) var chatId: String?
    
    /// Gives access to roomId of the current room. If the client did not enter any room, nil will be returned.
    @Published public internal(set) var roomId: String?
    
    /// Returns current status fot the RoomModule
    @Published public internal(set) var status: RoomStatus = .idle {
        didSet {
            self.isSyncing = status == .loading || status == .reloading
        }
    }
    
    /// This value give you information if some of the data are incorrect in the state, and we are fixing it. The state might be inaccurate at the moment for example a missing member. It happens after connecting or reloading. When fetching room state will be interrupted by a websocket packet.
    @Published public internal(set) var isSyncing: Bool = false
    
    /// The `capacity` indicates the maximum number of users allowed in a room. If the value is set to `-1` there is no limit.
    @Published public internal(set) var capacity: Int = -1
//    @Published public internal(set) var syncStatuses: RoomSyncStatuses = RoomSyncStatuses(room: .idle, members: .idle, restrictions: .idle)
    
    
    
    init(wsData: WebSocketData, userData: UserData) {
        self.wsData = wsData
        self.userData = userData
    }
}
