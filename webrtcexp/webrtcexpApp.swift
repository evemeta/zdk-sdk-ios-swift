//
//  webrtcexpApp.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 29/11/2023.
//

import SwiftUI
import Combine

func createDeviceClass() -> DeviceModule {
    do {
        return try createDeviceModule();
    } catch {
        fatalError("failed to init device module")
    }
}

let core: CoreModule = createCoreModule(host: "dev.zu.casa")
let user: UserModule = createUserModule(core: core)
let websocket: WebSocketModule = createWebSocketModule(core: core, user: user)
let room: RoomModule = createRoomModule(core: core, websocket: websocket, user: user)
let deviceM: DeviceModule = createDeviceClass()
let conference: ConferenceModule = createConferenceModule(core: core, websocket: websocket, device: deviceM, user: user, room: room)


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
