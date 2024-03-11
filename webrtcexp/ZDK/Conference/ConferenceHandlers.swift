//
//  ConferenceHandlers.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 23/02/2024.
//

import Foundation
import zdkpb

extension _Conference {
    func setupHandlers(){
        [
            self.websocket.addPacketHandler(self.handleSfuIceCandidatePacket),
            self.websocket.addPacketHandler(self.handleSfuConnectPacket),
            self.websocket.addPacketHandler(self.handleRoomJoinPacket),
            self.websocket.addPacketHandler(self.handleRoomLeavePacket),
            self.websocket.addPacketHandler(self.handleRoomStreamCreatePacket),
            self.websocket.addPacketHandler(self.handleRoomStreamUpdatePacket),
            self.websocket.addPacketHandler(self.handleRoomStreamDeletePacket),
        ].forEach { $0.store(in: &cancellableSet) }
    }
    
    private func handleSfuIceCandidatePacket(_ packet: Sfu_Public_Server_V1_IceCandidatePacket) {
        let pc: CorePeerConnection? = packet.iceCandidate.sfuType == .gateway ? self.data.sender : self.data.receiver
        pc?.onRemoteIceCandidate(icecandidate: packet.iceCandidate)
    }
    
    private func handleSfuConnectPacket(_ packet: Sfu_Public_Server_V1_ConnectPacket) {
        let pc: CorePeerConnection? = packet.offer.sfuType == .gateway ? self.data.sender : self.data.receiver
        pc?.onRemoteOffer(offer: packet.offer)
    }
    
    private func handleRoomJoinPacket(_ packet: Room_Rooms_Public_Server_V1_EnterRoomPacket){
        //(self.actions as! _ConferenceActions).connect()
    }
    
    private func handleRoomLeavePacket(_ packet: Room_Rooms_Public_Server_V1_LeaveRoomPacket){
        if let receiver = self.data.receiver {
            receiver.close()
            self.data.receiver = nil
        }
        
        if let sender = self.data.sender {
            sender.close()
            self.data.sender = nil
        }

        
    }
    
    private func handleRoomStreamCreatePacket(_ packet: Room_Streams_Public_Server_V1_CreateStreamPacket){
        self.data.streamPackets.send(packet)
    }
    
    private func handleRoomStreamUpdatePacket(_ packet: Room_Streams_Public_Server_V1_UpdateStreamPacket){
        self.data.streamPackets.send(packet)
    }
    
    private func handleRoomStreamDeletePacket(_ packet: Room_Streams_Public_Server_V1_DeleteStreamPacket){
        self.data.streamPackets.send(packet)
    }
}
