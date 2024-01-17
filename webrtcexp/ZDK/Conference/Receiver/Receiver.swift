//
//  Receiver.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 28/12/2023.
//

import Foundation
import WebRTC
import zdkpb
import DataCompression
import Combine

enum ReceiverError: Error {
    case RenegotiateTimeout
}

internal class ReceiverPeerConnection: CorePeerConnection {
    
    var activeSfuSubs: [SfuSub] = []
    var unusedTranscivers: [RTCRtpMediaType:[RTCRtpTransceiver]] = [
        .audio: [],
        .video: [],
    ]
    var usedTranscivers: [RTCRtpMediaType:[String:[RTCRtpTransceiver]]] = [
        .audio: [:],
        .video: [:],
    ]
    private let onStreamsPacket = PassthroughSubject<Sfu_Public_Server_V1_StreamsPacket, Never>()
    
    override internal var sfuType: Sfu_Public_Server_V1_SfuType {
        get {
            Sfu_Public_Server_V1_SfuType.router
        }
    }
    
    override internal var connectionState: CurrentValueSubject<RTCPeerConnectionState, Never> {
        get {
            data.receiverConnectionState
        }
    }
    
    override internal var iceConnectionState: CurrentValueSubject<RTCIceConnectionState, Never> {
        get {
            data.receiverICEConnectionState
        }
    }
    
    init(websocket: _InternalWebSocket, device: Device, iceServers: [String] = defaultIceServers, data: ConferenceData){
        
        let peerConnection = createDefaultPeerConnection(device: device, iceServers: iceServers)
        let transceiverInit = RTCRtpTransceiverInit()
        transceiverInit.direction = .recvOnly
        peerConnection.addTransceiver(of: .video, init: transceiverInit)
        super.init(websocket: websocket, peerConnection: peerConnection, roomId: data.roomId!, data: data)
        [
            self.packetHandler.addPacketHandler(self.handleStreamsPacket),
        ].forEach { $0.store(in: &cancellableSet) }
        
        Task{
            try await self.connect()
            
//            self.setupTrackListeners()
        }
        //peerConnection.statistics()
        
    }
    
    private func handleStreamsPacket(_ packet: Sfu_Public_Server_V1_StreamsPacket) {
        self.onStreamsPacket.send(packet)
    }
    
//    func renegotiate(addRequests: [Sfu_Public_Server_V1_StreamInfo], removeRequests: [Sfu_Public_Server_V1_StreamInfo]) async throws -> Sfu_Public_Server_V1_StreamsPacket {
//        return try await self.renegotiate(addRequests: addRequests, removeRequests: removeRequests).async()
//    }
    
    func renegotiate(addRequests: [Sfu_Public_Server_V1_StreamInfo], removeRequests: [Sfu_Public_Server_V1_StreamInfo]) async throws -> Sfu_Public_Server_V1_StreamsPacket {
        let sessionDescription = await self.createOffer()
        let packet = try Sfu_Public_Client_V1_StreamsPacket.with {
            $0.addRequests = addRequests
            $0.removalRequests = removeRequests
            $0.sdpOffer = try sessionDescription.serializeToJson().zip()!
        }
        try await self.peerConnection.setLocalDescription(sessionDescription)
        
        let streamsPacketFuture = Future<Sfu_Public_Server_V1_StreamsPacket, Never> { promise in
            self.onStreamsPacket.first().sink{ promise(.success($0)) }.store(in: &self.cancellableSet)
        }
        
        try self.sendPacket(packet)
        let streamsPacket = try await streamsPacketFuture
            .setFailureType(to: ReceiverError.self)
            .timeout(.seconds(30), scheduler: DispatchQueue.global(), customError: { return ReceiverError.RenegotiateTimeout})
            .first()
            .async()
        
        try await self.peerConnection.setRemoteDescription(try RTCSessionDescription(data: streamsPacket.sdpAnswer.unzip()!))
        return streamsPacket
    }
    
}
