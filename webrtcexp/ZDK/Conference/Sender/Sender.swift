//
//  Sender.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 04/12/2023.
//

import Foundation
import WebRTC
import zdkpb
import DataCompression
import Combine
import os

private let defaultVideoCodecs = [Codec.VP9, Codec.VP8, Codec.AV1]
private let defaultAudioCodecs = [Codec.OPUS]

internal class SenderPeerConnection: CorePeerConnection {
    override internal var logger: Logger {
        get {
            SenderPeerConnection._logger
        }
    }
    internal static let _logger = Logger(subsystem: "com.evemeta.zdk", category: String(describing: SenderPeerConnection.self))
    
    internal let device: Device
    internal let cameraTransceiver: RTCRtpTransceiver
    internal let microphoneTransceiver: RTCRtpTransceiver
    internal let streamsService: StreamsService
    
    private let videoCodecs: [Codec]
    private let audioCodecs: [Codec]
    
    override internal var sfuType: Sfu_Public_Server_V1_SfuType {
        get {
            Sfu_Public_Server_V1_SfuType.gateway
        }
    }
    
    override internal var connectionState: CurrentValueSubject<RTCPeerConnectionState, Never> {
        get {
            data.senderConnectionState
        }
    }
    
    override internal var iceConnectionState: CurrentValueSubject<RTCIceConnectionState, Never> {
        get {
            data.senderICEConnectionState
        }
    }
    
    init(websocket: _InternalWebSocket, device: Device, iceServers: [String] = defaultIceServers, videoCodecs: [Codec] = defaultVideoCodecs, audioCodecs: [Codec] = defaultAudioCodecs, streamsService: StreamsService, data: ConferenceData){
        self.device = device
        self.videoCodecs = videoCodecs
        self.audioCodecs = audioCodecs
        self.streamsService = streamsService
        
        let peerConnection = createDefaultPeerConnection(device: device, iceServers: iceServers)
        let transceiverInit = RTCRtpTransceiverInit()
        transceiverInit.direction = .sendOnly
        self.cameraTransceiver = peerConnection.addTransceiver(of: .video, init: transceiverInit)!
        self.microphoneTransceiver = peerConnection.addTransceiver(of: .audio, init: transceiverInit)!
        
        super.init(websocket: websocket, peerConnection: peerConnection, roomId: data.roomData.roomId!, data: data)
        [
            self.packetHandler.addPacketHandler(self.handleNoDataPacket),
            self.packetHandler.addPacketHandler(self.handleInputReadyPacket),
        ].forEach { $0.store(in: &cancellableSet) }
        
        Task{
            try await self.connect()
            self.setupTrackListeners()
        }
        
    }
    
    
    override internal func createOffer(iceRestart: Bool = false) async -> RTCSessionDescription {
        let description = await super.createOffer(iceRestart: iceRestart)
        let sdp = parseSDP(sdp: description.sdp)
        sdp.addExt(type: "video", uri: "https://aomediacodec.github.io/av1-rtp-spec/#dependency-descriptor-rtp-header-extension")
        for t in sdp.transceivers {
            if t.type == "video" {
                t.setCodecs(self.videoCodecs)
            }else if t.type == "audio" {
                t.setCodecs(self.audioCodecs)
            }
        }
        
        return RTCSessionDescription(type: description.type, sdp: sdp.toSDP())
    }
    
    private func handleNoDataPacket(_ packet: Sfu_Public_Server_V1_NoDataPacket) {
        
    }
    
    private func handleInputReadyPacket(_ packet: Sfu_Public_Server_V1_LocalInputReadyPacket) {
        print("local input ready received: \(packet.streamType)")
    }
    
}
