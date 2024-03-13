//
//  StreamTrackManager.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 26/12/2023.
//

import Foundation
import zdkpb
import Combine
import CombineExt

extension SenderPeerConnection {
    func setupTrackListeners(){
        self.data.$maxCameraSenderBitrate
            .sink { value in
                print("max bitrate set to: \(value)")
                self.cameraTransceiver.sender.parameters.encodings[0].maxBitrateBps = value as NSNumber
            }
            .store(in: &self.cancellableSet)
        self.device.data.$localVideoTrack
            .sink { track in
                print("cameraTransceiver will new be set to: \(String(describing: track))")
                self.cameraTransceiver.sender.track = track
            }
            .store(in: &self.cancellableSet)
        self.device.data.$localAudioTrack
            .sink { track in
                print("microphoneTransceiver will new be set to: \(String(describing: track))")
                self.microphoneTransceiver.sender.track = track
            }
            .store(in: &self.cancellableSet)
    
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
        
        self.connectionState
            .first(where: { $0 == .connected })
            .sink { state in
                StreamTrackManager
                    .start(conferenceData: self.data, streamsService: self.streamsService, kind: .video, hasStream: hasVideoStream)
                    .sink(receiveValue:  { status in
                        print("stream status changed (video)")
                    })
                    .store(in: &self.cancellableSet)
                StreamTrackManager
                    .start(conferenceData: self.data, streamsService: self.streamsService, kind: .audio, hasStream: hasAudioStream)
                    .sink(receiveValue:  { status in
                        print("stream status changed (audio)")
                    })
                    .store(in: &self.cancellableSet)
        }.store(in: &self.cancellableSet)
    }
}


class StreamTrackManager {
    static func start(conferenceData: ConferenceData, streamsService: StreamsService, kind: StreamKind, hasStream: AnyPublisher<Bool?, Never>) -> AnyPublisher<Room_Streams_Public_Server_V1_Status, Never> {
        let updateStream: (String, Room_Streams_Public_Server_V1_Status) async throws -> () = {streamId, streamStatus in
            print("updateStream")
            try await streamsService.update(Room_Streams_Public_Server_V1_UpdateRequest.with {
                $0.status = .with {
                    $0.value = streamStatus
                }
                $0.id = streamId
            })
        }
        
        let createStream: (Room_Streams_Public_Server_V1_Status) async throws -> () = { streamStatus in
            print("createStream")
            try await streamsService.create(Room_Streams_Public_Server_V1_CreateRequest.with {
                $0.status = streamStatus
                $0.roomID = conferenceData.roomData.roomId!
                $0.kind = kind
            })
        }
        
        let serialQueue = conferenceData.sender!.serialQueue
        return hasStream
            .combineLatest(conferenceData.$conferenceSyncStatuses)
            .filter { $1.streams == .idle}
            .receive(on: serialQueue)
            .debounce(for: .milliseconds(100), scheduler: serialQueue)
            .compactMap { $0.0 }
            .removeDuplicates()
            .map { hasStream in
                let newStatus: Room_Streams_Public_Server_V1_Status = hasStream ? .enabled : .disabled
                let localStream = conferenceData.getClientStream(kind)
                Task{
                    try? await (localStream != nil ? updateStream(localStream!.id, newStatus) : createStream(newStatus))
                }
                print(" === STREAM VALUE CHANGED === ")
                return newStatus
            }
            .eraseToAnyPublisher()
    
    }
}
