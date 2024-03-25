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
//    private let websocket: WebSocket
//    private let device: Device
//    private let conference: Conference
//    private let user: User
//    private let room: Room
//    private let chat: Chat
//    private var wv: WebView

    @State private var showingErrorAlert = false
    @State private var errorMessage = ""

    @State private var roomId: String = "9232c4a6-520d-4368-b9d0-eb43094124de"
    @State var clientId: String?
    @State var userStatus: UserStatus = .inactive
    @State var roomStatus: RoomStatus = .idle
    @State var wsStatus: TransportStatus = .unknown
    @State var chatsIds: [String] = []
    @State var senderStatus: RTCPeerConnectionState = .disconnected
    @State var receiverStatus: RTCPeerConnectionState = .disconnected
    @State var localVideoTrack: RTCVideoTrack? = nil
    @State var localAudioTrack: RTCAudioTrack? = nil
    @State var isVideoMuted: Bool = false
    @State var membersWithMedia: [MemberWithMedia] = []
    @State var roomChatId: String? = nil

//    init(_ websocket: WebSocket, _ device: Device, _ conference: Conference, _ user: User, _ room: Room, _ chat: Chat) {
//        self.websocket = websocket
//        self.device = device
//        self.conference = conference
//        self.user = user
//        self.room = room
//        self.chat = chat
//    }

    var conferenceStatuses: some View {
        HStack{
            Image(systemName: "globe")
                .imageScale(.large)
                .foregroundStyle(.tint)
            Text("s: \(senderStatus.description)").onReceive(conference.data.senderConnectionState.receive(on: DispatchQueue.main)){ x in self.senderStatus = x}
            Text("r: \(receiverStatus.description)").onReceive(conference.data.receiverConnectionState.receive(on: DispatchQueue.main)){ x in self.receiverStatus = x}
        }
    }


    var camButtons: some View {
        HStack{
            localVideoTrack == nil ? Button("cam on"){
                Task<Void, Never>{
                    do {
                        try await device.actions.turnOnCam(constraints: VideoConstraints(width: MinIdealMaxValue(ideal: 540), height: MinIdealMaxValue(ideal: 540), frameRate: MinIdealMaxValue(ideal: 30)))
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
            HStack{
                ZStack{
                    switch member.video.status {
                    case .Loading:
                        ProgressView()
                    case .Ready:
                        VideoTrackView(track: .constant(member.video.track), videoContentMode: .scaleAspectFit, mirror: user.data.clientId == member.member.userID)
                    default:
                        Image(systemName: "network.slash")
                            .imageScale(.large)
                            .foregroundStyle(.tint)
                    }
                }.frame(width: 150)

                VStack(alignment: .leading){
                    Text("User ID: \(member.member.userID)")
                    Text("Video Status: \(member.video.status.rawValue)")
                    Text("Audio Status: \(member.audio.status.rawValue)")
                }
                
            }
            if user.data.clientId != member.member.userID {
                VStack(alignment: .leading) {
                    Button("kick member") {
                        Task<Void, Never>{
                            do {
                                try await room.actions.kickMember(userId: member.member.userID, reason: "")
                            } catch {
                                printError("failed to kick member: \(error)")
                            }
                        }
                    }
                    Button("block member") {
                        Task<Void, Never>{
                            do {
                                try await room.actions.blockMember(userId: member.member.userID, duration: 10, reason: "")
                            } catch {
                                printError("failed to block member: \(error)")
                            }
                        }
                    }
                    
                }.buttonStyle(PlainButtonStyle())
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

//#Preview {
//    ContentView()
//}

//
//
//struct WebView: UIViewRepresentable {
//    private let websocket: WebSocket
//    private let request: URLRequest
//    let webview: WKWebView
//
//
//    init(_ websocket: WebSocket, url: URL) {
//        self.websocket = websocket
//        let webConfiguration = WKWebViewConfiguration()
//        webConfiguration.allowsInlineMediaPlayback = true
//        webConfiguration.mediaTypesRequiringUserActionForPlayback = []
//        self.webview = WKWebView(frame: .zero, configuration: webConfiguration)
//        self.webview.isInspectable = true
//        self.webview.customUserAgent = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.1 Mobile/15E148 Safari/604.1"
//        self.request = URLRequest(url: url)
//    }
//
//    func makeUIView(context: Context) -> WKWebView  {
//
//        self.webview.uiDelegate = context.coordinator
//        self.webview.load(self.request)
//        do{
//            try (self.websocket as! WKWebViewWebSocket).attach(self.webview)
//        }catch{
//            print("Failed to attach websocket to webview: \(error).")
//        }
//        return self.webview
//    }
//
//    func updateUIView(_ uiView: WKWebView, context: Context) {
//
////        uiView.load(self.request)
//    }
//
//    func makeCoordinator() -> Coordinator {
//        Coordinator(self)
//    }
//
//
//
//    class Coordinator: NSObject, WKUIDelegate {
//           var parent: WebView
//
//           init(_ parent: WebView) {
//               self.parent = parent
//           }
//
//            func webView(_ webView: WKWebView,
//                requestMediaCapturePermissionFor
//                origin: WKSecurityOrigin,initiatedByFrame
//                frame: WKFrameInfo,type: WKMediaCaptureType,
//                decisionHandler: @escaping (WKPermissionDecision) -> Void){
//                 decisionHandler(.grant)
//             }
//    }
//
//
//
//}
