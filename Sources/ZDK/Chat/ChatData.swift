//
//  ChatData.swift
//  ZDK
//
//  Created by Sylwia Fluder on 14/02/2024.
//

import Foundation
import Combine
import zdkpb

public typealias ChatMemberRestriction = Chat_Members_Public_Server_V1_Restriction

public enum ChatStatus: String {
    case loading = "loading"
    case ready = "ready"
    case reloading = "reloading"
}

public enum ChatSyncStatus: String {
    case loading = "loading"
    case idle = "idle"
}

public enum SendingStatus: String {
    case ready = "ready"
    case loading = "loading"
    case interrupted = "interrupted"
}

public enum UpdateStatus: String {
    case idle = "idle"
    case loading = "loading"
    case interrupted = "interrupted"
}

public enum DeleteStatus: String {
    case idle = "idle"
    case loading = "loading"
    case interrupted = "interrupted"
}

public class ChatMessage: ObservableObject {
    @Published public internal(set) var id: String
    @Published public internal(set) var chatId: String
    @Published public internal(set) var userId: String
    @Published public internal(set) var content: String
    @Published public internal(set) var metadata: [String: AnyObject]
    @Published public internal(set) var sendingStatus: SendingStatus
    @Published public internal(set) var updateStatus: UpdateStatus
    @Published public internal(set) var deleteStatus: DeleteStatus
    @Published public internal(set) var createTime: Int64
    
    public init(chatId: String, id: String, userId: String, content: String, metadata: [String: AnyObject], sendingStatus: SendingStatus, createTime: Int64) {
        self.chatId = chatId
        self.id = id
        self.userId = userId
        self.content = content
        self.metadata = metadata
        self.sendingStatus = sendingStatus
        self.updateStatus = .idle
        self.deleteStatus = .idle
        self.createTime = createTime
    }
    
    public func toString() -> String {
           return """
           ChatMessage:
           ID: \(id)
           Chat ID: \(chatId)
           User ID: \(userId)
           Content: \(content)
           Metadata: \(metadata)
           Sending Status: \(sendingStatus)
           Update Status: \(updateStatus)
           Delete Status: \(deleteStatus)
           Create Time: \(createTime)
           """
       }
}

extension ChatMessage: Identifiable, Hashable {
    public static func == (lhs: ChatMessage, rhs: ChatMessage) -> Bool {
           lhs.id == rhs.id && lhs.chatId == rhs.chatId && lhs.userId == rhs.userId &&
           lhs.content == rhs.content && lhs.sendingStatus == rhs.sendingStatus &&
           lhs.updateStatus == rhs.updateStatus && lhs.deleteStatus == rhs.deleteStatus &&
           lhs.createTime == rhs.createTime &&
           NSDictionary(dictionary: lhs.metadata).isEqual(to: rhs.metadata)
       }

       public func hash(into hasher: inout Hasher) {
           hasher.combine(id)
           hasher.combine(chatId)
           hasher.combine(userId)
           hasher.combine(content)
           hasher.combine(sendingStatus)
           hasher.combine(updateStatus)
           hasher.combine(deleteStatus)
           hasher.combine(createTime)
           hasher.combine(metadata as NSDictionary)
       }
    
    public func allDifferences(from other: ChatMessage) -> [String: Any] {
          var differences = [String: Any]()

          let mirrorSelf = Mirror(reflecting: self)
          let mirrorOther = Mirror(reflecting: other)

          for (property, value) in mirrorSelf.children {
              if let propertyName = property {
                  let otherValue = mirrorOther.children.first(where: { $0.label == propertyName })?.value
                  if !("\(value)" == "\(otherValue)") {
                      differences[propertyName] = value
                  }
              }
          }
          return differences
      }
}


public class SyncStatuses: ObservableObject {
    @Published public internal(set) var chat: ChatSyncStatus;
    @Published public internal(set) var member: ChatSyncStatus;
    @Published public internal(set) var members: ChatSyncStatus;
    @Published public internal(set) var messages: ChatSyncStatus;
    
    public init(chat: ChatSyncStatus, member: ChatSyncStatus, members: ChatSyncStatus, messages: ChatSyncStatus) {
        self.chat = chat
        self.member = member
        self.members = members
        self.messages = messages
    }
}

extension SyncStatuses: Hashable {
    public static func == (lhs: SyncStatuses, rhs: SyncStatuses) -> Bool {
        lhs.chat == rhs.chat &&
        lhs.member == rhs.member &&
        lhs.members == rhs.members &&
        lhs.messages == rhs.messages
    }

    public func hash(into hasher: inout Hasher) {
        hasher.combine(chat)
        hasher.combine(member)
        hasher.combine(members)
        hasher.combine(messages)
    }
}

public class ChatInfo: ObservableObject {
    @Published public internal(set) var id: String
    @Published public internal(set) var status: ChatStatus
    @Published public internal(set) var syncStatuses: SyncStatuses
    @Published public internal(set) var membersAmount: Int?
    @Published public internal(set) var metadata: [String: AnyObject]
    @Published public internal(set) var clientChatMemberMetadata: [String: AnyObject]
    @Published public internal(set) var clientChatMemberRestrictions: [ChatMemberRestriction]
    @Published public internal(set) var messages: [ChatMessage]
    
    public init(id: String) {
        self.id = id
        self.status = .loading
        self.syncStatuses = SyncStatuses(chat: .loading, member: .loading, members: .loading, messages: .loading)
        self.metadata = [:]
        self.membersAmount = 1
        self.messages = []
        self.clientChatMemberMetadata = [:]
        self.clientChatMemberRestrictions = []
    }
}

extension ChatInfo: Identifiable, Hashable {
    public static func == (lhs: ChatInfo, rhs: ChatInfo) -> Bool {
        lhs.id == rhs.id &&
        lhs.status == rhs.status &&
        lhs.syncStatuses as AnyHashable == rhs.syncStatuses as AnyHashable &&
        lhs.membersAmount == rhs.membersAmount &&
        NSDictionary(dictionary: lhs.metadata).isEqual(to: rhs.metadata) &&
        lhs.messages == rhs.messages // Assuming ChatMessage conforms to Equatable
    }

    public func hash(into hasher: inout Hasher) {
        hasher.combine(id)
        hasher.combine(status)
        hasher.combine(syncStatuses)
        hasher.combine(membersAmount)
        hasher.combine(metadata as NSDictionary)
        hasher.combine(messages)
    }
}

public class ChatData: DataRepository {
    let coreData: CoreData
    let wsData: WebSocketData
    
    /// Retrieves a list of identifiers for all the chats that a user is a part of.
    @Published public internal(set) var chatsIds: [String] = []
    /// Retrieves a list of all the chats that a user is a part of.
    @Published public internal(set) var chats: [ChatInfo] = []
    
    init(coreData: CoreData, wsData: WebSocketData) {
        self.coreData = coreData
        self.wsData = wsData
    }
    
    public func getChat(id: String) -> AnyPublisher<ChatInfo?, Never> {
        self.$chats
              .map { chats in chats.first { $0.id == id } }
              .eraseToAnyPublisher()
      }
    
    /// Retrieves the status of a chat.
    ///
    /// Retrieves the status of a chat, indicating its current state: 'loading' signifies the chat is initializing, 'ready' means the chat is available for use, and 'reloading' shows the chat is refreshing or updating its content.
    ///
    /// - Parameters:
    ///     - id: Unique identifier of the chat.
    ///     
    /// - Returns: Publisher with ChatStatuses
    public func getChatStatus(id: String) -> AnyPublisher<ChatStatus?, Never> {
        self.$chats
            .map { chats in chats.first { $0.id == id }?.status }
            .eraseToAnyPublisher()
    }
    
    /// Retrieves chat messages for selected chat.
    ///
    /// Fetches the messages from a specified chat. If the chat does not exist or is not specified, the result will wait indefinatelly, indicating that no messages can be retrieved.
    ///
    /// - Parameters:
    ///     - id: Unique identifier of the chat.
    ///
    /// - Returns: Publisher with ChatMessages
    public func getChatMessages(id: String) -> AnyPublisher<[ChatMessage], Never> {
        self.$chats
            .compactMap { chats in
                   let messages = chats.first { $0.id == id }?.messages
                   return messages
               }
               .removeDuplicates()
               .share()
            .eraseToAnyPublisher()
    }
    
    /// Gets metadata of the current user in specified chat.
    ///
    /// This retrieves metadata specific to the chat itself, this is for any custom attribiutes that you may set.
    ///
    /// - Parameters:
    ///     - id: Unique identifier of the chat.
    /// - Returns: Publisher with metadata in a format of a dictionary [String: AnyObject]
    public func getChatMetadata(id: String) -> AnyPublisher<[String: AnyObject]?, Never> {
        self.$chats
            .map { chats in chats.first { $0.id == id }?.metadata }
            .eraseToAnyPublisher()
    }
    
    /// Synchronization status of a chat.
    ///
    /// Returns the synchronization status of a chat, which can be 'idle' if there are no current sync processes, 'loading' if the chat is in the process of synchronizing, or it may return undefined if the chat does not exist or the status cannot be determined.
    ///
    /// - Parameters:
    ///     - id: Unique identifier of the chat.
    ///
    /// - Returns: Publisher with SyncStatuses
    public func getChatSyncStatuses(id: String) -> AnyPublisher<SyncStatuses?, Never> {
        self.$chats
            .map { chats in chats.first { $0.id == id }?.syncStatuses }
            .removeDuplicates(by: {
                $0 != $1
            })
            .eraseToAnyPublisher()
    }
    
    /// Gets metadata of the curernt user in specified chat.
    ///
    /// This feature retrieves metadata specific to a user within a chat, such as their role, status, or any custom attributes that define their participation in the chat.
    ///
    /// - Parameters:
    ///     - id: Unique identifier of the chat.
    ///
    /// - Returns: Publisher with metadata in a format of a dictionary [String: AnyObject]
    public func getClientChatMemberMetadata(id: String) -> AnyPublisher<[String: AnyObject]?, Never> {
        self.$chats
            .map { chats in chats.first { $0.id == id }?.clientChatMemberMetadata }
            .eraseToAnyPublisher()
    }
    
    /// Returns a list of member restrictions for the given chat.
    ///
    /// Obtains information about any restrictions placed on a user's actions within a chat, detailing the limitations on their ability to send messages or perform other chat-related activities.
    ///
    /// - Parameters:
    ///     - id: Unique identifier of the chat.
    ///
    /// - Returns: Publisher with list of restrictions for the chat.
    public func getClientChatMemberRestrictions(id: String) -> AnyPublisher<[ChatMemberRestriction]?, Never> {
        self.$chats
            .map { chats in chats.first { $0.id == id }?.clientChatMemberRestrictions }
            .removeDuplicates(by: {
                $0 != $1
            })
            .eraseToAnyPublisher()
    }
    
    /// Returns a publisher with chat sync status
    ///
    /// This function checks if a chat is currently in the process of synchronizing data, such as messages or updates.
    /// 
    /// - Parameters:
    ///     - id: Unique identifier of the chat.
    ///
    /// - Returns: Publisher with a boolean value indicating the syncing state: true if the chat is syncing, or false if it is not.
    public func isChatSyncing(id: String) -> AnyPublisher<Bool?, Never> {
        self.$chats
            .map { chats in chats.first { $0.id == id }?.status != .ready }
            .removeDuplicates(by: {
                $0 != $1
            })
            .eraseToAnyPublisher()
    }
    
}
