//
//  UnixNanoToDate.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 15/03/2024.
//

import Foundation

extension Int64 {
    var fromUnixNanoToDate: Date { get {
        return Date(timeIntervalSince1970: TimeInterval(nanoseconds: Double(self)))
    }}
}
