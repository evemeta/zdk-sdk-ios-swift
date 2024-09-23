//
//  WebViewChatBridge.swift
//  ZDK
//
//  Created by Sylwia Fluder on 14/02/2024.
//

import Foundation
import WebKit
import zdkpb

internal class WebViewChatBridgeHandler: NSObject, WKScriptMessageHandler {
    let webview: WKWebView
    private let data: ChatData
    private let js = """
    
    function compareMessagesArrays(oldArray = [], newArray = []) {
        const oldArrayCopy = oldArray.map(m => ({ ...m, createTime: Number(m.createTime)}));
        const newArrayCopy = newArray.map(m => ({ ...m, createTime: Number(m.createTime)}));
    
        const editedMessages = [];
        const addedMessages = [];
        const deletedMessages = [];

        oldArrayCopy.forEach(oldMessage => {
            if (oldMessage.id.includes("-temp")) {
                const newMessage = newArrayCopy.find(newM =>
                    newM.content === oldMessage.content &&
                    newM.userId === oldMessage.userId &&
                    !newM.id.includes("-temp")
                );
                if (newMessage) {
                    editedMessages.push({id: oldMessage.id, message: newMessage})
                    oldArrayCopy.splice(oldArrayCopy.findIndex(m => m.id === oldMessage.id), 1);
                    newArrayCopy.splice(newArrayCopy.findIndex(m => m.id === newMessage.id), 1);
                }
            }
        });

        newArrayCopy.forEach(item => {
            const oldArrayElement = oldArrayCopy.find(m => m.id === item.id);
             if(!oldArrayElement) {
                 addedMessages.push(item)
             } else if (JSON.stringify(oldArrayElement) !== JSON.stringify(item)) {
                 editedMessages.push({id: oldArrayElement.id, message: item})
             }
        });
    
        oldArrayCopy.forEach(item => {
                const newArrayElement = newArrayCopy.find(m => m.id === item.id);
                 if(!newArrayElement) {
                     deletedMessages.push(item.id)
                 }
        });
    
        return { addedMessages, editedMessages, deletedMessages }
    }
    
    let chatsListeners = []
    
    window.chatModuleInstance = chats.createChats({
        userModule: window.userModuleInstance,
        webSocketModule: window.wsModuleInstance,
    });
    
    const chatHandler = window.webkit.messageHandlers.chatsHandler;
    
    window.chatModuleInstance.events.onNewMessage(message => {
        chatHandler.postMessage({ name: "newMessage", data: message })
    })
    
    window.chatModuleInstance.data.chatsIds.onAutoChange(chatIds => {
      console.log("chatsIds");
      console.log(chatIds);
      chatHandler.postMessage({ name: "chatsIds", data: chatIds.map(val => val)});
    
      chatsListeners.forEach(l => l())
      chatsListeners = [];
      chatsListeners = chatIds.map(chatId => {
        chatHandler.postMessage({ name: "chatId", data: chatId })
        const chatStatusSub = window.chatModuleInstance.data.getChatStatus(chatId).onAutoChange((value) => {
          if(!!chatId && !!value) {
            chatHandler.postMessage({ name: "chatStatus", data: {[chatId]: value}});
          }
        });
        const chatMembersSub = window.chatModuleInstance.data.getChatMembersAmount(chatId).onChange((value) => {
          if(!!chatId && !!value) {
            chatHandler.postMessage({ name: "chatMembers", data: {[chatId]: String(value)}});
          }
        });
    
        const chatMessagesSub = window.chatModuleInstance.data.getChatMessages(chatId).onChange((value, prevValue) => {
            const {addedMessages, editedMessages, deletedMessages} = compareMessagesArrays(prevValue, value)
            addedMessages.length && chatHandler.postMessage({ name: "chatMessages/addedMessages", data: {[chatId]: addedMessages}});
            editedMessages.length && chatHandler.postMessage({ name: "chatMessages/editedMessages", data: {[chatId]: editedMessages}});
            deletedMessages.length && chatHandler.postMessage({ name: "chatMessages/deletedMessages", data: {[chatId]: deletedMessages}});
        });
    
        const chatMetadataSub = window.chatModuleInstance.data.getChatMetadata(chatId).onChange((value) => {
          if(!!chatId && !!value) {
            chatHandler.postMessage({ name: "chatMetadata", data: value});
          }
        });
    
    
        const chatSyncStatusesSub = window.chatModuleInstance.data.getChatSyncStatuses(chatId).onChange((value) => {
          if(!!chatId && !!value) {
            chatHandler.postMessage({ name: "chatSyncStatuses", data: {[chatId]: value}});
          }
        });
    
        const clientChatMemberMetadataSub = window.chatModuleInstance.data.getClientChatMemberMetadata(chatId).onChange((value) => {
          if(!!chatId && !!value) {
            chatHandler.postMessage({ name: "clientChatMemberMetadata", data: {[chatId]: value}});
          }
        });
    
        const clientChatMemberRestrictionsSub = window.chatModuleInstance.data.getClientChatMemberRestrictions(chatId).onChange((value) => {
          if(!!chatId && !!value) {
            chatHandler.postMessage({ name: "clientChatMemberRestrictions", data: {[chatId]: value}});
          }
        });
        
        return [chatStatusSub, chatMembersSub, chatMessagesSub, chatMetadataSub, chatSyncStatusesSub, clientChatMemberMetadataSub, clientChatMemberRestrictionsSub];
    
      }).flat();
    
    });
    """
    
    init(webview: WKWebView, data: ChatData) {
        self.webview = webview
        self.data = data
        let script = WKUserScript(source: js, injectionTime: .atDocumentEnd, forMainFrameOnly: false)
        
        
        super.init()
        self.webview.configuration.userContentController.add(self, name: "chatsHandler")
        self.webview.configuration.userContentController.addUserScript(script)
        
    }
    
    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        guard let dict = message.body as? [String : AnyObject] else {
            print("not a map")
            print(message.body)
            return
        }
        
        guard let name = dict["name"]! as? String else {
            return
        }
        
        switch name {
        case "chatsIds":
            guard let data = dict["data"]! as? NSArray else {
                return
            }
            
            let (added, removed) = self.compareArrays(array1: self.data.chatsIds, array2: data as? [String] ?? [])
            if(!added.isEmpty) {
                added.forEach {id in
                    self.data.chats.append(ChatInfo(id: id))
                }
            }
            
            if(!removed.isEmpty) {
                removed.forEach { idToRemove in
                    self.data.chats.removeAll { $0.id == idToRemove }
                }
            }
            
            if(!added.isEmpty || !removed.isEmpty) {
                self.data.chats = self.data.chats
            }
            
            guard let stringArray = data as? [String] else {
                print("Error: Array does not contain strings")
                return
            }
            
            if stringArray == self.data.chatsIds {
                return
            }
            
            self.data.chatsIds = stringArray
            break
        case "chatStatus":
            guard let data = dict["data"]! as? [String : String] else {
                return
            }
            
            let newStatus = ChatStatus(rawValue: data.values.first!)!
            
            if let index = self.data.chats.firstIndex(where: { $0.id == data.keys.first }) {
                self.data.chats[index].status = newStatus
            } else {
                print("no chat of id \(String(describing: data.keys.first)) in chats store")
            }
            
            self.data.chats = self.data.chats
            break
        case "chatMembers":
            
            guard let data = dict["data"]! as? [String : String] else {
                return
            }
            
            if let index = self.data.chats.firstIndex(where: { $0.id == data.keys.first }) {
                self.data.chats[index].membersAmount = Int(data.values.first!)
            } else {
                print("no chat of id \(String(describing: data.keys.first)) in chats store")
            }
            
            self.data.chats = self.data.chats
            break
        case "chatMetadata":
            guard let data = dict["data"]! as? [String: [String: AnyObject]] else {
                return
            }
            
            if let index = self.data.chats.firstIndex(where: { $0.id == data.keys.first }) {
                self.data.chats[index].metadata = data.values.first!
            } else {
                print("no chat of id \(String(describing: data.keys.first)) in chats store")
            }
            
            self.data.chats = self.data.chats
            break
        case "chatSyncStatuses":
            guard let data = dict["data"]! as? [String : [String: String]] else {
                return
            }
            
            let chatStatus = ChatSyncStatus(rawValue: data.values.first!["chat"]!)!
            let memberStatus = ChatSyncStatus(rawValue: data.values.first!["member"]!)!
            let membersStatus = ChatSyncStatus(rawValue: data.values.first!["members"]!)!
            let messagesStatus = ChatSyncStatus(rawValue: data.values.first!["messages"]!)!
            
            if let index = self.data.chats.firstIndex(where: { $0.id == data.keys.first }) {
                self.data.chats[index].syncStatuses = SyncStatuses(chat: chatStatus, member: memberStatus, members: membersStatus, messages: messagesStatus)
            } else {
                print("no chat of id \(String(describing: data.keys.first)) in chats store")
            }
            self.data.chats = self.data.chats
            break
        case "chatMessages/addedMessages":
            guard let data = dict["data"]! as? [String: [[String: AnyObject]]] else {
                return
            }
                        
            if let index = self.data.chats.firstIndex(where: { $0.id == data.keys.first }) {
                let messages = data.values.first!.compactMap { dict -> ChatMessage? in
                    
                    print(dict);
                    guard let id = dict["id"] as? String,
                          let content = dict["content"] as? String,
                          let userId = dict["userId"] as? String,
                          let chatId = dict["chatId"] as? String,
                          let sendingStatusRawValue = dict["sendingStatus"] as? String,
                          let sendingStatus = SendingStatus(rawValue: sendingStatusRawValue),
                          let metadata = dict["metadata"]! as? [String: AnyObject],
                          let createTime = dict["createTime"] as? Int64
                    else {
                        return nil
                    }
                    
                    let message = ChatMessage(chatId: chatId, id: id, userId: userId, content: content, metadata: metadata, sendingStatus: sendingStatus, createTime: createTime )
                    return message
                }
                
                self.data.chats[index].messages.append(contentsOf: messages)
            } else {
                print("no chat of id \(String(describing: data.keys.first)) in chats store")
            }
            
            self.data.chats = self.data.chats
            break
        case "chatMessages/editedMessages":
            guard let data = dict["data"]! as? [String: [[String: AnyObject]]] else {
                return
            }
            
            if let index = self.data.chats.firstIndex(where: { $0.id == data.keys.first }) {
                let newMessagesData = data.values.first!
                for newMessageDict in newMessagesData {
                    guard let messageDict = newMessageDict["message"] as? [String: AnyObject],
                                 let id = messageDict["id"] as? String,
                                 let content = messageDict["content"] as? String,
                                 let userId = messageDict["userId"] as? String,
                                 let chatId = messageDict["chatId"] as? String,
                                 let sendingStatusRawValue = messageDict["sendingStatus"] as? String,
                                 let sendingStatus = SendingStatus(rawValue: sendingStatusRawValue),
                                 let createTime = messageDict["createTime"] as? Int64,
                                 let metadata = messageDict["metadata"] as? [String: AnyObject] else {
                               continue
                           }

                           let newMessage = ChatMessage(chatId: chatId, id: id, userId: userId, content: content, metadata: metadata, sendingStatus: sendingStatus, createTime: createTime)

                    if let oldMessageIndex = self.data.chats[index].messages.firstIndex(where: { $0.id == newMessageDict["id"] as! String }) {
                               self.data.chats[index].messages[oldMessageIndex] = newMessage
                           } else {
                               print("no message of id \(String(describing: data.keys.first)) in chat")
                           }
                }
                
            } else {
                print("no chat of id \(String(describing: data.keys.first)) in chats store")
            }
            
            self.data.chats = self.data.chats
            break
        case "chatMessages/deletedMessages":
            guard let data = dict["data"]! as? [String: [String]] else {
                return
            }
            
            if let index = self.data.chats.firstIndex(where: { $0.id == data.keys.first }) {
                let messagesIds = data.values.first!
                
                self.data.chats[index].messages = self.data.chats[index].messages.filter { message in
                    !messagesIds.contains(message.id)
                    }
            } else {
                print("no chat of id \(String(describing: data.keys.first)) in chats store")
            }
            
            self.data.chats = self.data.chats
            break
        case "clientChatMemberMetadata":
            guard let data = dict["data"]! as? [String: [String: AnyObject]] else {
                return
            }
            
            if let index = self.data.chats.firstIndex(where: { $0.id == data.keys.first }) {
                self.data.chats[index].clientChatMemberMetadata = data.values.first!
            } else {
                print("no chat of id \(String(describing: data.keys.first)) in chats store")
            }
            
            self.data.chats = self.data.chats
            break
        case "clientChatMemberRestrictions":
            guard let data = dict["data"]! as? [String: NSArray] else {
                return
            }
            
            do {
                let restrictions: [ChatMemberRestriction] = try self.data.deserialize(data.values.first!)
                
                if let index = self.data.chats.firstIndex(where: { $0.id == data.keys.first }) {
                    self.data.chats[index].clientChatMemberRestrictions = restrictions
                } else {
                    print("no chat of id \(String(describing: data.keys.first)) in chats store")
                }
                
            } catch {
                fatalError(error.localizedDescription)
            }
            
            break
        default:
            print("unhandeled data in chatHandler")
            print(dict)
            break
        }
        
    }
    
    private func compareArrays(array1: [String], array2: [String]) -> (added: [String], removed: [String]) {
        let set1 = Set(array1)
        let set2 = Set(array2)
        
        let added = Array(set2.subtracting(set1))
        let removed = Array(set1.subtracting(set2))
        
        return (added, removed)
    }
    
}
