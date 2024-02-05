//
//  Data.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 24/01/2024.
//

import Foundation
import zdkpb
import Combine
import SwiftProtobuf


public class DataRepository {
    
    internal func handleUpdate<T : SwiftProtobuf.Message>(_ arr: NSArray, subject: CurrentValueSubject<[T], Never>) where T: Equatable {
        do {
            let values = try (arr as! Array<Array<UInt8>>).map {data in
                return try T.init(serializedData: Data(data))
            }
            
            if subject.value != values {
                subject.send(values)
            }
            
        } catch {
            fatalError("failed to deserialize objects: \(error) for type \(T.protoMessageName).")
        }
    }
    
}
