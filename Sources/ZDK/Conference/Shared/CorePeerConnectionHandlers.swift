//
//  CorePeerConnectionHandlers.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 14/12/2023.
//

import Foundation
import zdkpb
import Combine

extension CorePeerConnection {
    func setupHandlers() {
        [
            self.packetHandler.addPacketHandler(self.handlePingPacket),
        ].forEach { $0.store(in: &cancellableSet) }
    }
    
    private func handlePingPacket(_ packet: Sfu_Public_Server_V1_PingPacket){
        do {
            let pongPacket = Sfu_Public_Client_V1_PongPacket.with {
                $0.serverTimestamp = packet.timestamp
            }
            
            try self.sendPacket(pongPacket, dataChannelName: "pingpong")
        } catch{
            self.logger.error("failed to handle Ping packet: \(error)")
        }
    }
}
