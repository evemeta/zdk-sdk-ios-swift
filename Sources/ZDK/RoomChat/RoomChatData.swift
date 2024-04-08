//
//  RoomChatData.swift
//  ZDK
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
    
    public var chatId: Published<String?>.Publisher {
        get {
            return roomData.$chatId
        }
    }
    
    init(coreData: CoreData, wsData: WebSocketData, chatData: ChatData, roomData: RoomData) {
        self.coreData = coreData
        self.wsData = wsData
        self.chatData = chatData
        self.roomData = roomData
    }
    
    public func getChat() -> AnyPublisher<ChatInfo?, Never> {
        return roomData.$chatId
            .combineLatest(chatData.$chats)
            .map { id, chats -> ChatInfo? in
                guard let id = id else { return nil }
                return chats.first { $0.id == id }
            }
            .eraseToAnyPublisher()
    }
    
    /// Retrieves the status of the room chat.
    ///
    /// Retrieves the status of the room chat, indicating its current state: 'loading' signifies the chat is initializing, 'ready' means the chat is available for use, and 'reloading' shows the chat is refreshing or updating its content.
    ///
    /// - Returns: Publisher with ChatStatus
    public func getChatStatus() -> AnyPublisher<ChatStatus?, Never> {
        return chatId
            .combineLatest(chatData.$chats)
            .map { id, chats -> ChatStatus? in
                guard let id = id else { return nil }
                return chats.first { $0.id == id }?.status
            }
            .eraseToAnyPublisher()
    }
    
    /// Retrieves chat messages for room chat.
    ///
    /// Fetches the messages from the room chat.
    ///
    /// - Returns: Publisher with [ChatMessage]
    public func getChatMessages() -> AnyPublisher<[ChatMessage], Never> {
        return chatId
            .combineLatest(chatData.$chats)
            .map { id, chats -> [ChatMessage] in
                guard let id = id else { return [] }
                return chats.first { $0.id == id }?.messages ?? []
            }
            .eraseToAnyPublisher()
    }
    
    /// Gets metadata of the current user in room chat.
    ///
    /// This retrieves metadata specific to the room chat itself, this is for any custom attribiutes that you may set.
    ///
    /// - Returns: Publisher with metadata in a format of a dictionary [String: AnyObject]
    public func getChatMetadata() -> AnyPublisher<[String: AnyObject], Never> {
        return chatId
            .combineLatest(chatData.$chats)
            .map { id, chats -> [String: AnyObject] in
                guard let id = id else { return [:] }
                return chats.first { $0.id == id }?.metadata ?? [:]
            }
            .eraseToAnyPublisher()
    }
    
    /// Synchronization status of the room chat.
    ///
    /// Returns the synchronization status of the room chat, which can be 'idle' if there are no current sync processes, 'loading' if the chat is in the process of synchronizing.
    ///
    /// - Returns: Publisher with SyncStatuses
    public func getChatSyncStatuses() -> AnyPublisher<SyncStatuses?, Never> {
        return chatId
            .combineLatest(chatData.$chats)
            .map { id, chats -> SyncStatuses? in
                guard let id = id else { return nil }
                return chats.first { $0.id == id }?.syncStatuses
            }
            .eraseToAnyPublisher()
    }
    
    /// Gets metadata of the curernt user in the room chat.
    ///
    /// This feature retrieves metadata specific to a user within the room chat, such as their role, status, or any custom attributes that define their participation in the chat.
    ///
    /// - Returns: Publisher with metadata in a format of a dictionary [String: AnyObject]
    public func getClientChatMemberMetadata() -> AnyPublisher<[String: AnyObject], Never> {
        return chatId
            .combineLatest(chatData.$chats)
            .map { id, chats -> [String: AnyObject] in
                guard let id = id else { return [:] }
                return chats.first { $0.id == id }?.clientChatMemberMetadata ?? [:]
            }
            .eraseToAnyPublisher()
    }
    
    /// Returns a list of member restrictions for the room chat.
    ///
    /// Obtains information about any restrictions placed on a user's actions within the room chat, detailing the limitations on their ability to send messages or perform other chat-related activities.
    ///
    /// - Returns: Publisher with list of restrictions for the chat.
    public func getClientChatMemberRestrictions() -> AnyPublisher<[ChatMemberRestriction], Never> {
        return chatId
            .combineLatest(chatData.$chats)
            .map { id, chats -> [ChatMemberRestriction] in
                guard let id = id else { return [] }
                return chats.first { $0.id == id }?.clientChatMemberRestrictions ?? []
            }
            .eraseToAnyPublisher()
    }
    
    /// Returns a publisher with room chat sync status
    ///
    /// This function checks if a chat is currently in the process of synchronizing data, such as messages or updates.
    ///
    /// - Returns: Publisher with a boolean value indicating the syncing state: true if the chat is syncing, or false if it is not.
    public func isChatSyncing() -> AnyPublisher<Bool?, Never> {
        return chatId
            .combineLatest(chatData.$chats)
            .map { id, chats -> Bool? in
                guard let id = id else { return nil }
                return chats.first { $0.id == id }?.status != .ready
            }
            .eraseToAnyPublisher()
    }
}
