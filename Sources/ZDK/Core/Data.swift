//
//  Data.swift
//  ZDK
//
//  Created by Patryk Rogalski on 24/01/2024.
//

import Foundation
import zdkpb
import Combine
import SwiftProtobuf


public class DataRepository {
    
    internal func handleUpdate<T : SwiftProtobuf.Message>(_ arr: NSArray, subject: CurrentValueSubject<[T], Never>, fromJSON: Bool = false) where T: Equatable {
        do {
            let values = try (arr as! Array<Array<UInt8>>).map {data in
                return try !fromJSON ? T.init(serializedData: Data(data)) : T.init(jsonUTF8Data: Data(data))
            }
            
            if subject.value != values {
                subject.send(values)
            }
            
        } catch {
            fatalError("failed to deserialize objects: \(error) for type \(T.protoMessageName).")
        }
    }
    
    internal func handleUpdate<T : SwiftProtobuf.Message>(_ arr: NSArray, variable: inout [T], fromJSON: Bool = false) where T: Equatable {
        do {
            let values = try (arr as! Array<Array<UInt8>>).map {data in
                return try !fromJSON ? T.init(serializedData: Data(data)) : T.init(jsonUTF8Data: Data(data))
            }
            
            if variable != values {
                variable = values
            }
            
        } catch {
            fatalError("failed to deserialize objects: \(error) for type \(T.protoMessageName).")
        }
    }
    
    internal func handleUpdate(_ arr: NSArray, subject: CurrentValueSubject<[String], Never>) {
        guard let stringArray = arr as? [String] else {
            print("Error: Array does not contain strings")
            return
        }

        if subject.value != stringArray {
            subject.send(stringArray)
        }
    }
    
    internal func handleUpdate(_ arr: NSArray, variable: inout [String]) {
        guard let stringArray = arr as? [String] else {
            print("Error: Array does not contain strings")
            return
        }

        if variable != stringArray {
            variable = stringArray
        }
    }
    
    internal func deserialize<T: SwiftProtobuf.Message>(_ arr: NSArray) throws -> [T] where T: Equatable {
        do {
            let values: [T] = try (arr as! Array<Array<UInt8>>).map { data in
                return try T.init(serializedData: Data(data))
            }
            return values
        } catch {
            fatalError("failed to deserialize objects: \(error) for type \(T.protoMessageName).")
        }
    }
}
