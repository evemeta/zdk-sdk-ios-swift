//
//  JSResult.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 04/02/2024.
//

import Foundation

struct JSResult<T> {
    let result: T?
    let error: String?
    
    init(r: Any?){
        guard let dictResult = r as? [String : AnyObject] else {
            fatalError("not a map, cannot convert to jsresult")
        }
        
        guard let error = dictResult["error"]! as? String? else {
            fatalError("unexpected result format")
        }
        
        self.error = error
        if error == nil {
            guard let data = dictResult["result"]! as? T else {
                fatalError("unexpected result format")
            }
            
            self.result = data
        }else{
            self.result = nil
        }
    }
}
