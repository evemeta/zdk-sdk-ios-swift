//
//  CorePeerConnectionDelegate.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 13/12/2023.
//

import Foundation
import WebRTC
import zdkpb

extension CorePeerConnection: RTCPeerConnectionDelegate {
    
    func peerConnectionShouldNegotiate(_ peerConnection: RTCPeerConnection) {
        
    }
    
    func peerConnection(_ peerConnection: RTCPeerConnection, didChange stateChanged: RTCSignalingState) {
        logger.debug("onRTCSignalingState: \(stateChanged)")
    }
    
    func peerConnection(_ peerConnection: RTCPeerConnection, didAdd stream: RTCMediaStream) {
        //log("onRTCMediaStream-Add: \(stream)")
        
    }
    
    func peerConnection(_ peerConnection: RTCPeerConnection, didStartReceivingOn tr: RTCRtpTransceiver) {
        //log("onRTCRtpTransceiver-didStartReceivingOn: \(tr.receiver.track!)")
        
    }
    
    func peerConnection(_ peerConnection: RTCPeerConnection, didRemove stream: RTCMediaStream) {
        log("onRTCMediaStream-Remove: \(stream)")
    }
    
    func peerConnection(_ peerConnection: RTCPeerConnection, didChange newState: RTCIceConnectionState) {
        log("onRTCIceConnectionState: \(newState)")
        self.iceConnectionState.value = newState
    }
    
    func peerConnection(_ peerConnection: RTCPeerConnection, didChange newState: RTCPeerConnectionState) {
        log("onRTCPeerConnectionState: \(newState)")
        self.connectionState.value = newState
    }
    
    func peerConnection(_ peerConnection: RTCPeerConnection, didChange newState: RTCIceGatheringState) {
        
    }
    
    func peerConnection(_ peerConnection: RTCPeerConnection, didGenerate candidate: RTCIceCandidate) {
        self.concurrentQueue.async {
            Task {
                do {
                    let packet = try Sfu_Public_Client_V1_AddIceCandidatePacket.with{
                        $0.iceCandidate = try Sfu_Public_Server_V1_IceCandidate.with{
                            $0.sfuType = self.sfuType
                            $0.roomID = self.roomId
                            $0.candidate = try JSONEncoder().encode(IceCandidate(from: candidate))
                        }
                    }
                    try await self.websocket.sendPacket(packet, waitForAcknowledgePacket: true)
                }catch{
                    fatalError("failed to send icecandidate: \(error)")
                }
            }
        }
    }
    
    func peerConnection(_ peerConnection: RTCPeerConnection, didRemove candidates: [RTCIceCandidate]) {
//        print("on[]RTCIceCandidate: \(candidates) removed")
    }
    
    func peerConnection(_ peerConnection: RTCPeerConnection, didOpen dataChannel: RTCDataChannel) {
        log("onDataChannel new '\(dataChannel.channelId)' \(dataChannel.label)")
    }
    
   
}
