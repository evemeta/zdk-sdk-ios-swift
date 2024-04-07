//
//  Module.swift
//  ZDK
//
//  Created by Patryk Rogalski on 22/02/2024.
//

import Foundation
import Combine

class Module<T> {
    private var isDestroyed: Bool = false
    var events: [T] {
        get {
            self._events.map { $0 as! T}
        }
    }
    @Weak private var _events: [AnyObject]
    var cancellableSet: Set<AnyCancellable> = []
    
    
    public func addEventListener(_ delegate: T) {
        self._events.append(delegate as AnyObject)
    }
    
    func amIDead(){
        if self.isDestroyed {
            fatalError("This module had been destroyed.")
        }
    }
    
    func destroy() {
        for cancel in cancellableSet {
            cancel.cancel()
        }
        
        self.isDestroyed = true
    }
}
