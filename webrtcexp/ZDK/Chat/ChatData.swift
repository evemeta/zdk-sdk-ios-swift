//
//  ChatData.swift
//  webrtcexp
//
//  Created by Sylwia Fluder on 14/02/2024.
//

import Foundation
import Combine
import zdkpb

enum ChatStatus: String {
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
    @Published public var id: String
    @Published var chatId: String
    @Published var userId: String
    @Published var content: String
    @Published var metadata: [String: AnyObject]
    @Published var sendingStatus: SendingStatus
    @Published var updateStatus: UpdateStatus
    @Published var deleteStatus: DeleteStatus
    
    public init(chatId: String, id: String, userId: String, content: String, metadata: [String: AnyObject], sendingStatus: SendingStatus) {
        self.chatId = chatId
        self.id = id
        self.userId = userId
        self.content = content
        self.metadata = metadata
        self.sendingStatus = sendingStatus
        self.updateStatus = .idle
        self.deleteStatus = .idle
    }
    
}

extension ChatMessage: Identifiable, Hashable {
    public static func == (lhs: ChatMessage, rhs: ChatMessage) -> Bool {
           lhs.id == rhs.id && lhs.chatId == rhs.chatId && lhs.userId == rhs.userId &&
           lhs.content == rhs.content && lhs.sendingStatus == rhs.sendingStatus &&
           lhs.updateStatus == rhs.updateStatus && lhs.deleteStatus == rhs.deleteStatus &&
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
           hasher.combine(metadata as NSDictionary)
       }
}


public class SyncStatuses: ObservableObject {
    @Published var chat: ChatSyncStatus;
    @Published var member: ChatSyncStatus;
    @Published var members: ChatSyncStatus;
    @Published var messages: ChatSyncStatus;
    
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
    @Published public var id: String
    @Published var status: ChatStatus
    @Published var syncStatuses: SyncStatuses
    @Published var membersAmount: Int?
    @Published var metadata: [String: String]
    @Published var clientChatMemberMetadata: [String: String]
    @Published var clientChatMemberRestrictions: [Chat_Members_Public_Server_V1_Restriction]
    @Published var messages: [ChatMessage]
    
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
        lhs.metadata == rhs.metadata &&
        lhs.messages == rhs.messages // Assuming ChatMessage conforms to Equatable
    }

    public func hash(into hasher: inout Hasher) {
        hasher.combine(id)
        hasher.combine(status)
        hasher.combine(syncStatuses) // Assuming SyncStatuses conforms to Hashable
        hasher.combine(membersAmount)
        hasher.combine(metadata)
        hasher.combine(messages) // Assuming ChatMessage conforms to Hashable
    }
}

public class ChatData: DataRepository {
    let coreData: CoreData
    let wsData: WebSocketData
    
    public let chatsIds = CurrentValueSubject<[String], Never>([])
    public let chats = CurrentValueSubject<[ChatInfo], Never>([])
    
    init(coreData: CoreData, wsData: WebSocketData) {
        self.coreData = coreData
        self.wsData = wsData
    }
    
    func getChat(id: String) -> AnyPublisher<ChatInfo?, Never> {
          chats
              .map { chats in chats.first { $0.id == id } }
              .eraseToAnyPublisher()
      }
    
    func getChatStatus(id: String) -> AnyPublisher<ChatStatus?, Never> {
        chats
            .map { chats in chats.first { $0.id == id }?.status }
            .eraseToAnyPublisher()
    }
    
    func getChatMessages(id: String) -> AnyPublisher<[ChatMessage], Never> {
        chats
            .map { chats in chats.first { $0.id == id }?.messages ?? [] }
            .eraseToAnyPublisher()
    }
    
    func getChatMetadata(id: String) -> AnyPublisher<[String: String]?, Never> {
        chats
            .map { chats in chats.first { $0.id == id }?.metadata }
            .eraseToAnyPublisher()
    }
    
    func getChatSyncStatuses(id: String) -> AnyPublisher<SyncStatuses?, Never> {
        chats
            .map { chats in chats.first { $0.id == id }?.syncStatuses }
            .eraseToAnyPublisher()
    }
    
    func getClientChatMemberMetadata(id: String) -> AnyPublisher<[String: String]?, Never> {
        chats
            .map { chats in chats.first { $0.id == id }?.clientChatMemberMetadata }
            .eraseToAnyPublisher()
    }
    
    func getClientChatMemberRestrictions(id: String) -> AnyPublisher<SyncStatuses?, Never> {
        chats
            .map { chats in chats.first { $0.id == id }?.syncStatuses }
            .eraseToAnyPublisher()
    }
    
    func isChatSyncing(id: String) -> AnyPublisher<Bool?, Never> {
        chats
            .map { chats in chats.first { $0.id == id }?.status != .ready }
            .eraseToAnyPublisher()
    }
    
    }
