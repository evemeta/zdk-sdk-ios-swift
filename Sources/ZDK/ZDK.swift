//
//  ZDK.swift
//  ZDK
//
//  Created by Sylwia Fluder on 20/03/2024.
//

import Foundation

func createDeviceClass() -> DeviceModule {
    do {
        return try createDeviceModule();
    } catch {
        fatalError("failed to init device module: \(error)")
    }
}

extension ZDK{
    public enum Module: String {
        /// UserModule
        case User = "User"
        /// WebSocketModule
        case WebSocket = "WebSocket"
        /// ChatModule
        case Chat = "Chat"
        /// RoomModule
        case Room = "Room"
        /// RoomChatModule
        case RoomChat = "RoomChat"
        /// DeviceModule
        case Device = "Device"
        /// ConferenceModule
        case Conference = "Conference"
    }
}
/// ZDK Helper
///
/// This is a convience class to speed up the implementation od ZDK.
/// Once modules are selected all of them will be initilized and shortly after that ready to use. Technically there is no need to use this class, as all modules can be initialized manually.
/// For example:
/// ```swift
/// let coreModule = createCoreModule(host: "zdk.zu.casa")
/// let userModule = createUserModule(core: coreModule)
/// let websocketModule = createWebSocketModule(core: coreModule, user: userModule)
/// ```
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
    
    /// ZDK Helper
    ///
    ///  Helps to initilize all ZDK modules.
    ///  Example of use:
    ///  ```swift
    ///     // this will only initilize UserModule, and WebSocketModule
    ///     let zdkModules = ZDK(host: "zdk.zu.casa", modules: [.User, .WebSocket])
    ///  ```
    ///
    /// - Parameters:
    ///     - host: Host is a string representing the URL used to establish a connection to a specified environment within the ZDK system.
    ///     - modules: List of modules to be initilized, by default if `nil` is passed to `modules` the ZDK Helper will assume we want all modules.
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
