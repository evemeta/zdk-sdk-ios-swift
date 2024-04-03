//
//  ZDK.swift
//  webrtcexp
//
//  Created by Sylwia Fluder on 20/03/2024.
//

import Foundation

//public enum Module {
//
//}

func createDeviceClass() -> DeviceModule {
    do {
        return try createDeviceModule();
    } catch {
        fatalError("failed to init device module: \(error)")
    }
}

extension ZDK{
    public enum Module: String {
        case User = "User"
        case WebSocket = "WebSocket"
        case Chat = "Chat"
        case Room = "Room"
        case RoomChat = "RoomChat"
        case Device = "Device"
        case Conference = "Conference"
    }
}

public class ZDK {
    let host: String
    let modules: [ZDK.Module]
    
    public internal(set) lazy var core = { createCoreModule(host: host) }()
    public internal(set) lazy var user = { checkIfSelected(module: .User); return createUserModule(core: core) }()
    public internal(set) lazy var websocket = { checkIfSelected(module: .WebSocket); return createWebSocketModule(core: core, user: user) }()
    public internal(set) lazy var room = { checkIfSelected(module: .Room); return createRoomModule(core: core, websocket: websocket, user: user) }()
    public internal(set) lazy var device = { checkIfSelected(module: .Device); return createDeviceClass() }()
    public internal(set) lazy var conference = { checkIfSelected(module: .Conference); return createConferenceModule(core: core, websocket: websocket, device: device, user: user, room: room) }()
    public internal(set) lazy var chat = { checkIfSelected(module: .Chat); return createChatModule(core: core, websocket: websocket) }()
    public internal(set) lazy var roomChat = { checkIfSelected(module: .RoomChat); return createRoomChatModule(core: core, websocket: websocket, chat: chat, room: room) }()
    
    public init(host: String, modules: [ZDK.Module]? = nil) {
        let modules = modules ?? [.User, .WebSocket, .Room, .Device, .Conference, .Chat, .RoomChat]
        self.host = host
        self.modules = modules
        
        modules.forEach { module in
            switch module {
            case .User:
                _ = self.user.self
                break
            case .WebSocket:
                _ = self.websocket.self
                break
            case .Chat:
                _ = self.chat.self
                break
            case .Room:
                _ = self.room.self
                break
            case .RoomChat:
                _ = self.roomChat.self
                break
            case .Device:
                _ = self.device.self
                break
            case .Conference:
                _ = self.conference.self
                break
            }
        }
    }
    
    private func checkIfSelected(module: ZDK.Module){
        guard self.modules.contains(module) else {
            fatalError("Tried to initialize \(module)Module but it hadn't been selected! Most likley another module requires it.")
        }
    }
}
