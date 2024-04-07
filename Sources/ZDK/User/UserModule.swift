//
//  UserModule.swift
//  ZDK
//
//  Created by Patryk Rogalski on 31/01/2024.
//

import Foundation

import Foundation
import os
import Combine
import WebKit

public enum UserError: Error {
    case alreadyOpen
    case alreadyClosed
    case failedToOpen(messsage: String)
    case failedToClose(messsage: String)
}

/// UserModule
///
/// The User module is the primary module responsible for connecting the user to the ZDK system.
/// It requires a `token` to establish a connection and provides various actions and data accessors to manage and retrieve user-related information.
public protocol UserModule {
    var data: UserData { get }
    var actions: UserActions { get }
    
    /// Destroys Module
    ///
    /// Use this function if you're planning to not use any of the functions in this module.
    /// This will clean up everything to the state as if it was never used.
    /// However, keep in mind that if you destroy a module that is used by another one as a dependency it will break.
    func destroy()
}

public func createUserModule(core: CoreModule) -> UserModule {
    return _UserModule(core: core)
}

class _UserModule: Module<UserEvents>, UserModule {
    private static let logger = Logger(subsystem: "com.evemeta.zdk", category: String(describing: UserModule.self))
    
    let _data: UserData
    public internal(set) lazy var actions: UserActions = { _UserActions(parent: self) }()
    var webviewBridge: WebViewUserBridgeHandler
    
    var data: UserData {
        get {
            return self._data
        }
    }
    
    init(core: CoreModule) {
        self._data = UserData(coreData: core.data)
        self.webviewBridge = WebViewUserBridgeHandler(webview: (core as! WebViewCoreModule).webview, data: self._data)
    }
    
}
