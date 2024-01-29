//
//  CorePacketHandler.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 14/12/2023.
//

import Foundation
import zdkpb
import SwiftProtobuf
import Combine

internal class CorePacketHandler: PacketHandler {
    
    private let _packetTypes: [String:SwiftProtobuf.Message.Type] = {
        let types: [SwiftProtobuf.Message.Type] = [
            Sfu_Public_Client_V1_DisconnectPacket.self,
            Sfu_Public_Server_V1_DisconnectedPacket.self,
            Sfu_Public_Client_V1_StreamsPacket.self,
            Sfu_Public_Server_V1_StreamsPacket.self,
            Sfu_Public_Server_V1_UnsupportedActionPacket.self,
            Sfu_Public_Server_V1_MigrationRequiredPacket.self,
            Sfu_Public_Server_V1_VideoCodecChangeRequiredPacket.self,
            Sfu_Public_Server_V1_PingPacket.self,
            Sfu_Public_Client_V1_PongPacket.self,
            Sfu_Public_Server_V1_LocalInputReadyPacket.self,
            Sfu_Public_Server_V1_NoDataPacket.self,
            Sfu_Public_Server_V1_SubscriptionRTTPacket.self,
        ]
        
        return types.enumerated().reduce(into: [String: SwiftProtobuf.Message.Type]()) { $0[$1.element.protoMessageName] = $1.element }
    }()
    override var packetTypes: [String:SwiftProtobuf.Message.Type] {
        get {
            return _packetTypes
        }
    }
    
}
