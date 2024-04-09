//
//  ConferenceStreamTrackManager.swift
//  ZDK
//
//  Created by Patryk Rogalski on 21/03/2024.
//

import Foundation
import WebRTC
import zdkpb
import Combine

extension _ConferenceModule {
    func startStreamTrackManager(){
        let hasVideoStream = Publishers
            .CombineLatest(self.device.data.deviceAuth[.video]!, self.device.data.$localVideoTrack)
            .map { (deviceStatus, track) in
                return deviceStatus == .authorized ? (track == nil ? false : true) : nil
            }
            .eraseToAnyPublisher()
        let hasAudioStream = Publishers
            .CombineLatest(self.device.data.deviceAuth[.audio]!, self.device.data.$localAudioTrack)
            .map { (deviceStatus, track) in
                return deviceStatus == .authorized ? (track == nil ? false : true) : nil
            }
            .eraseToAnyPublisher()
        
        ConferenceStreamTrackManager
            .start(conference: self, kind: .video, hasStream: hasVideoStream)
            .sink(receiveValue:  { status in
                print("stream status changed (video)")
            })
            .store(in: &self.cancellableSet)
        ConferenceStreamTrackManager
            .start(conference: self, kind: .audio, hasStream: hasAudioStream)
            .sink(receiveValue:  { status in
                print("stream status changed (audio)")
            })
            .store(in: &self.cancellableSet)
    }
}

class ConferenceStreamTrackManager {
    static func start(conference: _ConferenceModule, kind: StreamKind, hasStream: AnyPublisher<Bool?, Never>) -> AnyPublisher<Room_Streams_Public_Server_V1_Status, Never> {
        let updateStream: (String, Room_Streams_Public_Server_V1_Status) async throws -> () = {streamId, streamStatus in
            print("updateStream")
            _ = try await conference.streamsService.update(Room_Streams_Public_Server_V1_UpdateRequest.with {
                $0.status = .with {
                    $0.value = streamStatus
                }
                $0.id = streamId
            })
        }
        
        let createStream: (Room_Streams_Public_Server_V1_Status) async throws -> () = { streamStatus in
            print("createStream")
            _ = try await conference.streamsService.create(Room_Streams_Public_Server_V1_CreateRequest.with {
                $0.status = streamStatus
                $0.roomID = conference.data.roomData.roomId!
                $0.kind = kind
            })
        }
        
        let serialQueue = conference.serialQueue
        return hasStream
            .combineLatest(conference.data.$conferenceSyncStatuses, conference.room.data.$roomId)
            .filter { $1.streams == .idle && $2 != nil}
            .receive(on: serialQueue)
            .debounce(for: .milliseconds(100), scheduler: serialQueue)
            .compactMap { $0.0 }
            .removeDuplicates()
            .map { hasStream in
                let newStatus: Room_Streams_Public_Server_V1_Status = hasStream ? .enabled : .disabled
                let localStream = conference.data.getClientStream(kind)
                Task{
                    try? await (localStream != nil ? updateStream(localStream!.id, newStatus) : createStream(newStatus))
                }
                print(" === STREAM VALUE CHANGED === ")
                return newStatus
            }
            .eraseToAnyPublisher()
    
    }
}
