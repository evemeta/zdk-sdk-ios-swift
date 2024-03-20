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

let zdk: ZDK = ZDK(host: "dev.zu.casa")
let user: User = zdk.user
let websocket: WebSocket = zdk.websocket
let room: Room = zdk.room
let device: Device = zdk.device
let conference: Conference = zdk.conference
let chat: Chat = zdk.chat
let roomChat: RoomChat = zdk.roomChat

@main
struct webrtcexpApp: App {
    @UIApplicationDelegateAdaptor(AppDelegate.self) var appDelegate

    var body: some Scene {
        WindowGroup {
            ContentView()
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
