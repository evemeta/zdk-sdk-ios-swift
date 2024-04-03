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

internal class SenderPeerConnection: CorePeerConnection {
    override internal var logger: Logger {
        get {
            SenderPeerConnection._logger
        }
    }
    internal static let _logger = Logger(subsystem: "com.evemeta.zdk", category: String(describing: SenderPeerConnection.self))
    
    internal let device: DeviceModule
    internal let cameraTransceiver: RTCRtpTransceiver
    internal let microphoneTransceiver: RTCRtpTransceiver
    internal let streamsService: StreamsService
    
    
    
    override internal var sfuType: Sfu_Public_Server_V1_SfuType {
        get {
            Sfu_Public_Server_V1_SfuType.gateway
        }
    }
    
    override internal var connectionState: CurrentValueSubject<RTCPeerConnectionState, Never> {
        get {
            data._senderConnectionState
        }
    }
    
    override internal var iceConnectionState: CurrentValueSubject<RTCIceConnectionState, Never> {
        get {
            data._senderICEConnectionState
        }
    }
    
    init(websocket: _InternalWebSocketModule, device: DeviceModule, iceServers: [String] = defaultIceServers, streamsService: StreamsService, data: ConferenceData){
        self.device = device
        self.streamsService = streamsService
        
        let peerConnection = createDefaultPeerConnection(device: device, iceServers: iceServers)
        let transceiverInit = RTCRtpTransceiverInit()
        transceiverInit.direction = .sendOnly
        self.cameraTransceiver = peerConnection.addTransceiver(of: .video, init: transceiverInit)!
        self.microphoneTransceiver = peerConnection.addTransceiver(of: .audio, init: transceiverInit)!
        
        
        self.cameraTransceiver.sender.parameters.encodings[0].maxBitrateBps = (data.maxCameraSenderBitrate) as NSNumber
        super.init(websocket: websocket, peerConnection: peerConnection, roomId: data.roomData.roomId!, data: data)
        [
            self.packetHandler.addPacketHandler(self.handleNoDataPacket),
            self.packetHandler.addPacketHandler(self.handleInputReadyPacket),
        ].forEach { $0.store(in: &cancellableSet) }
        
        Task{
//            try await self.connect()
            self.setupTrackListeners()
        }
        
    }
    
    
    override internal func createOffer(iceRestart: Bool = false) async -> RTCSessionDescription {
        let description = await super.createOffer(iceRestart: iceRestart)
        let sdp = parseSDP(sdp: description.sdp)
        sdp.addExt(type: "video", uri: "https://aomediacodec.github.io/av1-rtp-spec/#dependency-descriptor-rtp-header-extension")
        for t in sdp.transceivers {
            if t.type == "video" {
                t.setCodecs(self.data.videoCodecs)
            }else if t.type == "audio" {
                t.setCodecs(self.data.audioCodecs)
            }
        }
        
        return RTCSessionDescription(type: description.type, sdp: sdp.toSDP())
    }
    
    
    private func handleNoDataPacket(_ packet: Sfu_Public_Server_V1_NoDataPacket) {
        
    }
    
    private func handleInputReadyPacket(_ packet: Sfu_Public_Server_V1_LocalInputReadyPacket) {
        print("local input ready received: \(packet.streamType)")
    }
    
    
    override func onRTCStats(_ stats: RTCStatisticsReport) {
        super.onRTCStats(stats)
        stats.statistics.forEach { (key: String, value: RTCStatistics) in
            if value.type != "media-source" {
                return
            }
            
            let rtpKind = value.values["kind"]! as! String
            if rtpKind != "audio" {
                return
            }
            
            let audioLevel = value.values["audioLevel"] as? Double
            self.data.localSpeaker = Speaker(userId: self.data.userData.clientId!, audioLevel: audioLevel ?? 0, local: true)
        }
    }
    
}
