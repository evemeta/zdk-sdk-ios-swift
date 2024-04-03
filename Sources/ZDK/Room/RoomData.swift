//
//  RoomData.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 24/01/2024.
//

import Foundation
import zdkpb
import Combine
import SwiftProtobuf

public enum RoomStatus: String {
    case idle = "idle"
    case loading = "loading"
    case ready = "ready"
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
    
    public let members = CurrentValueSubject<[Room_Members_Public_Server_V1_Member], Never>([])
    public let blockedMembersIds = CurrentValueSubject<[String], Never>([])
    public let chatId = CurrentValueSubject<String?, Never>(nil)
    @Published public internal(set) var roomId: String?
    @Published public internal(set) var status: RoomStatus = .idle
//    @Published public internal(set) var syncStatuses: RoomSyncStatuses = RoomSyncStatuses(room: .idle, members: .idle, restrictions: .idle)
    
    
    
    init(wsData: WebSocketData, userData: UserData) {
        self.wsData = wsData
        self.userData = userData
    }
}
