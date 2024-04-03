//
//  PacketHandler.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 14/12/2023.
//

import Foundation
import zdkpb
import SwiftProtobuf
import Combine

class Handler {
    let handlerFunc: (SwiftProtobuf.Message) -> ()
    
    init<T : SwiftProtobuf.Message>(_ handlerFunc: @escaping (T) -> ()){
        self.handlerFunc = {(a) -> () in
            handlerFunc(a as! T)
        }
    }
}

internal class PacketHandler {
    var packetHandlers: [String:[Handler]] = [:]
    var packetTypes: [String:SwiftProtobuf.Message.Type] {
        get {
            return [:]
        }
    }
    
    func addPacketHandler<T : SwiftProtobuf.Message>(_ handlerFunc: @escaping (T) -> ()) -> AnyCancellable {
        var handlers = self.packetHandlers[T.protoMessageName] ?? []
        let handler = Handler(handlerFunc)
        handlers.append(handler)
        self.packetHandlers[T.protoMessageName] = handlers
        
        return AnyCancellable({self.packetHandlers[T.protoMessageName]!.removeAll(where: { $0 === handler })})
        
    }
    
    func handleIncomingPacket(_ name: String, _ dataArray: NSArray){
        self.handleIncomingPacket(name, Data(dataArray as! Array<UInt8>))
    }
    
    func handleIncomingPacket(_ name: String, _ data: Data){
        if !self.packetTypes.keys.contains(name) {
            print("Received unsupported packet: \(name).")
            return
        }
        
        if !self.packetHandlers.keys.contains(name) {
            print("There is no handler for this packet: \(name).")
            return
        }
        
        do{
            let packet = try self.packetTypes[name]!.init(serializedData: data)
            for handler in self.packetHandlers[name]! {
                handler.handlerFunc(packet)
            }
        }catch{
            print("Unexpected error when deserializing packet: \(error).")
        }
    }
}
