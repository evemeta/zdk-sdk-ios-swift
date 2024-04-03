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
    let roomData: RoomData
    
    var chatId: CurrentValueSubject<String?, Never> {
        get {
            return roomData.chatId
        }
    }
    
    init(coreData: CoreData, wsData: WebSocketData, chatData: ChatData, roomData: RoomData) {
        self.coreData = coreData
        self.wsData = wsData
        self.chatData = chatData
        self.roomData = roomData
    }
    
    public func getChat() -> AnyPublisher<ChatInfo?, Never> {
        return roomData.chatId
            .combineLatest(chatData.chats)
            .map { id, chats -> ChatInfo? in
                guard let id = id else { return nil }
                return chats.first { $0.id == id }
            }
            .eraseToAnyPublisher()
    }
    
    public func getChatStatus() -> AnyPublisher<ChatStatus?, Never> {
        return chatId
            .combineLatest(chatData.chats)
            .map { id, chats -> ChatStatus? in
                guard let id = id else { return nil }
                return chats.first { $0.id == id }?.status
            }
            .eraseToAnyPublisher()
    }
    
    public func getChatMessages() -> AnyPublisher<[ChatMessage], Never> {
        return chatId
            .combineLatest(chatData.chats)
            .map { id, chats -> [ChatMessage] in
                guard let id = id else { return [] }
                return chats.first { $0.id == id }?.messages ?? []
            }
            .eraseToAnyPublisher()
    }
    
    public func getChatMetadata() -> AnyPublisher<[String: AnyObject], Never> {
        return chatId
            .combineLatest(chatData.chats)
            .map { id, chats -> [String: AnyObject] in
                guard let id = id else { return [:] }
                return chats.first { $0.id == id }?.metadata ?? [:]
            }
            .eraseToAnyPublisher()
    }
    
    public func getChatSyncStatuses() -> AnyPublisher<SyncStatuses?, Never> {
        return chatId
            .combineLatest(chatData.chats)
            .map { id, chats -> SyncStatuses? in
                guard let id = id else { return nil }
                return chats.first { $0.id == id }?.syncStatuses
            }
            .eraseToAnyPublisher()
    }
    
    public func getClientChatMemberMetadata() -> AnyPublisher<[String: AnyObject], Never> {
        return chatId
            .combineLatest(chatData.chats)
            .map { id, chats -> [String: AnyObject] in
                guard let id = id else { return [:] }
                return chats.first { $0.id == id }?.clientChatMemberMetadata ?? [:]
            }
            .eraseToAnyPublisher()
    }
    
    public func getClientChatMemberMetadata() -> AnyPublisher<[Chat_Members_Public_Server_V1_Restriction], Never> {
        return chatId
            .combineLatest(chatData.chats)
            .map { id, chats -> [Chat_Members_Public_Server_V1_Restriction] in
                guard let id = id else { return [] }
                return chats.first { $0.id == id }?.clientChatMemberRestrictions ?? []
            }
            .eraseToAnyPublisher()
    }
    
    public func isChatSyncing() -> AnyPublisher<Bool?, Never> {
        return chatId
            .combineLatest(chatData.chats)
            .map { id, chats -> Bool? in
                guard let id = id else { return nil }
                return chats.first { $0.id == id }?.status != .ready
            }
            .eraseToAnyPublisher()
    }
}
