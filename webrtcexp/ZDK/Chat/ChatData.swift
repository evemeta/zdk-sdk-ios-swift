//
//  ChatData.swift
//  webrtcexp
//
//  Created by Sylwia Fluder on 14/02/2024.
//

import Foundation
import Combine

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
    @Published var chatId: String
    @Published var id: String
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

public class ChatInfo: ObservableObject {
    @Published public var id: String
    @Published var status: ChatStatus
    @Published var syncStatuses: SyncStatuses
    @Published var membersAmount: Int?
    @Published var metadata: [String: String]
    
    public init(id: String) {
        self.id = id
        self.status = .loading
        self.syncStatuses = SyncStatuses(chat: .loading, member: .loading, members: .loading, messages: .loading)
        self.metadata = [:]
        self.membersAmount = 1
    }
}

extension ChatInfo: Identifiable {}

public class ChatData: DataRepository {
    let coreData: CoreData
    let wsData: WebSocketData
    
    public let chatsIds = CurrentValueSubject<[String], Never>([])
    public let chats = CurrentValueSubject<[ChatInfo], Never>([])
    
    init(coreData: CoreData, wsData: WebSocketData) {
        self.coreData = coreData
        self.wsData = wsData
    }
}
