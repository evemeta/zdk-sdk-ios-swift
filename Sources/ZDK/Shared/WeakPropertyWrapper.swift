//
//  WeakPropertyWrapper.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 22/02/2024.
//

import Foundation

final class WeakObject<T: AnyObject> {
    private(set) weak var value: T?
    init(_ v: T) { value = v }
}

@propertyWrapper
struct Weak<Element> where Element: AnyObject {
    private var storage = [WeakObject<Element>]()

    var wrappedValue: [Element] {
        get { storage.compactMap { $0.value } }
        set {
            storage = newValue.map { WeakObject($0) }
        }
    }
}
