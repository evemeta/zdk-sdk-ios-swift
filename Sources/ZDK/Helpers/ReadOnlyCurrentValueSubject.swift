//
//  ReadOnlyCurrentValueSubject.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 12/12/2023.
//

import Foundation
import Combine

public class ReadOnlyCurrentValueSubject<Output, Failure>: Publisher where Failure : Error {
    
    internal let currentValueSubject: CurrentValueSubject<Output, Failure>
    
    public var value: Output {
        get { currentValueSubject.value }
    }
    
    public init(_ value: CurrentValueSubject<Output, Failure>) {
        currentValueSubject = value
    }
    
    public func receive<S>(subscriber: S) where S : Subscriber, Failure == S.Failure, Output == S.Input {
        currentValueSubject.receive(subscriber: subscriber)
    }
}
