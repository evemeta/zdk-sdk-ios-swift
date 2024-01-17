//
//  CorePeerConnectionHandlers.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 14/12/2023.
//

import Foundation
import zdkpb

extension CorePeerConnection {
    func handlePingPacket(_ packet: Sfu_Public_Server_V1_PingPacket){
        do {
            let pongPacket = Sfu_Public_Client_V1_PongPacket.with {
                $0.serverTimestamp = packet.timestamp
            }
            
//            log("pong send")
            try self.sendPacket(pongPacket, dataChannelName: "pingpong")
        } catch{
            print("failed to handle Ping packet: \(error)")
        }
    }
}
