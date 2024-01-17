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


class Conference{
    private let serialQueue = DispatchQueue(label: "serial")
    private let concurrentQueue = DispatchQueue(label: "concurrent", attributes: [.concurrent])
    
    let data: ConferenceData
    private let websocket: _InternalWebSocket
    private let device: Device
    private var webviewBridge: WebViewConferenceProxyBridgeHandler?
    
    private let streamsService: StreamsService
    private var sender: SenderPeerConnection? = nil
    private var receiver: ReceiverPeerConnection? = nil
    
    private var cancellableSet: Set<AnyCancellable> = []
    
    
    init(websocket: WebSocket, device: Device) {
        print("Conference:init")
        self.websocket = (websocket as! _InternalWebSocket)
        self.device = device
        self.streamsService = StreamsService(config: self.websocket.serviceConfiguration)
        self.data = ConferenceData(clientId: self.websocket.data.clientId)
        [
            self.websocket.addPacketHandler(self.handleRoomJoinPacket),
            self.websocket.addPacketHandler(self.handleSfuConnectPacket),
            self.websocket.addPacketHandler(self.handleSfuIceCandidatePacket),
        ].forEach { $0.store(in: &cancellableSet) }
        
        self.websocket.addOnWebViewAttachListener(self.onWebViewAttach)
//        self.data.streams.sink { receiveValue in
//                print("streams values: \(receiveValue)")
//        }.store(in: &cancellableSet)
    }
    
    deinit {
        print("Conference:deinit")
        for cancel in cancellableSet {
            cancel.cancel()
        }
    }
    
    private func onWebViewAttach(_ webview: WKWebView){
        self.webviewBridge = WebViewConferenceProxyBridgeHandler(webview: webview, data: self.data)
    }
    
    private func handleSfuIceCandidatePacket(_ packet: Sfu_Public_Server_V1_IceCandidatePacket) {
        let pc: CorePeerConnection? = packet.iceCandidate.sfuType == .gateway ? self.sender : self.receiver
        pc?.onRemoteIceCandidate(icecandidate: packet.iceCandidate)
    }
    
    private func handleSfuConnectPacket(_ packet: Sfu_Public_Server_V1_ConnectPacket) {
        let pc: CorePeerConnection? = packet.offer.sfuType == .gateway ? self.sender : self.receiver
        pc?.onRemoteOffer(offer: packet.offer)
    }
    
    private func handleRoomJoinPacket(_ packet: Room_Rooms_Public_Server_V1_EnterRoomPacket){
        print("handleRoomJoinPacket")
        self.data.roomId = packet.member.roomID
        print(packet)
        if receiver == nil {
            concurrentQueue.async {
                self.receiver = ReceiverPeerConnection(websocket: self.websocket, device: self.device, data: self.data)
            }
            
        }
        
        if sender == nil {
            concurrentQueue.async {
                self.sender = SenderPeerConnection(websocket: self.websocket, device: self.device, streamsService: self.streamsService, data: self.data)
            }
        }
        
    }
    
}


