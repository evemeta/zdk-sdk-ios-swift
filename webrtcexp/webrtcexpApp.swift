//
//  webrtcexpApp.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 29/11/2023.
//

import SwiftUI

let websocket: WebSocket = createWebSocket()
let deviceM: Device = Device()
let conference: Conference = Conference(websocket: websocket, device: deviceM)


@main
struct webrtcexpApp: App {
    var body: some Scene {
        WindowGroup {
            ContentView(websocket, deviceM, conference)
        }
    }
}
