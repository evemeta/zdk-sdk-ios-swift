//
//  ZDK.swift
//  webrtcexp
//
//  Created by Sylwia Fluder on 20/03/2024.
//

import Foundation

class ZDK {
    let host: String
    
    public internal(set) lazy var core = { createCore(host: host) }()
    public internal(set) lazy var user = { createUser(core: core) }()
    public internal(set) lazy var websocket = { createWebSocket(core: core, user: user) }()
    public internal(set) lazy var room = { createRoom(core: core, websocket: websocket, user: user) }()
    public internal(set) lazy var device = { createDeviceClass() }()
    public internal(set) lazy var conference = { createConference(core: core, websocket: websocket, device: device, user: user, room: room) }()
    public internal(set) lazy var chat = { createChat(core: core, websocket: websocket) }()
    public internal(set) lazy var roomChat = { createRoomChat(core: core, websocket: websocket, chat: chat, room: room) }()
    
    init(host: String) {
        self.host = host
    }
}
