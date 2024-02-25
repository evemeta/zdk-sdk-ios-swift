//
//  CorePeerConnection.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 13/12/2023.
//

import Foundation
import WebRTC
import zdkpb
import DataCompression
import Combine
import SwiftProtobuf
import os

internal let defaultIceServers = ["stun:stun.l.google.com:19302"]

func createDefaultPeerConnection(device: Device, iceServers: [String]) -> RTCPeerConnection {
    let config = RTCConfiguration()
    config.iceServers = [RTCIceServer(urlStrings: iceServers)]
    config.sdpSemantics = .unifiedPlan
    config.continualGatheringPolicy = .gatherContinually
    config.offerExtmapAllowMixed = true
    config.tcpCandidatePolicy = .disabled
    let constraints = RTCMediaConstraints(mandatoryConstraints: nil,
                                          optionalConstraints: ["DtlsSrtpKeyAgreement":kRTCMediaConstraintsValueTrue])
    
    guard let peerConnection = device.data.factory.peerConnection(with: config, constraints: constraints, delegate: nil) else {
        fatalError("Could not create new PeerConnection")
    }
    
    return peerConnection
}

enum DataChannelError: Error {
    case notOpen(dataChannelName: String, state: RTCDataChannelState)
    case cannotSend(dataChannelName: String)
}

class CorePeerConnection: NSObject {
    
    internal var logger: Logger {
        get {
            fatalError("unimplemented logger")
        }
    }
    
    var cancellableSet: Set<AnyCancellable> = []
    let serialQueue = DispatchQueue(label: "serial")
    let concurrentQueue = DispatchQueue(label: "concurrent", qos: .default, attributes: [.concurrent])
    let packetHandler = CorePacketHandler()
    
    let websocket: _InternalWebSocket
    let data: ConferenceData
    let peerConnection: RTCPeerConnection
    let serverDataChannel: RTCDataChannel
    let pingDataChannel: RTCDataChannel
    @Published var communicationReady: Bool = false
    let roomId: String
    
    
    @Published private var hasRemoteOffer = false
    private let iceCandidates = PassthroughSubject<RTCIceCandidate, Never>()
    var sfuPacketTypeActionNameMap: [Int32:String] = [:]
    var sfuPacketTypeNameActionMap: [String:Int32] = [:]
    @Published private var remoteCandidateStat: RTCStatistics?
    @Published private var localCandidateStat: RTCStatistics?
    private var statsTimer: Timer?
    
    internal var sfuType: Sfu_Public_Server_V1_SfuType {
        get {
            Sfu_Public_Server_V1_SfuType.unknown
        }
    }
    
    internal var connectionState: CurrentValueSubject<RTCPeerConnectionState, Never> {
        get {
            fatalError("connectionState not implemented")
        }
    }
    
    internal var iceConnectionState: CurrentValueSubject<RTCIceConnectionState, Never> {
        get {
            fatalError("iceConnectionState not implemented")
        }
    }
    
    init(websocket: _InternalWebSocket, peerConnection: RTCPeerConnection, roomId: String, data: ConferenceData) {
        self.websocket = websocket
        self.peerConnection = peerConnection
        self.roomId = roomId
        self.data = data
        let serverDataChannelConfiguration = RTCDataChannelConfiguration()
        serverDataChannelConfiguration.isNegotiated = true
        serverDataChannelConfiguration.channelId = 0
        let pingPongDataChannelConfiguration = RTCDataChannelConfiguration()
        pingPongDataChannelConfiguration.isNegotiated = true
        pingPongDataChannelConfiguration.channelId = 1
        self.serverDataChannel = self.peerConnection.dataChannel(forLabel: "server", configuration: serverDataChannelConfiguration)!
        self.pingDataChannel = self.peerConnection.dataChannel(forLabel: "pingpong", configuration: pingPongDataChannelConfiguration)!
        
        super.init()
        self.peerConnection.delegate = self
        self.serverDataChannel.delegate = self
        self.pingDataChannel.delegate = self
        
        Publishers.CombineLatest(
            $hasRemoteOffer.filter({ hasRemoteOffer in hasRemoteOffer == true }),
            iceCandidates.buffer(size: .max, prefetch: .byRequest, whenFull: .dropOldest)
        )
        .map({$1})
        .removeDuplicates()
        .sink { candidate in
            self.serialQueue.async {
                Task {
                    do {
                        try await self.peerConnection.add(candidate)
                    }catch{
                        fatalError("failed to add icecandidate to peerconnection: \(error)")
                    }
                }
            }
        }
        .store(in: &self.cancellableSet)
        
        [
            self.packetHandler.addPacketHandler(self.handlePingPacket),
        ].forEach { $0.store(in: &cancellableSet) }
        self.statsTimer = initStatsTimer()
    }
    
    deinit {
        self.logger.debug("deinit")
    }
    
    private func initStatsTimer() -> Timer {
        return Timer.scheduledTimer(withTimeInterval: 5, repeats: true) { timer in
            Task{
                let stats = await self.peerConnection.statistics()
                guard let transportStat = stats.statistics["T01"] else {
                    return
                }
                
                let selectedCandidatePairId = transportStat.values["selectedCandidatePairId"]! as! String
                guard let selectedCandidatePairStat = stats.statistics[selectedCandidatePairId] else {
                    return
                }
                
                let selectedCandidatePairState = selectedCandidatePairStat.values["state"]! as! String
                let selectedCandidatePairRemoteCandidateId = selectedCandidatePairStat.values["remoteCandidateId"]! as! String
                let selectedCandidatePairLocalCandidateId = selectedCandidatePairStat.values["localCandidateId"]! as! String
                
                guard let remoteCandidateStat = stats.statistics[selectedCandidatePairRemoteCandidateId] else {
                    return
                }
                
                guard let localCandidateStat = stats.statistics[selectedCandidatePairLocalCandidateId] else {
                    return
                }
                
                self.remoteCandidateStat = remoteCandidateStat
                self.localCandidateStat = localCandidateStat
                //                self.log("Remote: \(remoteCandidateStat.values)")
                //                self.log("Local: \(localCandidateStat.values)")
                //                stats.statistics.forEach { (key: String, value: RTCStatistics) in
                //                    self.log("========")
                //                    self.log(key)
                //                    self.log("\(value.values)")
                //                }
            }
        }
    }
    
    internal func connect(iceRestart: Bool = false) async throws {
        try await Future<Void, Error>{promise in
            self.serialQueue.async {
                Task{
                    do {
                        let sessionDescription = await self.createOffer()
                        let packet = try Sfu_Public_Client_V1_ConnectPacket.with {
                            $0.offer = try Sfu_Public_Client_V1_Offer.with {
                                $0.sfuType = self.sfuType
                                $0.clientType = .iOs
                                $0.protocolVersion = .protocolVersion111
                                $0.options = createSfuOptions(iceRestart: iceRestart)
                                $0.sdp = try sessionDescription.serializeToJson().zip()!
                            }
                        }
                        
                        try await self.peerConnection.setLocalDescription(sessionDescription)
                        try await self.websocket.sendPacket(packet, waitForAcknowledgePacket: true)
                        promise(.success(()))
                    } catch {
                        promise(.failure(error))
                    }
                }
            }
        }.value
    }
    
    internal func onRemoteIceCandidate(icecandidate: Sfu_Public_Server_V1_IceCandidate){
        self.serialQueue.async {
            Task{
                do {
                    let candidate = try JSONDecoder().decode(IceCandidate.self, from: icecandidate.candidate)
                    self.iceCandidates.send(candidate.rtcIceCandidate)
                }catch{
                    fatalError("failed to handle ice candidate: \(error)")
                }
            }
        }
    }
    
    internal func onRemoteOffer(offer: Sfu_Public_Server_V1_Offer){
        self.serialQueue.async {
            Task{
                do{
                    self.logger.debug("onRemoteOffer")
                    self.sfuPacketTypeActionNameMap = offer.packetTypes
                    self.sfuPacketTypeNameActionMap = Dictionary(uniqueKeysWithValues: offer.packetTypes.map({ ($0.value, $0.key)}))
                    self.logger.debug("b: setRemoteDescription start")
                    try await self.peerConnection.setRemoteDescription(try RTCSessionDescription(data: offer.sdp.unzip()!))
                    self.logger.debug("b: setRemoteDescription end")
                    self.hasRemoteOffer = true
                }catch{
                    fatalError("failed to set remote description")
                }
            }
        }
    }
    
    internal func createOffer(iceRestart: Bool = false) async -> RTCSessionDescription {
        do {
            let constraints = RTCMediaConstraints(mandatoryConstraints: nil, optionalConstraints: nil)
            let description = try await self.peerConnection.offer(for: constraints)
            return description
        }catch {
            fatalError("Failed to create/set sdp offer: \(error)")
        }
    }
    
    func sendPacket<T : SwiftProtobuf.Message>(_ packet: T, dataChannelName: String = "server") throws {
        let dataChannel = dataChannelName == "server" ? self.serverDataChannel : self.pingDataChannel
        if dataChannel.readyState != .open {
            throw DataChannelError.notOpen(dataChannelName: dataChannelName, state: dataChannel.readyState)
        }
        
        let packet = try Sfu_Public_Client_V1_Packet.with {
            $0.actionID = self.sfuPacketTypeNameActionMap[T.protoMessageName]!
            $0.data = try packet.serializedData()
        }
        
        if !dataChannel.sendData(RTCDataBuffer(data: try packet.serializedData(), isBinary: true)) {
            throw DataChannelError.cannotSend(dataChannelName: dataChannelName)
        }
    }
    
    func close(){
        try? self.sendPacket(Sfu_Public_Client_V1_DisconnectPacket())
        self.statsTimer?.invalidate()
        self.peerConnection.close()
        
        for cancel in cancellableSet {
            cancel.cancel()
        }
        cancellableSet.removeAll()
    }
    
    func log(_ msg: String){
        self.logger.debug("[\(self.sfuType.rawValue)]: \(msg)")
    }
    
}

internal func createSfuOptions(exchangeCandidatesAsync: Bool = true, iceRestart: Bool = false, useCompression: Bool = true, useProto: Bool = true, useTcp: Bool = false) -> Sfu_Public_Client_V1_SfuConnectionOptions {
    return Sfu_Public_Client_V1_SfuConnectionOptions.with{
        $0.exchangeCandidatesAsync = exchangeCandidatesAsync
        $0.iceRestart = iceRestart
        $0.useCompression = useCompression
        $0.useProto = useProto
        $0.mcuEmbedLayoutInFrames = false
        $0.useTcp = useTcp
    }
}
