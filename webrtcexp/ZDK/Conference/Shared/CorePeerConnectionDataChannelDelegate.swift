//
//  CorePeerConnectionDataChannelDelegate.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 14/12/2023.
//

import Foundation
import WebRTC
import zdkpb

extension CorePeerConnection: RTCDataChannelDelegate {
    func dataChannelDidChangeState(_ dataChannel: RTCDataChannel) {
        log("\(dataChannel.label) '\(dataChannel.channelId)' dataChannel did change state: \(dataChannel.readyState)")
        self.communicationReady = self.serverDataChannel.readyState == .open && self.pingDataChannel.readyState == .open
    }
    
    func dataChannel(_ dataChannel: RTCDataChannel, didReceiveMessageWith buffer: RTCDataBuffer) {
        guard buffer.isBinary else {
            fatalError("only binary messages can be handeled")
        }
        
        do {
            let serverPacket = try Sfu_Public_Server_V1_Packet.init(serializedData: buffer.data)
            guard let packetTypeName = self.sfuPacketTypeActionNameMap[serverPacket.actionID] else {
                print("received unknown packet on \(dataChannel.label) with id \(serverPacket.actionID)")
                return
            }
            
            packetHandler.handleIncomingPacket(packetTypeName, serverPacket.data)
        } catch {
            fatalError("failed to handle sfu packet: \(error)")
        }
    }
}
