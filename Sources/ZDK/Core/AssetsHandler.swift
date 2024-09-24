//
//  AssetsHandler.swift
//  ZDK
//
//  Created by Patryk Rogalski on 24/09/2024.
//

import Foundation
import WebKit
import MobileCoreServices
import os
import UniformTypeIdentifiers

extension String: Error {}

class AssetsHandler: NSObject, WKURLSchemeHandler {

    func webView(_ webView: WKWebView, start urlSchemeTask: WKURLSchemeTask) {
        let url = urlSchemeTask.request.url!
        print2(url.absoluteString)
        let pathArr = url.path.components(separatedBy: ".")
        print("path \(url.path)")
        print("arr1 \(pathArr)")
        let forResource: String = pathArr[0]
        let fileExt = pathArr[1...].joined(separator: ".")
        
        print("fileExt \(fileExt)")

        print("forResource \(forResource)")
        print("====")

        let bundlePath = Bundle.module.path(forResource: forResource, ofType: fileExt, inDirectory: "Web")
        if bundlePath == nil {
            print("cannot load the given url: \(forResource)\(fileExt)")
//            throw "cannot load the given url: \(forResource)\(fileExt)"
            return
        }

        let ofType: String? = pathArr.count > 1 ? pathArr[pathArr.count - 1] : nil
        let fileExtension: CFString = ofType! as CFString
        
    
        guard
            let extUTI = UTTypeCreatePreferredIdentifierForTag(kUTTagClassFilenameExtension, fileExtension, nil)?.takeUnretainedValue()
        else { return }

        guard let mimeUTI: NSString = UTTypeCopyPreferredTagWithClass(extUTI, kUTTagClassMIMEType)?.takeRetainedValue()
        else { return }

        let mimeType: String = mimeUTI as String
        do {
            let data: Data = try NSData(contentsOfFile: bundlePath!) as Data
            let urlResponse = HTTPURLResponse(url: url, mimeType: mimeType, expectedContentLength: data.count, textEncodingName: "utf8")
            
            urlSchemeTask.didReceive(urlResponse)
            urlSchemeTask.didReceive(data)
            urlSchemeTask.didFinish()
        }  catch _ as NSError {
            return
        }

    }

    func webView(_ webView: WKWebView, stop urlSchemeTask: WKURLSchemeTask) {
    }
}
