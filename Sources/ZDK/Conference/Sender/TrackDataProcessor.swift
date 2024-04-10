//
//  StreamTrackManager.swift
//  ZDK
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
                _ConferenceModule.logger.debug("Camera Transceiver max bitrate set to: \(value)")
                self.cameraTransceiver.sender.parameters.encodings[0].maxBitrateBps = value as NSNumber
            }
            .store(in: &self.cancellableSet)
        self.device.data.$localVideoTrack
            .sink { track in
                _ConferenceModule.logger.debug("Camera Transceiver Track is now set to: \(String(describing: track))")
                self.cameraTransceiver.sender.track = track
            }
            .store(in: &self.cancellableSet)
        self.device.data.$localAudioTrack
            .sink { track in
                _ConferenceModule.logger.debug("Microphone Transceiver Track is now set to: \(String(describing: track))")
                self.microphoneTransceiver.sender.track = track
            }
            .store(in: &self.cancellableSet)
    }
}



