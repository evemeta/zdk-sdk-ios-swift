//
//  RTCExt.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 13/12/2023.
//

import Foundation
import WebRTC
import Combine

extension RTCSdpType: CustomStringConvertible {
    public var description: String {
        switch self {
        case .answer:
            return "answer"
        case .offer:
            return "offer"
        case .prAnswer:
            return "prAnswer"
        case .rollback:
            return "rollback"
        @unknown default:
            fatalError("unknown value for RTCSdpType")
        }
    }
    
    static func fromString(value: String) -> RTCSdpType {
        switch value {
        case "answer":
            return .answer
        case "offer":
            return .offer
        case "prAnswer":
            return .prAnswer
        case "rollback":
            return .rollback
        default:
            fatalError("unknown value for RTCSdpType")
        }
    }
}

extension RTCSessionDescription {
    public convenience init(data: Data) throws {
        guard let json = try JSONSerialization.jsonObject(with: data, options: []) as? [String: Any] else {
            fatalError("RTCSessionDescription failed to decode from json")
        }
        
        guard let sdp = json["sdp"] as? String else {
            fatalError("RTCSessionDescription failed to decode from json")
        }
        
        guard let type = json["type"] as? String else {
            fatalError("RTCSessionDescription failed to decode from json")
        }
        
        self.init(type: RTCSdpType.fromString(value: type), sdp: sdp)
    }
    
    func serializeToJson() throws -> Data {
        let json: [String: String] = [
            "type": self.type.description,
            "sdp": self.sdp
        ]
        return try JSONSerialization.data(withJSONObject: json, options: [])
    }
}

extension RTCIceConnectionState: CustomStringConvertible {
    public var description: String {
        switch self {
        case .new:          return "new"
        case .checking:     return "checking"
        case .connected:    return "connected"
        case .completed:    return "completed"
        case .failed:       return "failed"
        case .disconnected: return "disconnected"
        case .closed:       return "closed"
        case .count:        return "count"
        @unknown default:   return "Unknown \(self.rawValue)"
        }
    }
}

extension RTCSignalingState: CustomStringConvertible {
    public var description: String {
        switch self {
        case .stable:               return "stable"
        case .haveLocalOffer:       return "haveLocalOffer"
        case .haveLocalPrAnswer:    return "haveLocalPrAnswer"
        case .haveRemoteOffer:      return "haveRemoteOffer"
        case .haveRemotePrAnswer:   return "haveRemotePrAnswer"
        case .closed:               return "closed"
        @unknown default:   return "Unknown \(self.rawValue)"
        }
    }
}

extension RTCIceGatheringState: CustomStringConvertible {
    public var description: String {
        switch self {
        case .new:          return "new"
        case .gathering:    return "gathering"
        case .complete:     return "complete"
        @unknown default:   return "Unknown \(self.rawValue)"
        }
    }
}

extension RTCDataChannelState: CustomStringConvertible {
    public var description: String {
        switch self {
        case .connecting:   return "connecting"
        case .open:         return "open"
        case .closing:      return "closing"
        case .closed:       return "closed"
        @unknown default:   return "Unknown \(self.rawValue)"
        }
    }
}

extension RTCPeerConnectionState: CustomStringConvertible {
    public var description: String {
        switch self {
        case .new:          return "new"
        case .connected:    return "connected"
        case .connecting:   return "connecting"
        case .disconnected: return "disconnected"
        case .failed:       return "failed"
        case .closed:       return "closed"
        @unknown default:   return "Unknown \(self.rawValue)"
        }
    }
}

struct IceCandidate: Codable {
    let candidate: String
    let sdpMLineIndex: Int32
    let sdpMid: String?
    
    init(from iceCandidate: RTCIceCandidate) {
        self.sdpMLineIndex = iceCandidate.sdpMLineIndex
        self.sdpMid = iceCandidate.sdpMid
        self.candidate = iceCandidate.sdp
    }
    
    var rtcIceCandidate: RTCIceCandidate {
        return RTCIceCandidate(sdp: self.candidate, sdpMLineIndex: self.sdpMLineIndex, sdpMid: self.sdpMid)
    }
}
