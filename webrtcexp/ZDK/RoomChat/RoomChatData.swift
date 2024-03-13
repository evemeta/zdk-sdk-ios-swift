//
//  RoomChatData.swift
//  webrtcexp
//
//  Created by Sylwia Fluder on 08/03/2024.
//

import Foundation
import Combine
import zdkpb

public class RoomChatData: DataRepository {
    let coreData: CoreData
    let wsData: WebSocketData
    let chatData: ChatData
    
    public let chatId = CurrentValueSubject<String?, Never>(nil)
    
    init(coreData: CoreData, wsData: WebSocketData, chatData: ChatData) {
        self.coreData = coreData
        self.wsData = wsData
        self.chatData = chatData
    }
    
    var chat: ChatInfo? {
        get {
            return self.chatData.chats.value.first { $0.id == chatId.value }
        }
    }
    
    var chatStatus: ChatStatus? {
        get {
            return self.chatData.chats.value.first { $0.id == chatId.value }?.status
        }
    }
    
    var chatMessages: [ChatMessage] {
        get {
            return self.chatData.chats.value.first { $0.id == chatId.value }?.messages ?? []
        }
    }
    
    var chatMetadata: [String: AnyObject] {
        get {
            return self.chatData.chats.value.first { $0.id == chatId.value }?.metadata ?? [:]
        }
    }
    
    var chatSyncStatuses: SyncStatuses? {
        get {
            return self.chatData.chats.value.first { $0.id == chatId.value }?.syncStatuses
        }
    }
    
    var clientChatMemberMetadata: [String: AnyObject] {
        get {
            return self.chatData.chats.value.first { $0.id == chatId.value }?.clientChatMemberMetadata ?? [:]
        }
    }
    
    var clientChatMemberRestrictions: [Chat_Members_Public_Server_V1_Restriction] {
        get {
            return self.chatData.chats.value.first { $0.id == chatId.value }?.clientChatMemberRestrictions ?? []
        }
    }
    
    var isChatSyncing: Bool? {
        get {
            return self.chatData.chats.value.first { $0.id == chatId.value }?.status != .ready
        }
    }
}
