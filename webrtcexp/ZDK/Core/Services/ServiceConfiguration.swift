//
//  ServiceConfig.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 26/12/2023.
//

import Foundation
import NIO

public struct ServiceConfiguration {
    let hostAddress: String
    let coreData: CoreData
    let group: EventLoopGroup
}
