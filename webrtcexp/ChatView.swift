//
//  ChatView.swift
//  webrtcexp
//
//  Created by Sylwia Fluder on 15/02/2024.
//

import Foundation
import SwiftUI
import Combine


class ChatViewModel: ObservableObject {
    @Published var chats: [ChatInfo] = []
    private var cancellables = Set<AnyCancellable>()
    
    init() {
          // Initialize or set up any necessary data or dependencies
          // For example, you might initialize chat data here
          setupChatData()
      }

      func setupChatData() {
          // Subscribe to changes in chat data
          chat.data.chats
              .receive(on: DispatchQueue.main) // Ensure updates are received on the main queue
              .sink { [weak self] updatedChats in
                  // Update the chats array with the received data
                  self?.chats = updatedChats
              }
              .store(in: &cancellables) // Store the subscription to keep it alive
      }
}

struct ChatView: View {
    private let websocket: WebSocket
    private let user: User
    private let chat: Chat
    
    @State private var chatId: String = "0876250e-f3e1-4ba8-9754-bd43e6b6b80a"
    @State var userStatus: UserStatus = .inactive
    @State var wsStatus: TransportStatus = .unknown
    @State var activeChatsIds: [String] = []
    @StateObject var viewModel = ChatViewModel()

    

    
    init(_ websocket: WebSocket, _ user: User, _ chat: Chat) {
        self.websocket = websocket
        self.user = user
        self.chat = chat
    }
    
    var body: some View {
        VStack {
            Button("activate chat demo") {
                Task<Void, Never>{
                    do {
                        try await activateDemo()
                    } catch {
                        print("failed to activate demo: \(error)")
                    }
                }
            }
            Text("---- User ----")
            Text("MODULE STATUS: \(userStatus.rawValue)").onReceive(user.data.$status.receive(on: DispatchQueue.main)){ x in self.userStatus = x}
            Text("---- WebSocket ----")
            Text("MODULE STATUS: \(wsStatus.rawValue)").onReceive(websocket.data.status.receive(on: DispatchQueue.main)){ x in self.wsStatus = x}
            Button("join chat") {
                Task<Void, Never>{
                    do {
                        try await chat.actions.joinChat(chatId: chatId)
                    } catch {
                        print("failed to joined chat: \(error)")
                    }
                }
            }
            Button("leave chat") {
                Task<Void, Never>{
                    do {
                        try await chat.actions.leaveChat(chatId: chatId)
                    } catch {
                        print("failed to leave chat: \(error)")
                    }
                }
            }
            chatsView
            Text("---- Chats ----")
            
            
            
        }.onReceive(chat.data.chatsIds.receive(on: DispatchQueue.main)){x in self.activeChatsIds = x}
    }
    
    var chatsView: some View {
        HStack {
            Text("Chats")
            List($viewModel.chats) { chat in
                       VStack {
                           Text(chat.id)
                           Text("\(chat.membersAmount.wrappedValue ?? 0)")
                           Text("SyncStatuses")
                           Text(chat.syncStatuses.chat.wrappedValue.rawValue)
                           Text(chat.syncStatuses.member.wrappedValue.rawValue)
                           Text(chat.syncStatuses.members.wrappedValue.rawValue)
                           Text(chat.syncStatuses.messages.wrappedValue.rawValue)
                           Text(chat.status.wrappedValue.rawValue)
                       }
                   }
               }
    }
    
    func activateDemo() async throws {
        let token = try await getToken()
        try await self.user.actions.open(token: token)
        try await self.websocket.actions.open()
        print("joined chat!")
    }
    
}
