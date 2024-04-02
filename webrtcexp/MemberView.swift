//
//  MemberView.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 02/04/2024.
//

import SwiftUI

enum MemberClickAction {
    case kick
    case block
}

struct MemberView: View {
    let conference: ConferenceModule
    
    let member: MemberWithMedia
    let onClick: (MemberClickAction) -> Void
    
    @State private var speakerInfo: Speaker = Speaker(userId: "", audioLevel: 0, local: false)
    
    var body: some View {
        VStack(alignment: .leading) {
            HStack{
                ZStack{
                    switch member.video.status {
                    case .Loading:
                        ProgressView()
                    case .Ready:
                        VideoTrackView(track: member.video.track!, videoContentMode: .scaleAspectFit, mirror: user.data.clientId == member.member.userID)
                    default:
                        Image(systemName: "network.slash")
                            .imageScale(.large)
                            .foregroundStyle(.tint)
                    }
                    
                    if speakerInfo.audioLevel >= conference.data.speakerAudioLevelThreshold  {
                        ZStack(alignment: .topLeading, content: {
                            Color.clear
                            Circle()
                                .fill(.green)
                                .frame(width: 15, height: 15)
                                .padding(EdgeInsets(top: 5, leading: 5, bottom: 0, trailing: 0))
                        })
                    }
                }.frame(width: 150)
                
                VStack(alignment: .leading){
                    Text("User ID: \(member.member.userID)")
                    Text("Video Status: \(member.video.status.rawValue)")
                    Text("Audio Status: \(member.audio.status.rawValue)")
                    Text("Audio Level: \(speakerInfo.audioLevel)")
                }
                
            }
            if user.data.clientId != member.member.userID {
                VStack(alignment: .leading) {
                    Button("kick member") {
                        self.onClick(.kick)
                    }
                    Button("block member") {
                        self.onClick(.block)
                    }
                    
                }.buttonStyle(PlainButtonStyle())
            }
        }.onReceive(conference.data.$speakers.receive(on: DispatchQueue.main)){ value in
            self.speakerInfo = value.first { speaker in speaker.userId == member.member.userID } ?? Speaker(userId: "", audioLevel: 0, local: false)
        }
    }
}

