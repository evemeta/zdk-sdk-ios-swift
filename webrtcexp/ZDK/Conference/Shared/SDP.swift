//
//  SDP.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 10/12/2023.
//

import Foundation

public enum Codec: String {
    case VP8 = "VP8"
    case VP9 = "VP9"
    case AV1 = "AV1"
    case OPUS = "opus"
}

class SDPCodec {
    let id: String
    let name: String
    let lines: [String]
    let rtxRelationId: String
    
    init(id: String, name: String, lines: [String], rtxRelationId: String) {
        self.id = id
        self.name = name
        self.lines = lines
        self.rtxRelationId = rtxRelationId
    }
    
    var isRTX: Bool {
        get {
            name.contains("rtx")
        }
    }
}

class SDPTransceiver {
    let mid: String
    let type: String
    let lines: [String]
    let mode: String
    let supportedCodecs: [String]
    let codecs: [SDPCodec]
    let extMap: [(String, String)]
    
    var newSupportedCodecs: [String] = []
    var newCodecs: [SDPCodec] = []
    var newExtMap: [(String, String)] = []
    
    init(mid: String, type: String, lines: [String], mode: String, supportedCodecs: [String], codecs: [SDPCodec], extMap: [(String, String)]) {
        self.mid = mid
        self.type = type
        self.lines = lines
        self.mode = mode
        self.supportedCodecs = supportedCodecs
        self.codecs = codecs
        self.extMap = extMap
    }
    
    func setCodecs(_ codecs: [Codec]){
        var codecMap: [Codec:String] = [:]
        for codec in codecs {
            for sdpCodec in self.codecs {
                if codec.rawValue == sdpCodec.name {
                    codecMap[codec] = sdpCodec.id
                    break
                }
            }
        }
        
        var newSupportedCodecs: [String] = []
        var newCodecs: [SDPCodec] = []
        for codec in codecs {
            let sdpCodec = self.codecs.first { sdpCodec in
                sdpCodec.id == codecMap[codec]!
            }!
            let rtxSdpCodec = self.codecs.first { sdpCodec in
                sdpCodec.isRTX && sdpCodec.rtxRelationId == codecMap[codec]!
            }
            
            newCodecs += [sdpCodec]
            newSupportedCodecs += [sdpCodec.id]
            if rtxSdpCodec != nil {
                newCodecs += [rtxSdpCodec!]
                newSupportedCodecs += [rtxSdpCodec!.id]
            }
        }
        
        self.newSupportedCodecs = newSupportedCodecs
        self.newCodecs = newCodecs
    }
}

class SDP {
    let rawSDP: String
    let transceivers: [SDPTransceiver]
    private var highestExt: Int = 0
    
    init(rawSDP: String, transceivers: [SDPTransceiver]) {
        self.rawSDP = rawSDP
        self.transceivers = transceivers
    }
    
    func addExt(type: String, uri: String) {
        if self.highestExt == 0 {
            self.highestExt = self.transceivers.map { t in
                let a = t.extMap.map { x in
                    Int(x.0)!
                } as [Int]
                return a.max()!
            }.max()!
        }
        
        self.highestExt += 1
        for sdpt in self.transceivers {
            sdpt.newExtMap.append(("\(self.highestExt)", uri))
        }
    }
    
    func toSDP() -> String {
        var newSDP = rawSDP
        for t in self.transceivers {
            let oldT = t.lines.joined(separator: "\n")
            var newT = oldT
            if !t.newCodecs.isEmpty {
                var oldCodecs = ""
                t.codecs.forEach { codec in
                    oldCodecs += codec.lines.joined(separator: "\n") + "\n"
                }
                
                oldCodecs = String(oldCodecs.dropLast())
                
                var newCodecs = ""
                t.newCodecs.forEach { codec in
                    newCodecs += codec.lines.joined(separator: "\n") + "\n"
                }
                
                newCodecs = String(newCodecs.dropLast())
                newT = newT.replacingOccurrences(of: oldCodecs, with: newCodecs)
            }
            
            if !t.newSupportedCodecs.isEmpty {
                let oldSupportedCodecs = t.supportedCodecs.joined(separator: " ")
                let newSupportedCodecs = t.newSupportedCodecs.joined(separator: " ")
                newT = newT.replacingOccurrences(of: oldSupportedCodecs, with: newSupportedCodecs)
            }
            
            if !t.newExtMap.isEmpty {
                var oldExtmap = ""
                t.extMap.forEach { ext in
                    oldExtmap += "a=extmap:\(ext.0) \(ext.1)\n"
                }
                
                oldExtmap = String(oldExtmap.dropLast())
                var newExtmap = oldExtmap + "\n"
                t.newExtMap.forEach { ext in
                    newExtmap += "a=extmap:\(ext.0) \(ext.1)\n"
                }
                
                newExtmap = String(newExtmap.dropLast())
                newT = newT.replacingOccurrences(of: oldExtmap, with: newExtmap)
            }
            
            newSDP = newSDP.replacingOccurrences(of: oldT, with: newT)
        }
        
        return newSDP.split(whereSeparator: \.isNewline).map { x in
            x
        }.joined(separator: "\r\n") + "\r\n"
    }
}

func parseSDP(sdp: String) -> SDP {
    var transceivers: [SDPTransceiver] = []
    
    var mid: String = ""
    var type: String = ""
    var mode: String = ""
    var supportedCodecs: [String] = []
    var tlines: [String] = []
    var codecs: [SDPCodec] = []
    var extMap: [(String, String)] = []
    
    var codecId = ""
    var codecName = ""
    var codecRtxRelationId = ""
    var codecLines: [String] = []
    
    let lines = sdp.split(whereSeparator: \.isNewline)
    for line in lines {
        //        print("'\(line)'")
        if line.hasPrefix("m=video") || line.hasPrefix("m=audio") || line.hasPrefix("m=application") {
            if type != "" {
                transceivers.append(SDPTransceiver(mid: mid, type: type, lines: tlines, mode: mode, supportedCodecs: supportedCodecs, codecs: codecs, extMap: extMap))
                mid = ""
                type = ""
                mode = ""
                supportedCodecs = []
                codecs = []
                tlines = []
            }
            
            type = String(line.split(separator: "=")[1].split(separator: " ")[0])
            var splitPhrase = ""
            for x in line.split(separator: "=")[1].split(separator: " "){
                if x.contains("UDP") || x.contains("RTP") {
                    splitPhrase = String(x)
                    break
                }
            }
            
            let mediaCodecsLine = line.components(separatedBy: splitPhrase)
            supportedCodecs = mediaCodecsLine[mediaCodecsLine.count - 1].trimmingCharacters(in: NSCharacterSet(charactersIn: " ") as CharacterSet).split(separator: " ").map({ sub in String(sub) })
        }
        
        if mid == "" && line.hasPrefix("a=mid") {
            mid = String(line.split(separator: ":")[1])
        }
        
        if mode == "" {
            if line == "a=sendonly" {
                mode = "sendonly"
            }else if line == "a=recvonly" {
                mode = "recvonly"
            }else if line == "a=sendrecv" {
                mode = "sendrecv"
            }else if line == "a=inactive" {
                mode = "inactive"
            }
        }
        
        if line.hasPrefix("a=rtpmap:") {
            if codecId != "" {
                codecs.append(SDPCodec(id: codecId, name: codecName, lines: codecLines, rtxRelationId: codecRtxRelationId))
                codecId = ""
                codecName = ""
                codecRtxRelationId = ""
                codecLines = []
            }
            
            let codecInfo = line.components(separatedBy: "a=rtpmap:")[0].split(separator: " ")
            codecId = String(codecInfo[0])
            codecName = String(codecInfo[1].split(separator: "/")[0])
        }
        
        if codecId != "" {
            if codecName == "rtx" && line.hasPrefix("a=fmtp:") {
                codecRtxRelationId = String(line.components(separatedBy: "apt=")[1])
            }
            
            if line.hasPrefix("a=ssrc") {
                codecs.append(SDPCodec(id: codecId, name: codecName, lines: codecLines, rtxRelationId: codecRtxRelationId))
                codecId = ""
                codecName = ""
                codecRtxRelationId = ""
                codecLines = []
            }else{
                codecLines.append(String(line))
            }
        }
        
        if type != "" {
            if line.hasPrefix("a=extmap:") {
                let ext = line.components(separatedBy: "a=extmap:")[0].components(separatedBy:  " ")
                extMap.append((String(ext[0]), String(ext[1])))
            }
            
            tlines.append(String(line))
        }
    }
    
    if type != "" {
        if codecId != "" {
            codecs.append(SDPCodec(id: codecId, name: codecName, lines: codecLines, rtxRelationId: codecRtxRelationId))
        }
        
        transceivers.append(SDPTransceiver(mid: mid, type: type, lines: tlines, mode: mode, supportedCodecs: supportedCodecs, codecs: codecs, extMap: extMap))
    }
    
    return SDP(rawSDP: sdp.split(whereSeparator: \.isNewline).joined(separator: "\n"), transceivers: transceivers)
}
