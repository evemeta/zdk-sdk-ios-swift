//
//  Conference.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 30/11/2023.
//

import Foundation
import zdkpb
import WebKit
import Combine
import os

class Conference : Module<ConferenceEvents> {
    private static let logger = Logger(subsystem: "com.evemeta.zdk", category: String(describing: Conference.self))
    private let serialQueue = DispatchQueue(label: "serial")
    private let concurrentQueue = DispatchQueue(label: "concurrent", attributes: [.concurrent])
    
    let data: ConferenceData
    private let websocket: _InternalWebSocket
    private let device: Device
    private let room: Room
    private let user: User
    private var webviewBridge: WebViewConferenceProxyBridgeHandler?
    
    private let streamsService: StreamsService
    
    
    init(core: Core, websocket: WebSocket, device: Device, user: User, room: Room) {
        Conference.logger.debug("init")
        self.websocket = (websocket as! _InternalWebSocket)
        self.device = device
        self.user = user
        self.room = room
        self.streamsService = StreamsService(config: core.serviceConfiguration)
        self.data = ConferenceData(userData: self.user.data, roomData: self.room.data)
        super.init()
        [
            self.websocket.addPacketHandler(self.handleRoomJoinPacket),
            self.websocket.addPacketHandler(self.handleRoomLeavePacket),
            self.websocket.addPacketHandler(self.handleSfuConnectPacket),
            self.websocket.addPacketHandler(self.handleSfuIceCandidatePacket),
        ].forEach { $0.store(in: &cancellableSet) }
        
        self.webviewBridge = WebViewConferenceProxyBridgeHandler(webview: (core as! WebViewCore).webview, data: self.data)
    }
    
    deinit {
        Conference.logger.debug("deinit")
        for cancel in cancellableSet {
            cancel.cancel()
        }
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
        if self.data.receiver == nil {
            self.concurrentQueue.async {
                self.data.receiver = ReceiverPeerConnection(websocket: self.websocket, device: self.device, room: self.room, data: self.data)
            }
            
        }
        
//        if self.data.sender == nil {
//            self.concurrentQueue.async {
//                self.data.sender = SenderPeerConnection(websocket: self.websocket, device: self.device, streamsService: self.streamsService, data: self.data)
//            }
//        }
        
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


