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
        self.concurrentQueue.async {
            Task {
                try await withThrowingTaskGroup(of: (Void).self) { group in
                    if self.data.receiver == nil {
                        let receiver = ReceiverPeerConnection(websocket: self.websocket, device: self.device, room: self.room, data: self.data)
                        self.data.receiver = receiver
                        group.addTask {
                            try await receiver.connect()
                            return
                        }
                    }
                    
                    if self.data.sender == nil {
//                        let sender = SenderPeerConnection(websocket: self.websocket, device: self.device, streamsService: self.streamsService, data: self.data)
//                        self.data.sender = sender
//                        group.addTask {
//                            try await sender.connect()
//                            return
//                        }
                    }
                    
                    for try await (_) in group {}
                    
                }
                
            }
        }
        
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
}
