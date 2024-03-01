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
    private let websocket: WebSocket
    private let device: Device
    private let conference: Conference
    private let user: User
    private let room: Room
    private let chat: Chat
//    private var wv: WebView

    @State private var roomId: String = "73490332-b66f-414c-a770-0b4caed897ab"
    @State var userStatus: UserStatus = .inactive
    @State var roomStatus: RoomStatus = .idle
    @State var wsStatus: TransportStatus = .unknown
    @State var senderStatus: RTCPeerConnectionState = .disconnected
    @State var receiverStatus: RTCPeerConnectionState = .disconnected
    @State var localVideoTrack: RTCVideoTrack? = nil
    @State var isVideoMuted: Bool = false
    @State var membersWithMedia: [MemberWithMedia] = []
    @State var blockedMembersIds: [String] = []

    init(_ websocket: WebSocket, _ device: Device, _ conference: Conference, _ user: User, _ room: Room, _ chat: Chat) {
        self.websocket = websocket
        self.device = device
        self.conference = conference
        self.user = user
        self.room = room
        self.chat = chat
        //        self.wv = WebView(websocket, url: URL(string: "https://demo.dev.zu.casa/?ios-zdk&room=\(roomId)")!)
        //        self.wv.webview.load(URLRequest(url: URL(string: "https://demo.dev.zu.casa/?ios-zdk&room=\(roomId)")!))
        //        do{
        //            try (self.websocket as! WKWebViewWebSocket).attach(self.wv.webview)
        //        }catch{
        //            print("Failed to attach websocket to webview: \(error).")
        //        }
                    }

    var conferenceStatuses: some View {
        HStack{
            Image(systemName: "globe")
                .imageScale(.large)
                .foregroundStyle(.tint)
            Text("s: \(senderStatus.description)").onReceive(conference.data.senderConnectionState.receive(on: DispatchQueue.main)){ x in self.senderStatus = x}
            Text("r: \(receiverStatus.description)").onReceive(conference.data.receiverConnectionState.receive(on: DispatchQueue.main)){ x in self.receiverStatus = x}
        }
    }
    
    var blockedMembers: some View {
        HStack{
            Text("Blocked members ids")
            List {
                ForEach(blockedMembersIds, id: \.self) { memberId in
                    HStack{
                        Button("unblock \(memberId)") {
                            Task<Void, Never>{
                                do {
                                    try await room.actions.unblockMember(userId: memberId)
                                } catch {
                                    print("failed to unblock member: \(error)")
                                }
                            }
                        }
                    }
                }
            }
        }.onReceive(room.data.blockedMembersIds.receive(on: DispatchQueue.main)){ x in self.blockedMembersIds = x}
    }

    var camButtons: some View {
        HStack{
            localVideoTrack == nil ? Button("cam on"){
                Task<Void, Never>{
                    do {
                        try await device.actions.turnOnCam(constraints: VideoConstraints(width: MinIdealMaxValue(ideal: 540), height: MinIdealMaxValue(ideal: 540), frameRate: MinIdealMaxValue(ideal: 30)))
                    }catch{
                        print("failed to turn on the cam: \(error)")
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
                            print("Failed to switch cam: \(error)")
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

    var membersWithMediaView: some View {
        List(membersWithMedia) { member in
            HStack{
                VideoTrackView(track: .constant(member.video.track), videoContentMode: .scaleAspectFit, mirror: false)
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
                                print("failed to kick member: \(error)")
                            }
                        }
                    }
                    Button("block member") {
                        Task<Void, Never>{
                            do {
                                try await room.actions.blockMember(userId: member.member.userID, duration: 10, reason: "")
                            } catch {
                                print("failed to block member: \(error)")
                            }
                        }
                    }
                    
                }.buttonStyle(PlainButtonStyle())
            }
        }.listRowBackground(Color.clear)
         .onReceive(conference.data.$membersWithMedia.receive(on: DispatchQueue.main)){ x in self.membersWithMedia = x}
    }

    var body: some View {
        VStack {
            Button("activate demo") {
                Task<Void, Never>{
                    do {
                        try await activateDemo()
                    } catch {
                        print("failed to activate demo: \(error)")
                    }
                }
            }
            Text("---- User ----")
            Text("MODULE STATUS: \(userStatus.rawValue)").onReceive(user.data.$status.receive(on: DispatchQueue.main)){ x in self.userStatus = x}
            Text("---- WebSocket ----")
            Text("MODULE STATUS: \(wsStatus.rawValue)").onReceive(websocket.data.status.receive(on: DispatchQueue.main)){ x in self.wsStatus = x}
            Text("---- Room ----")
            Text("MODULE STATUS: \(roomStatus.rawValue)").onReceive(room.data.$status.receive(on: DispatchQueue.main)){ x in self.roomStatus = x}
            TextField("Enter roomId", text: $roomId)
                .disableAutocorrection(true)
                .border(.secondary)
                .padding()
            Button("join room") {
                Task<Void, Never> {
                    do {
                        try await self.room.actions.joinRoom(roomId: self.roomId)
                    } catch {
                        print("failed to join to room: \(error)")
                    }
                }
            }
            Text("---- Device ----")
            camButtons
            //wv.frame(maxHeight: 300)
            Text("---- Conference ----")
            conferenceStatuses
            membersWithMediaView
            blockedMembers
        }.onReceive(device.data.$localVideoMuted.receive(on: DispatchQueue.main)){x in self.isVideoMuted = x}

    }

    func activateDemo() async throws {
        let token = try await getToken()
        try await self.user.actions.open(token: token)
        try await self.websocket.actions.open()
        try await self.room.actions.joinRoom(roomId: self.roomId)
        print("joined room!")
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
