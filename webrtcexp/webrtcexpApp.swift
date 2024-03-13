//
//  webrtcexpApp.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 29/11/2023.
//

import SwiftUI
import Combine

func createDeviceClass() -> Device {
    do {
        return try createDevice();
    } catch {
        fatalError("failed to init device module")
    }
}

let core: Core = createCore(host: "dev.zu.casa")
let user: User = createUser(core: core)
let websocket: WebSocket = createWebSocket(core: core, user: user)
let room: Room = createRoom(core: core, websocket: websocket, user: user)
let deviceM: Device = createDeviceClass()
let conference: Conference = createConference(core: core, websocket: websocket, device: deviceM, user: user, room: room)
let chat: Chat = createChat(core: core, websocket: websocket)


@main
struct webrtcexpApp: App {
    @UIApplicationDelegateAdaptor(AppDelegate.self) var appDelegate

    var body: some Scene {
        WindowGroup {
            ContentView(websocket, deviceM, conference, user, room)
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
