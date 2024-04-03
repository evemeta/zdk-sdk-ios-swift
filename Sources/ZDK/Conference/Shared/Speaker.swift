//
//  Speaker.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 02/04/2024.
//

import Foundation

public struct Speaker {
    public let userId: String
    public let audioLevel: Double
    public let local: Bool
    
    public static let zero: Speaker = Speaker(userId: "", audioLevel: 0, local: false)
}
