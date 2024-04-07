//
//  AtomicProperty.swift
//
//
//  Created by Patryk Rogalski on 07/04/2024.
//

import Foundation

@propertyWrapper
class AtomicProperty<T> {
    private var _property: T?
    var wrappedValue: T? {
        get {
            var retVal: T?
            lock.sync {
                retVal = _property
            }
            return retVal
        }
        set {
            lock.async(flags: DispatchWorkItemFlags.barrier) {
                self._property = newValue
            }
        }
    }
    
    private let lock: DispatchQueue = {
        var name = "AtomicProperty" + String(Int.random(in: 0...100000))
        let clzzName = String(describing: T.self)
        name += clzzName
        return DispatchQueue(label: name, attributes: .concurrent)
      }()
    
    init(property: T) {
        self.wrappedValue = property
    }
    
}
