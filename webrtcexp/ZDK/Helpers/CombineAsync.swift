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
            let id = Int.random(in: 0 ... 1000)
            var receivedValue = false
            var shouldCancel = false
            print2("[\(id)] ASYNC start")
            
            cancellable = first()
                .sink { result in
                    switch result {
                    case .finished:
                        print2("[\(id)] ASYNC .finished \(result)")
                        break
                    case let .failure(error):
                        print2("[\(id)] ASYNC .failure \(error)")
                        continuation.resume(throwing: error)
                    }
                    
                    if receivedValue {
                        cancellable?.cancel()
                    }else{
                        shouldCancel = true
                    }
                    print2("[\(id)] ASYNC complete rv: \(receivedValue)")
                } receiveValue: { value in
                    receivedValue = true
                    print2("[\(id)] ASYNC (sc: \(shouldCancel) receiveValue: \(value)")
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
                        print2("ASYNC .finished 2 \(result)")
                        break
                    case let .failure(error):
                        print2("ASYNC .failure \(error)")
                        continuation.resume(throwing: error)
                    }
                    cancellable?.cancel()
                    print2("ASYNC complete")
                } receiveValue: { value in
                    print2("ASYNC receiveValue: \(value)")
                    continuation.resume(with: .success(value))
                }
        }
    }
}
