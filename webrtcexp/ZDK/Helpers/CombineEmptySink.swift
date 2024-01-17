//
//  CombineEmptySink.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 02/01/2024.
//

import Foundation
import Combine

public extension Publisher where Self.Failure == Never {
    func emptySink() -> AnyCancellable {
        sink(receiveValue: { _ in })
    }
}
