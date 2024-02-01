//
//  webrtcexpApp.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 29/11/2023.
//

import SwiftUI

func createDevice() -> Device {
    do {
        return try Device()
    } catch {
        fatalError("failed to init device module")
    }
}

let websocket: WebSocket = createWebSocket()
let deviceM: Device = createDevice()
let room: Room = Room(websocket: websocket)
let conference: Conference = Conference(websocket: websocket, device: deviceM, room: room)


@main
struct webrtcexpApp: App {
    var body: some Scene {
        WindowGroup {
            ContentView(websocket, deviceM, conference)
        }
    }
}
