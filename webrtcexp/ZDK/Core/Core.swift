//
//  Core.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 01/02/2024.
//

import Foundation
import Combine



public protocol Core {
    var serviceConfiguration: ServiceConfiguration { get }
    var data: CoreData { get }
}
