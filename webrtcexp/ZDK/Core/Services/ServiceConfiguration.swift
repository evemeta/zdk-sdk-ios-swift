//
//  ServiceConfig.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 26/12/2023.
//

import Foundation
import NIO

struct ServiceConfiguration {
    let hostAddress: String
    let token: ReadOnlyCurrentValueSubject<String?, Never>
    let group: EventLoopGroup
}
