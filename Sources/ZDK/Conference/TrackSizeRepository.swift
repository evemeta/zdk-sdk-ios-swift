//
//  TrackSizeRepository.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 02/04/2024.
//

import Foundation

class TrackSizeRepository {
    static let sharedInstance: TrackSizeRepository = TrackSizeRepository()
    
    @Published var visibleTracks: [String:CGSize] = [:]
}
