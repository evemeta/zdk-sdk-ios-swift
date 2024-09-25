//
//  WebViewCore.swift
//  ZDK
//
//  Created by Patryk Rogalski on 01/02/2024.
//

import Foundation
import Combine
import WebKit
import GRPC
import os

/// Creates instance of the Core module.
///
/// Core module is required by all other modules, as they all depend on the functionality it provides.
///
/// - Parameters:
///    - host: Host is a string representing the URL used to establish a connection to a specified environment within the ZDK system.
///
public func createCoreModule(host: String) -> CoreModule {
    return WebViewCoreModule(host: host)
}

class WebViewCoreModule: CoreModule {
    static let logger = Logger(subsystem: "com.evemeta.zdk", category: String(describing: WebViewCoreModule.self))
    
    let webview: WKWebView
    let _data: CoreData
    let _serviceConfiguration: ServiceConfiguration
    var webviewBridge: WebViewCoreBridgeHandler
    
    var serviceConfiguration: ServiceConfiguration {
        get {
            return self._serviceConfiguration
        }
    }
    
    var data: CoreData {
        get {
            return self._data
        }
    }
    
    private var onWebViewAttach: [(WKWebView) -> ()] = []
    
    init(host: String) {
        let webConfiguration = WKWebViewConfiguration()
        var pref = WKPreferences()
        if #available(iOS 17.0, *) {
            pref.inactiveSchedulingPolicy = .none
        }
        pref.setValue(true, forKey: "allowFileAccessFromFileURLs")
        webConfiguration.preferences = pref
        webConfiguration.setValue(true, forKey: "allowUniversalAccessFromFileURLs")
        
//        webConfiguration.setURLSchemeHandler(AssetsHandler(), forURLScheme: "x-zdk")
        
        self._data = CoreData(host: host)
        self._serviceConfiguration = ServiceConfiguration(hostAddress: host, coreData: self._data, group: PlatformSupport.makeEventLoopGroup(loopCount: 1))
        self.webview = WKWebView(frame: .zero, configuration: webConfiguration)
        if #available(iOS 16.4, *) {
            self.webview.isInspectable = true
        }

        self.webview.configuration.defaultWebpagePreferences.allowsContentJavaScript = true
        self.webviewBridge = WebViewCoreBridgeHandler(webview: self.webview)
        let indexURL = Bundle.module.url(forResource: "index", withExtension: ".html", subdirectory: "Web")!
        self.webview.loadFileURL(indexURL, allowingReadAccessTo: indexURL.deletingLastPathComponent())
//        self.webview.load(URLRequest(url: URL(string: "x-zdk://localhost/index.html")!))
    }
    
}
