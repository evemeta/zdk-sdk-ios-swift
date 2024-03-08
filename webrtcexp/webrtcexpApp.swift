//
//  webrtcexpApp.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 29/11/2023.
//

import SwiftUI

func createDeviceClass() -> Device {
    do {
        return try createDevice();
    } catch {
        fatalError("failed to init device module")
    }
}

let core: Core = createCore(host: "dev.zu.casa")
let websocket: WebSocket = createWebSocket(core: core)
let user: User = createUser(core: core, websocket: websocket)
let room: Room = createRoom(core: core, websocket: websocket, user: user)
let deviceM: Device = createDeviceClass()
let conference: Conference = Conference(core: core, websocket: websocket, device: deviceM, user: user, room: room)
let chat: Chat = createChat(core: core, websocket: websocket)


@main
struct webrtcexpApp: App {
    var body: some Scene {
        WindowGroup {
//            ContentView(websocket, deviceM, conference, user, room, chat)
            ChatListView(websocket, user, chat)
        }
    }
}

struct TokenResult: Codable {
    let token: String
}

func getToken() async throws -> String {
    guard let tokenUrl = URL(string: "https://demo.dev.zu.casa/api/token") else {
        fatalError("invalid url")
    }

    let (data, _) = try await URLSession.shared.data(from: tokenUrl)
    let tokenResult = try JSONDecoder().decode(TokenResult.self, from: data)
    return tokenResult.token
}
