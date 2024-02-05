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

private let roomId = "728a84d7-08c5-4de1-9804-691ecf62e505"

struct ContentView: View {
    private let websocket: WebSocket
    private let device: Device
    private let conference: Conference
    private var wv: WebView

    @State var wsStatus: TransportStatus = .unknown
    @State var senderStatus: RTCPeerConnectionState = .disconnected
    @State var receiverStatus: RTCPeerConnectionState = .disconnected
    @State var localVideoTrack: RTCVideoTrack? = nil
    @State var isVideoMuted: Bool = false
    
    init(_ websocket: WebSocket, _ device: Device, _ conference: Conference) {
        self.websocket = websocket
        self.device = device
        self.conference = conference
        self.wv = WebView(websocket, url: URL(string: "https://demo.dev.zu.casa/?ios-zdk&room=\(roomId)")!)
//        print("#0 \(Thread.current.isMainThread)")
//        DispatchQueue.global().async {
//            print("#1 \(Thread.current.isMainThread)")
//            Task {
//                print("#2 \(Thread.current.isMainThread)")
//            }
//        }
    }

    var body: some View {
        VStack {
            HStack{
                Image(systemName: "globe")
                    .imageScale(.large)
                    .foregroundStyle(.tint)
                Text("ws: \(wsStatus.rawValue)").onReceive(websocket.data.status.receive(on: DispatchQueue.main)){ x in self.wsStatus = x}
                Text("s: \(senderStatus.description)").onReceive(conference.data.senderConnectionState.receive(on: DispatchQueue.main)){ x in self.senderStatus = x}
                Text("r: \(receiverStatus.description)").onReceive(conference.data.receiverConnectionState.receive(on: DispatchQueue.main)){ x in self.receiverStatus = x}
            }
            VideoTrackView(track: $localVideoTrack, videoContentMode: .scaleAspectFit, mirror: true).onReceive(device.data.$localVideoTrack.receive(on: DispatchQueue.main)){x in self.localVideoTrack = x}.frame(maxHeight: 250)
            HStack{
                localVideoTrack == nil ? Button("cam on"){
                    Task{
                        do {
                            try await device.turnOnCam(constraints: VideoConstraints(width: MinIdealMaxValue(ideal: 540), height: MinIdealMaxValue(ideal: 540), frameRate: MinIdealMaxValue(ideal: 30)))
                        }catch{
                            print("failed to turn on the cam: \(error)")
                        }
                    }
                } : Button("cam off"){
                    device.turnOffCam()
                }
                if localVideoTrack != nil {
                    Button("Switch Cam") {
                        Task {
                            do {
                                try await device.switchCam()
                            } catch {
                                print("Failed to switch cam: \(error)")
                                // Optionally, add more user-friendly error handling here
                            }
                        }
                    }
                }
                !self.isVideoMuted ? Button("mute cam"){
                    device.muteCamera()
                } :  Button("unmute cam"){
                    device.unmuteCamera()
                }
            }
            wv.frame(maxHeight: 300)
            
        }.onReceive(device.data.$localVideoMuted.receive(on: DispatchQueue.main)){x in self.isVideoMuted = x}
        .padding()
    }
}

//#Preview {
//    ContentView()
//}



struct WebView: UIViewRepresentable {
    private let websocket: WebSocket
    private let request: URLRequest
    private let webview: WKWebView


    init(_ websocket: WebSocket, url: URL) {
        self.websocket = websocket
        let webConfiguration = WKWebViewConfiguration()
        webConfiguration.allowsInlineMediaPlayback = true
        webConfiguration.mediaTypesRequiringUserActionForPlayback = []
        self.webview = WKWebView(frame: .zero, configuration: webConfiguration)
        self.webview.isInspectable = true
        self.webview.customUserAgent = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.1 Mobile/15E148 Safari/604.1"
        self.request = URLRequest(url: url)
    }

    func makeUIView(context: Context) -> WKWebView  {

        self.webview.uiDelegate = context.coordinator
        self.webview.loadHTMLString("", baseURL: nil)
        self.webview.load(self.request)
        do{
            try (self.websocket as! WKWebViewWebSocket).attach(self.webview)
        }catch{
            print("Failed to attach websocket to webview: \(error).")
        }
        return self.webview
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {

//        uiView.load(self.request)
    }

    func makeCoordinator() -> Coordinator {
        Coordinator(self)
    }



    class Coordinator: NSObject, WKUIDelegate {
           var parent: WebView

           init(_ parent: WebView) {
               self.parent = parent
           }

            func webView(_ webView: WKWebView,
                requestMediaCapturePermissionFor
                origin: WKSecurityOrigin,initiatedByFrame
                frame: WKFrameInfo,type: WKMediaCaptureType,
                decisionHandler: @escaping (WKPermissionDecision) -> Void){
                 decisionHandler(.grant)
             }
    }



}
