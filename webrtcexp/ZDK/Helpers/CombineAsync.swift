//
//  CombineAsync.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 13/12/2023.
//

import Foundation
import Combine

fileprivate func print2(_ msg: String){
    print(msg)
}

extension Publisher {
    func async() async throws -> Output {
        try await withCheckedThrowingContinuation { continuation in
            var cancellable: AnyCancellable?
            var receivedValue = false
            var shouldCancel = false
            
            cancellable = first()
                .sink { result in
                    switch result {
                    case .finished:
                        break
                    case let .failure(error):
                        continuation.resume(throwing: error)
                    }
                    
                    if receivedValue {
                        cancellable?.cancel()
                    }else{
                        shouldCancel = true
                    }
                } receiveValue: { value in
                    receivedValue = true
                    continuation.resume(with: .success(value))
                }
        }
    }
}

extension AnyPublisher {
    func async() async throws -> Output {
        try await withCheckedThrowingContinuation { continuation in
            var cancellable: AnyCancellable?
            
            cancellable = first()
                .sink { result in
                    switch result {
                    case .finished:
                        break
                    case let .failure(error):
                        continuation.resume(throwing: error)
                    }
                    cancellable?.cancel()
                } receiveValue: { value in
                    continuation.resume(with: .success(value))
                }
        }
    }
}
