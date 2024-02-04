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
import os

enum ReceiverError: Error {
    case RenegotiateTimeout
}

internal class ReceiverPeerConnection: CorePeerConnection {
    override internal var logger: Logger {
        get {
            ReceiverPeerConnection._logger
        }
    }
    internal static let _logger = Logger(subsystem: "com.evemeta.zdk", category: String(describing: ReceiverPeerConnection.self))
    
    let device: Device
    let room: Room
    @Published var activeSfuSubs: [SfuSub] = []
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
    
    init(websocket: _InternalWebSocket, device: Device, room: Room, iceServers: [String] = defaultIceServers, data: ConferenceData){
        
        let peerConnection = createDefaultPeerConnection(device: device, iceServers: iceServers)
        let transceiverInit = RTCRtpTransceiverInit()
        transceiverInit.direction = .recvOnly
        peerConnection.addTransceiver(of: .video, init: transceiverInit)
        self.device = device
        self.room = room
        super.init(websocket: websocket, peerConnection: peerConnection, roomId: data.roomData.roomId!, data: data)
        [
            self.packetHandler.addPacketHandler(self.handleStreamsPacket),
            self.packetHandler.addPacketHandler(self.handleSubscriptionRTTPacket),
        ].forEach { $0.store(in: &cancellableSet) }
        
        Task{
            try await self.connect()
            self.startSubscriptionManager()
            self.startTrackManager()
//            self.setupTrackListeners()
        }
        //peerConnection.statistics()
        
    }
    
    private func handleStreamsPacket(_ packet: Sfu_Public_Server_V1_StreamsPacket) {
        self.onStreamsPacket.send(packet)
    }
    
    private func handleSubscriptionRTTPacket(_ packet: Sfu_Public_Server_V1_SubscriptionRTTPacket) {
        
    }
    
//    func renegotiate(addRequests: [Sfu_Public_Server_V1_StreamInfo], removeRequests: [Sfu_Public_Server_V1_StreamInfo]) async throws -> Sfu_Public_Server_V1_StreamsPacket {
//        return try await self.renegotiate(addRequests: addRequests, removeRequests: removeRequests).async()
//    }
    
    func renegotiate(addRequests: [Sfu_Public_Server_V1_StreamInfo], removeRequests: [Sfu_Public_Server_V1_StreamInfo]) -> Future<Sfu_Public_Server_V1_StreamsPacket, Error> {
        return Future<Sfu_Public_Server_V1_StreamsPacket, Error> { promise in
            Task{
                do {
                    self.logger.debug("renegotiate trying")
                    let result = try await self.renegotiate(addRequests: addRequests, removeRequests: removeRequests)
                    self.logger.debug("renegotiate result")
                    promise(.success(result))
                    self.logger.debug("renegotiate complete")
                }catch{
                    self.logger.debug("renegotiate failed: \(error)")
                    promise(.failure(error))
                }
            }
        }
    }
    
    func renegotiate(addRequests: [Sfu_Public_Server_V1_StreamInfo], removeRequests: [Sfu_Public_Server_V1_StreamInfo]) async throws -> Sfu_Public_Server_V1_StreamsPacket {
        let sessionDescription = await self.createOffer()
        try await self.peerConnection.setLocalDescription(sessionDescription)
        let packet = try Sfu_Public_Client_V1_StreamsPacket.with {
            $0.addRequests = addRequests.map({ streamInfo in
                var streamInfo = streamInfo
                if streamInfo.mid == "" {
                    streamInfo.mid = usedTranscivers[streamInfo.type == .camera ? .video : .audio]![streamInfo.userID]!.first!.mid
                }
                
                return streamInfo
            })
            $0.removalRequests = removeRequests
            $0.sdpOffer = try sessionDescription.serializeToJson().zip()!
        }
        
        
        async let streamsPacketAsync = self.onStreamsPacket
            .setFailureType(to: ReceiverError.self)
            .timeout(.seconds(30), scheduler: self.concurrentQueue, customError: { return ReceiverError.RenegotiateTimeout})
            .first()
            .async()
        
//        let streamsPacketFuture = Future<Sfu_Public_Server_V1_StreamsPacket, Never> { promise in
//            self.onStreamsPacket.first().sink{
//                promise(.success($0))
//                print("streamsPacketFuture success!!!!")
//            }.store(in: &self.cancellableSet)
//        }
        
        logger.debug("streams packet sent ->>>")
        try self.sendPacket(packet)
//        let streamsPacket = try await streamsPacketFuture
//            .receive(on: self.concurrentQueue)
//            .print("renegotiate")
//            .setFailureType(to: ReceiverError.self)
//            .timeout(.seconds(30), scheduler: self.concurrentQueue, customError: { return ReceiverError.RenegotiateTimeout})
//            .async()
        
        let streamsPacket = try await streamsPacketAsync
        let remoteDescription = try RTCSessionDescription(data: streamsPacket.sdpAnswer.unzip()!)
        logger.debug("streams packet received <<<-")
        logger.debug("b: setRemoteDescription start")
        try await self.peerConnection.setRemoteDescription(remoteDescription)
        logger.debug("b: setRemoteDescription end")
        return streamsPacket
    }
    
}
