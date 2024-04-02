//
//  webrtcexpApp.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 29/11/2023.
//

import SwiftUI
import Combine

let zdk: ZDK = ZDK(host: "dev.zu.casa")
let user: UserModule = zdk.user
let websocket: WebSocketModule = zdk.websocket
let room: RoomModule = zdk.room
let device: DeviceModule = zdk.device
let conference: ConferenceModule = zdk.conference
let chat: ChatModule = zdk.chat
let roomChat: RoomChatModule = zdk.roomChat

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
