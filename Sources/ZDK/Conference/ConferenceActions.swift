//
//  ConferenceActions.swift
//  ZDK
//
//  Created by Patryk Rogalski on 23/02/2024.
//

import Foundation

@globalActor public actor ConferenceActionsActor {
    public static var shared = ConferenceActionsActor()
}

public protocol ConferenceActions {
    /// Sets audio codecs
    ///
    /// Configures the audio codecs for media transmission, affecting stream quality and device compatibility.
    ///
    /// - Parameters:
    ///     - codecs: List of codecs in order of preference, if set to nil the list of codecs will reset to default.
    ///
    /// - Throws: `ConferenceError.setCodecs` if the new list of codecs is empty.
    @ConferenceActionsActor func setAudioCodecs(codecs: [Codec]?) throws
    
    /// Sets video codecs
    ///
    /// Configures the videos codecs for media transmission, affecting stream quality and device compatibility.
    /// For example:
    /// ```swift
    /// try? conference.actions.setVideoCodecs([.AV1, .VP9, .VP8])
    /// ```
    /// If the `codecs` is set to `[.AV1, .VP9, .VP8]` by default all devices capable of using AV1 codec will use it.
    /// In case if a new user joins with a device not capable of using AV1, all users will automatically be downgraded to VP9, or VP8 depending on the circumstances.
    ///
    /// - Parameters:
    ///     - codecs: List of codecs in order of preference, if set to nil the list of codecs will reset to default.
    ///
    /// - Throws: `ConferenceError.setCodecs` if the new list of codecs is empty.
    @ConferenceActionsActor func setVideoCodecs(codecs: [Codec]?) throws
    
    /// Sets max upload bitrate
    ///
    /// Adjusts the maximum bitrate for the client's outgoing media streams, optimizing bandwidth usage and maintaining stream quality.
    ///
    /// - Parameters:
    ///     - bitrate: The maximum streaming rate in bits per second, min value is `1` and max is `4_000_000`.
    ///
    /// - Throws: `ConferenceError.setClientMaxBitrate` if the new bitrate falls outside the constraints.
    @ConferenceActionsActor func setClientMaxBitrate(bitrate: Int?) throws
    
    /// Sets User Volume
    ///
    /// It gives the client possibility to change base volume of conference participants.
    ///
    /// - Parameters:
    ///     - userId: Id of the targeted user.
    ///     - volume: Value in range 0 - 1.
    ///
    /// - Throws: `ConferenceError.setVolume` if value is out of range or it was attempted to be used on the local user, or `ConferenceError.userNotFound` if user is not found.
    @ConferenceActionsActor func setUserVolume(userId: String, volume: Double) throws
    
    /// Gets User Volume
    ///
    /// It gives the client possibility to get the current volume for their audio track.
    ///
    /// - Parameters:
    ///     - userId: Id of the targeted user.
    ///
    /// - Returns: Current volume value for the user. If the selected user is not sending any audio the returned value will always be `1`.
    ///
    /// - Throws: `ConferenceError.userNotFound` if user is not found.
    @ConferenceActionsActor func getUserVolume(userId: String) throws -> Double
}

class _ConferenceActions: ConferenceActions {
    
    let parent: _ConferenceModule
    private var trackIdVolumeInitMap: [String:Bool] = [:]
    
    init(parent: _ConferenceModule) {
        self.parent = parent
    }
    
    internal func connect(sender: Bool = true, receiver: Bool = true){
        self.parent.concurrentQueue.async {
            Task {
                do {
                    try await withThrowingTaskGroup(of: (Void).self) { group in
                        if self.parent.data.receiver == nil && receiver {
                            let receiver = ReceiverPeerConnection(websocket: self.parent.websocket, device: self.parent.device, room: self.parent.room, data: self.parent.data)
                            self.parent.data.receiver = receiver
                            group.addTask {
                                do {
                                    try await receiver.connect()
                                } catch {
                                    _ConferenceModule.logger.error("[receiver] failed to connect with sfu: \(error)")
                                    receiver.close()
                                    self.parent.data.receiver = nil
                                }
                                
                                return
                            }
                        }
                        
                        if self.parent.data.sender == nil && sender {
                            let sender = SenderPeerConnection(websocket: self.parent.websocket, device: self.parent.device, streamsService: self.parent.streamsService, data: self.parent.data)
                            self.parent.data.sender = sender
                            group.addTask {
                                do {
                                    try await sender.connect()
                                } catch {
                                    _ConferenceModule.logger.error("[sender] failed to connect with sfu: \(error)")
                                    sender.close()
                                    self.parent.data.sender = nil
                                }
                            }
                        }
                        
                        for try await (_) in group {}
                        
                    }
                }catch{
                    print("_ConferenceActions connect failed: \(error)");
                }
                
                
            }
        }
    }
    
    func setAudioCodecs(codecs: [Codec]?) throws {
        let codecs = codecs ?? defaultAudioCodecs
        if codecs.count < 1 {
            throw ConferenceError.setCodecs(error: "At least one audio codec is required.")
        }
        
        self.parent.data.audioCodecs = codecs
    }
    
    func setVideoCodecs(codecs: [Codec]?) throws {
        let codecs = codecs ?? defaultVideoCodecs
        if codecs.count < 1 {
            throw ConferenceError.setCodecs(error: "At least one video codec is required.")
        }
        
        self.parent.data.videoCodecs = codecs
    }
    
    func setClientMaxBitrate(bitrate: Int?) throws {
        if let bitrate = bitrate {
            if bitrate < 1 || bitrate > 4_000_000 {
                throw ConferenceError.setClientMaxBitrate(error: "Value out of range. The value must be between 1 - 4_000_000")
            }
        }
        
        self.parent.data.maxCameraSenderBitrate = bitrate ?? defaultMaxCameraSenderBitrate
    }
    
    func setUserVolume(userId: String, volume: Double) throws {
        if self.parent.data.userData.clientId == userId {
            throw ConferenceError.setVolume(error: "Can not perform this action on yourself.")
        }
        
        if (volume > 1 || volume < 0) {
              throw ConferenceError.setVolume(error: "Can not perform this action (setUserVolume) using value out of range.")
        }
        
        guard let memberWithMedia = (self.parent.data.membersWithMedia.first { mwm in mwm.member.userID == userId }) else {
            throw ConferenceError.userNotFound
        }
        
        memberWithMedia.audio.track?.source.volume = volume
    }
    
    func getUserVolume(userId: String) throws -> Double {
        guard let memberWithMedia = (self.parent.data.membersWithMedia.first { mwm in mwm.member.userID == userId }) else {
            throw ConferenceError.userNotFound
        }
        
        let initilized = self.trackIdVolumeInitMap.contains { (key: String, value: Bool) in
            return key == memberWithMedia.audio.track?.trackId
        }
        
        if !initilized && memberWithMedia.audio.track != nil {
            memberWithMedia.audio.track!.source.volume = 1
            self.trackIdVolumeInitMap[memberWithMedia.audio.track!.trackId] = true
        }
        
        return memberWithMedia.audio.track?.source.volume ?? 1
    }
}
