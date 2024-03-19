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

private let userAgent = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.1 Mobile/15E148 Safari/604.1"

public func createCore(host: String) -> Core {
    return WebViewCore(host: host)
}

class WebViewCore: Core {
    static let logger = Logger(subsystem: "com.evemeta.zdk", category: String(describing: WebViewCore.self))
    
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
        let clock = ContinuousClock()
        let webConfiguration = WKWebViewConfiguration()
        webConfiguration.setValue(true, forKey: "_allowUniversalAccessFromFileURLs")
//        webConfiguration.allowsInlineMediaPlayback = true
//        webConfiguration.mediaTypesRequiringUserActionForPlayback = []
        self._data = CoreData(host: host)
        self._serviceConfiguration = ServiceConfiguration(hostAddress: host, coreData: self._data, group: PlatformSupport.makeEventLoopGroup(loopCount: 1))
        self.webview = WKWebView(frame: .zero, configuration: webConfiguration)
        self.webview.isInspectable = true
        self.webview.customUserAgent = userAgent
        self.webview.configuration.defaultWebpagePreferences.allowsContentJavaScript = true
        self.webviewBridge = WebViewCoreBridgeHandler(webview: self.webview)
        DispatchQueue.global().async {
            
        }
        
        let result = clock.measure {
            let indexURL = Bundle.main.url(forResource: "index", withExtension: ".html", subdirectory: "web-zdk")!
            self.webview.loadFileURL(indexURL, allowingReadAccessTo: indexURL)
//            self.webview.load(URLRequest(url: URL(string: "https://demo.\(host)/?ios-zdk")!))
        }
        print("core load page took: \(result)")
    }
    
}
