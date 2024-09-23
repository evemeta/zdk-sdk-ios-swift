//
//  ChatEvents.swift
//  ZDK
//
//  Created by Sylwia Fluder on 15/03/2024.
//

import Foundation
import zdkpb
import Combine

public protocol ChatEvents: AnyObject {
    func onNewMessage(message: ChatMessage)
}


public extension ChatEvents {
    func onNewMessage(message: ChatMessage) {}
}
