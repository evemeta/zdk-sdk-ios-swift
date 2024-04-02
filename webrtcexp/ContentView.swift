//
//  ContentView.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 29/11/2023.
//

import SwiftUI
import WebKit
import WebRTC
import zdkpb

struct ContentView: View {

    @State private var showingErrorAlert = false
    @State private var errorMessage = ""

    @State private var roomId: String = "a3bfd2c8-ebe3-4df7-b8c7-85f007d1b0bb"
    @State var clientId: String?
    @State var userStatus: UserStatus = .inactive
    @State var roomStatus: RoomStatus = .idle
    @State var conferenceStatus: ConferenceStatus = .idle
    @State var wsStatus: TransportStatus = .unknown
    @State var chatsIds: [String] = []
    @State var senderStatus: RTCPeerConnectionState = .disconnected
    @State var receiverStatus: RTCPeerConnectionState = .disconnected
    @State var localVideoTrack: RTCVideoTrack? = nil
    @State var localAudioTrack: RTCAudioTrack? = nil
    @State var isVideoMuted: Bool = false
    @State var membersWithMedia: [MemberWithMedia] = []
    @State var trackInfo: [String:TrackInfo] = [:]
    @State var audios: String = ""
    @State var roomChatId: String? = nil


    var conferenceStatuses: some View {
        VStack{
            Text("MODULE STATUS: \(conferenceStatus.rawValue)").onReceive(conference.data.$status.receive(on: DispatchQueue.main)){ x in self.conferenceStatus = x}
            HStack{
                Text("s: \(senderStatus.description)").onReceive(conference.data.senderConnectionState.receive(on: DispatchQueue.main)){ x in self.senderStatus = x}
                Text("r: \(receiverStatus.description)").onReceive(conference.data.receiverConnectionState.receive(on: DispatchQueue.main)){ x in self.receiverStatus = x}
            }
        }
    }


    var camButtons: some View {
        HStack{
            localVideoTrack == nil ? Button("cam on"){
                Task<Void, Never>{
                    do {
                        try await device.actions.turnOnCam(constraints: CameraConstraints(video: VideoConstraints(width: MinIdealMaxValue(ideal: 540), height: MinIdealMaxValue(ideal: 540), frameRate: MinIdealMaxValue(ideal: 30))))
                    }catch{
                        printError("failed to turn on the cam: \(error)")
                    }
                }
            } : Button("cam off"){
                device.actions.turnOffCam()
            }
            if localVideoTrack != nil {
                Button("switch Cam") {
                    Task {
                        do {
                            try await device.actions.switchCam()
                        } catch {
                            printError("Failed to switch cam: \(error)")
                            // Optionally, add more user-friendly error handling here
                        }
                    }
                }
            }
            !self.isVideoMuted ? Button("mute cam"){
                device.actions.muteCam()
            } :  Button("unmute cam"){
                device.actions.unmuteCam()
            }
        }
    }

    var micButtons: some View {
        HStack{
            localAudioTrack == nil ? Button("mic on"){
                Task<Void, Never>{
                    do {
                        try await device.actions.turnOnMic()
                    }catch{
                        printError("failed to turn on the mic: \(error)")
                    }
                }
            } : Button("mic off"){
                device.actions.turnOffMic()
            }
        }
    }

    var membersWithMediaView: some View {
        List(membersWithMedia) { member in
            MemberView(conference: self.conference, member: member) { action in
                switch action {
                case .block:
                    Task<Void, Never>{
                        do {
                            try await room.actions.blockMember(userId: member.member.userID, duration: 10, reason: "")
                        } catch {
                            printError("failed to block member: \(error)")
                        }
                    }
                    break
                case .kick:
                    Task<Void, Never>{
                        do {
                            try await room.actions.kickMember(userId: member.member.userID, reason: "")
                        } catch {
                            printError("failed to kick member: \(error)")
                        }
                    }
                    break
                }
            }
        }.listRowBackground(Color.clear)
         .onReceive(conference.data.$membersWithMedia.receive(on: DispatchQueue.main)){ x in self.membersWithMedia = x}
    }

    var body: some View {
        NavigationStack{
            VStack {
                Button("activate demo") {
                    Task<Void, Never>{
                        do {
                            try await activateDemo()
                        } catch {
                            printError("failed to activate demo: \(error)")
                        }
                    }
                }
                Text("---- User ----")
                Text("MODULE STATUS: \(userStatus.rawValue)").onReceive(user.data.$status.receive(on: DispatchQueue.main)){ x in self.userStatus = x}
                Text("---- WebSocket ----")
                Text("MODULE STATUS: \(wsStatus.rawValue)").onReceive(websocket.data.status.receive(on: DispatchQueue.main)){ x in self.wsStatus = x}
                Text("---- Room ----")
                Text("MODULE STATUS: \(roomStatus.rawValue)").onReceive(room.data.$status.receive(on: DispatchQueue.main)){ x in self.roomStatus = x}
//                Text("---- CHATS ----")
//                Text("MODULE STATUS: \(chatsIds.count)").onReceive(chat.data.chatsIds.receive(on: DispatchQueue.main)){ x in self.chatsIds = x}
//                Text("---- ROOM CHAT ID ----")
//                Text("MODULE STATUS: \((roomChatId != nil ? roomChatId! : ""))").onReceive(roomChat.data.chatId.receive(on: DispatchQueue.main)){ x in self.roomChatId = x}
                TextField("Enter roomId", text: $roomId)
                    .disableAutocorrection(true)
                    .border(.secondary)
                    .padding(EdgeInsets(top: 0, leading: 20, bottom: 0, trailing: 20))
                HStack{
                    Button("join") {
                        Task<Void, Never> {
                            do {
                                try await room.actions.joinRoom(roomId: self.roomId)
                            } catch {
                                printError("failed to join to room: \(error)")
                            }
                        }
                    }.disabled((roomStatus == .ready || roomStatus == .reloading))
                    Button("leave", role: .cancel) {
                        Task<Void, Never> {
                            do {
                                try await room.actions.leaveRoom()
                            } catch {
                                printError("failed to leave room: \(error)")
                            }
                        }
                    }.disabled(roomStatus != .ready)
                }
                NavigationLink(destination: BlockedMembersView()) {
                    Text("view blocked members")
                }.disabled(roomStatus != .ready)
                NavigationLink(destination: RoomChatView()) {
                    Text("view room chat")
                }.disabled(roomStatus != .ready)
                Text("---- Device ----")
                HStack{
                    camButtons
                    micButtons
                }
                Text("---- Conference ----")
                conferenceStatuses
                membersWithMediaView
            }.onReceive(device.data.$localVideoMuted.receive(on: DispatchQueue.main)){x in self.isVideoMuted = x}.alert(errorMessage, isPresented: $showingErrorAlert, actions: {
                Button("OK") {
                    showingErrorAlert = false
                }
            })
            .onReceive(device.data.$localAudioTrack.receive(on: DispatchQueue.main)){x in self.localAudioTrack = x}
            .onReceive(device.data.$localVideoTrack.receive(on: DispatchQueue.main)){x in self.localVideoTrack = x}
            .onReceive(user.data.$clientId.receive(on: DispatchQueue.main)){x in self.clientId = x}
        }


    }

    func activateDemo() async throws {
        let token = try await getToken()
        try await user.actions.open(token: token)
        try await websocket.actions.open()
        try await room.actions.joinRoom(roomId: self.roomId)
//        try await chat.actions.joinChat(chatId: "0876250e-f3e1-4ba8-9754-bd43e6b6b80a")
        //print("joined room!")
    }

    func printError(_ msg: String) {
        print(msg)
        errorMessage = msg
        showingErrorAlert = true
    }


}
