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

struct RenegotiateResult {
    let failedAddSubscriptions: [Sfu_Public_Server_V1_StreamInfo]
    let succededAddRequests: [Sfu_Public_Server_V1_StreamInfo]
    let succededRemoveRequests: [Sfu_Public_Server_V1_StreamInfo]
}

internal class ReceiverPeerConnection: CorePeerConnection {
    override internal var logger: Logger {
        get {
            ReceiverPeerConnection._logger
        }
    }
    internal static let _logger = Logger(subsystem: "com.evemeta.zdk", category: String(describing: ReceiverPeerConnection.self))
    
    let device: DeviceModule
    let room: RoomModule
    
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
    
    init(websocket: _InternalWebSocketModule, device: DeviceModule, room: RoomModule, iceServers: [String] = defaultIceServers, data: ConferenceData){
        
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
//            try await self.connect()
            self.startSubscriptionManager()
//            self.setupTrackListeners()
        }
        
    }
    
    deinit {
        print("deinit-receiver")
    }
    
    private func handleStreamsPacket(_ packet: Sfu_Public_Server_V1_StreamsPacket) {
        self.onStreamsPacket.send(packet)
    }
    
    private func handleSubscriptionRTTPacket(_ packet: Sfu_Public_Server_V1_SubscriptionRTTPacket) {
        
    }
    
//    func renegotiate(addRequests: [Sfu_Public_Server_V1_StreamInfo], removeRequests: [Sfu_Public_Server_V1_StreamInfo]) async throws -> Sfu_Public_Server_V1_StreamsPacket {
//        return try await self.renegotiate(addRequests: addRequests, removeRequests: removeRequests).async()
//    }
    
    func renegotiate(addRequests: [Sfu_Public_Server_V1_StreamInfo], removeRequests: [Sfu_Public_Server_V1_StreamInfo]) -> Future<RenegotiateResult, Error> {
        return Future<RenegotiateResult, Error> { promise in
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
    
    func renegotiate(addRequests: [Sfu_Public_Server_V1_StreamInfo], removeRequests: [Sfu_Public_Server_V1_StreamInfo]) async throws -> RenegotiateResult {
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
            .timeout(.seconds(30), scheduler: self.serialQueue, customError: { return ReceiverError.RenegotiateTimeout})
            .first()
            .async()
        
        logger.debug("streams packet sent ->>>")
        try self.sendPacket(packet)
        
        let streamsPacket = try await streamsPacketAsync
        let remoteDescription = try RTCSessionDescription(data: streamsPacket.sdpAnswer.unzip()!)
        logger.debug("streams packet received <<<-")
        logger.debug("b: setRemoteDescription start")
        try await self.peerConnection.setRemoteDescription(remoteDescription)
        logger.debug("b: setRemoteDescription end")
        
        var failedAddSubscriptions = addRequests
        streamsPacket.addRequests.forEach { streamInfo in
            failedAddSubscriptions.removeAll { si in si.userID == streamInfo.userID && si.type == streamInfo.type }
        }
        
        return RenegotiateResult(failedAddSubscriptions: failedAddSubscriptions, succededAddRequests: streamsPacket.addRequests, succededRemoveRequests: streamsPacket.removalRequests)
    }
    
    override func close() {
        self.data.activeSfuSubs = []
        super.close()
    }
    
    override func onRTCStats(_ stats: RTCStatisticsReport) {
        super.onRTCStats(stats)
        var trackInfoMap: [String:TrackInfo] = [:]
        var remoteSpeakers: [Speaker] = []
        stats.statistics.forEach { (key: String, value: RTCStatistics) in
            if value.type != "inbound-rtp" {
                return
            }
            
            let mid = value.values["mid"]! as! String
            let ssrc = value.values["ssrc"]! as! Int
            let trackIdentifier = value.values["trackIdentifier"]! as! String
            let rtpKind = value.values["kind"]! as! String
            if rtpKind == "audio" {
                let totalAudioEnergy = value.values["totalAudioEnergy"]! as! Double
                let audioLevel = value.values["audioLevel"] as? Double
                trackInfoMap[trackIdentifier] = TrackInfo.audio(TrackInfo.Audio(mid: mid, ssrc: ssrc, trackIdentifier: trackIdentifier, totalAudioEnergy: totalAudioEnergy, audioLevel: audioLevel ?? 0))
                
                let x = self.usedTranscivers[.audio]!.first { (userId: String, transceivers: [RTCRtpTransceiver]) in
                    transceivers.first { transceiver in
                        transceiver.mid == mid
                    } != nil
                }
                remoteSpeakers.append(Speaker(userId: x!.key, audioLevel: audioLevel ?? 0, local: false))
            }else if rtpKind == "video" {
                let frameHeight = value.values["frameHeight"] as? Int
                let frameWidth = value.values["frameWidth"] as? Int
                let framesPerSecond = value.values["framesPerSecond"] as? Int
                let decoderImplementation = value.values["decoderImplementation"]! as! String
                let keyFramesDecoded = value.values["keyFramesDecoded"]! as! Int
                let powerEfficientDecoder = value.values["powerEfficientDecoder"] as? Int
                trackInfoMap[trackIdentifier] = TrackInfo.video(TrackInfo.Video(mid: mid, ssrc: ssrc, trackIdentifier: trackIdentifier, frameHeight: frameHeight ?? 0, frameWidth: frameWidth ?? 0, framesPerSecond: framesPerSecond ?? 0, decoderImplementation: decoderImplementation, keyFramesDecoded: keyFramesDecoded, powerEfficientDecoder: powerEfficientDecoder == 1))
            }
        }
        
        self.data.receiveTrackInfos = trackInfoMap
        self.data.remoteSpeakers = remoteSpeakers
    }
}
