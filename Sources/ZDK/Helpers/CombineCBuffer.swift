//
//  CombineCBuffer.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 15/03/2024.
//

import Foundation
import Combine

enum CBufferMode {
    case Buffer
    case Passthrough
}

//enum Either<Left, Right> {
//
//    case left(Left)
//    case right(Right)
//}

func print2(_ msg: String){
    print(msg)
}

extension Publishers {

    struct ControlBuffer<A: Publisher, B: Publisher>: Publisher where A.Failure == B.Failure {

        typealias Output = A.Output
        typealias Failure = A.Failure

        private let a: A
        private let b: B
        private let onControllerReceive: (B.Output) -> CBufferMode
        private let initialMode: CBufferMode

        init(_ a: A, _ b: B, initialMode: CBufferMode, onControllerReceive: @escaping (B.Output) -> CBufferMode) {
            self.a = a
            self.b = b
            self.initialMode = initialMode
            self.onControllerReceive = onControllerReceive
        }

        func receive<S>(subscriber: S) where S : Subscriber, Failure == S.Failure, Output == S.Input {
            let subscription = ControlBufferSubscription(a, b, subscriber: subscriber, initialMode: self.initialMode, onControllerReceive: self.onControllerReceive)
            subscriber.receive(subscription: subscription)
        }
        
    }
}

extension Publishers.ControlBuffer {

    class ControlBufferSubscription<S: Subscriber>: Subscription
        where
        A.Output == S.Input,
        A.Failure == S.Failure,
        B.Failure == S.Failure
    {

        private var aCancellable: AnyCancellable?
        private var bCancellable: AnyCancellable?
        private var mode: CBufferMode
        private var bufferedElements: [A.Output] = []

        init(_ a: A, _ b: B, subscriber: S, initialMode: CBufferMode, onControllerReceive: @escaping (B.Output) -> CBufferMode) {
            self.mode = initialMode
            aCancellable = a.sink(
                receiveCompletion: { completion in
                    subscriber.receive(completion: completion)
                    self.bCancellable?.cancel()
            },
                receiveValue: { output in
                    if self.mode == .Buffer {
                        self.bufferedElements.append(output)
                        return
                    }
                    
                    _ = subscriber.receive(output)
            })
            
            bCancellable = b.sink(
                receiveCompletion: { completion in
                    subscriber.receive(completion: completion)
                    self.aCancellable?.cancel()
            },
                receiveValue: { output in
                    let prevMode = self.mode
                    self.mode = onControllerReceive(output)
                    if prevMode == .Buffer && self.mode == .Passthrough && !self.bufferedElements.isEmpty {
                        while !self.bufferedElements.isEmpty {
                            _ = subscriber.receive(self.bufferedElements.removeFirst())
                        }
                        
                    }
            })
        }

        func request(_ demand: Subscribers.Demand) {}

        func cancel() {
            aCancellable?.cancel()
            bCancellable?.cancel()
        }
    }
    
}

extension Publisher {

    func controlBuffer<P>(_ other: P, initialMode: CBufferMode, onControllerReceive: @escaping (P.Output) -> CBufferMode) -> Publishers.ControlBuffer<Self, P> where P : Publisher, Self.Failure == P.Failure {
        return Publishers.ControlBuffer(self, other, initialMode: initialMode, onControllerReceive: onControllerReceive)
    }
    
    func controlBuffer<P>(_ other: P, onControllerReceive: @escaping (P.Output) -> CBufferMode) -> Publishers.ControlBuffer<Self, P> where P : Publisher, Self.Failure == P.Failure {
        return Publishers.ControlBuffer(self, other, initialMode: .Passthrough, onControllerReceive: onControllerReceive)
    }
    
}
