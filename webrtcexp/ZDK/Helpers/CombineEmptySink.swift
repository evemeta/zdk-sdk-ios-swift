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

extension Publisher {
    func tap(using action: @escaping (Output) throws -> Void) -> Publishers.TryMap<Self, Output> {
        tryMap { output in
            try action(output)
            return output
        }
    }
    
    func tap(using action: @escaping () throws -> Void) -> Publishers.TryMap<Self, Output> {
        tryMap { output in
            try action()
            return output
        }
    }
}
