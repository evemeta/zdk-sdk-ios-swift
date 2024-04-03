//
//  WebViewCore.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 01/02/2024.
//

import Foundation
import Combine
import WebKit
import GRPC
import os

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
        webConfiguration.setValue(true, forKey: "_allowUniversalAccessFromFileURLs")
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
    }
    
}
