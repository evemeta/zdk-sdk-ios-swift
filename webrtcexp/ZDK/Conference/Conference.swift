//
//  Conference.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 30/11/2023.
//

import Foundation
import zdkpb


class Conference{
    private let websocket: _InternalWebSocket
    private var packetHandlers: [UnregisterPacketHandler] = []
    
    init(websocket: WebSocket) {
        print("Conference:init")
        self.websocket = (websocket as! _InternalWebSocket)
        packetHandlers += [
            self.websocket.addPacketHandler(self.handleRoomJoinPacket),
        ]
    }
    
    deinit {
        for unregisterHandler in packetHandlers {
            unregisterHandler()
        }
    }
    
    private func handleRoomJoinPacket(_ packet: Room_Rooms_Public_Server_V1_EnterRoomPacket){
        print("handleRoomJoinPacket")
        print(packet)
    }
    
}
