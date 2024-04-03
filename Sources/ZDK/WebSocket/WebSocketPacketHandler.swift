//
//  WebSocketPacketHandler.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 13/12/2023.
//

import Foundation
import zdkpb
import SwiftProtobuf
import Combine

internal class WebSocketPacketHandler: PacketHandler {
    
    private let _packetTypes: [String:SwiftProtobuf.Message.Type] = {
        let types: [SwiftProtobuf.Message.Type] = [
            Room_Rooms_Public_Server_V1_EnterRoomPacket.self,
            Room_Rooms_Public_Server_V1_LeaveRoomPacket.self,
            Room_Members_Public_Server_V1_KickMemberPacket.self,
            Room_Rooms_Public_Server_V1_InvokeRoomActionPacket.self,
            Room_Connections_Public_Server_V1_CreateConnectionPacket.self,
            Sfu_Public_Server_V1_ConnectPacket.self,
            Sfu_Public_Server_V1_IceCandidatePacket.self,
            Room_Streams_Public_Server_V1_CreateStreamPacket.self,
            Room_Streams_Public_Server_V1_UpdateStreamPacket.self,
            Room_Streams_Public_Server_V1_DeleteStreamPacket.self,
            Room_Connections_Public_Server_V1_CreateConnectionPacket.self,
            Room_Connections_Public_Server_V1_UpdateConnectionPacket.self,
            Room_Connections_Public_Server_V1_DeleteConnectionPacket.self,
        ]
        
        return types.enumerated().reduce(into: [String: SwiftProtobuf.Message.Type]()) { $0[$1.element.protoMessageName] = $1.element }
    }()
    override var packetTypes: [String:SwiftProtobuf.Message.Type] {
        get {
            return _packetTypes
        }
    }
    
}
