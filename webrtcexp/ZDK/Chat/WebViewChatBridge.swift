//
//  WebViewChatBridge.swift
//  webrtcexp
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
    const initIntervalChat = setInterval(() => {
        if(zdkLatestModules && zdkLatestModules.Chats){
            clearInterval(initIntervalChat);
            const MESSAGE_TYPE = Symbol.for("protobuf-ts/message-type");
            const handler = window.webkit.messageHandlers.chatHandler;
            let chatsListeners = []
    
            zdkLatestModules.Chats.data.chatsIds.onAutoChange(chatIds => {
                console.log("chatsIds");
                console.log(chatIds);
                handler.postMessage({ name: "chatsIds", data: chatIds.map(val => val)});
               
                chatsListeners.forEach(cL => cl());
                chatsListeners = [];
                chatsListeners = chatIds.map(chatId => {
                    handler.postMessage({ name: "chatId", data: chatId })
                    const chatStatusSub = zdkLatestModules.Chats.data.getChatStatus(chatId);
                    chatStatusSub.onAutoChange((value) => {
                        if(!!chatId && !!value) {
                            handler.postMessage({ name: "chatStatus", data: {[chatId]: value}});
                        }
                    });
                    const chatMembersSub = zdkLatestModules.Chats.data.getChatMembersAmount(chatId);
                    chatMembersSub.onChange((value) => {
                        if(!!chatId && !!value) {
                            handler.postMessage({ name: "chatMembers", data: {[chatId]: String(value)}});
                        }
                    });
    
                    const chatMessagesSub = zdkLatestModules.Chats.data.getChatMessages(chatId);
                    chatMessagesSub.onChange((value) => {
                         handler.postMessage({ name: "chatMessages", data: {[chatId]: (value ?? [])}});
                    });
    
                    const chatMetadataSub = zdkLatestModules.Chats.data.getChatMetadata(chatId);
                    chatMetadataSub.onChange((value) => {
                        if(!!chatId && !!value) {
                            handler.postMessage({ name: "chatMetadata", data: value});
                        }
                    });
        
    
                    const chatSyncStatusesSub = zdkLatestModules.Chats.data.getChatSyncStatuses(chatId);
                    chatSyncStatusesSub.onChange((value) => {
                        if(!!chatId && !!value) {
                            handler.postMessage({ name: "chatSyncStatuses", data: {[chatId]: value}});
                        }
                    });
    
                    const clientChatMemberMetadataSub = zdkLatestModules.Chats.data.getClientChatMemberMetadata(chatId);
                    clientChatMemberMetadataSub.onChange((value) => {
                            if(!!chatId && !!value) {
                                handler.postMessage({ name: "clientChatMemberMetadata", data: {[chatId]: value}});
                            }
                        });
    
                    const clientChatMemberRestrictionsSub = zdkLatestModules.Chats.data.getClientChatMemberRestrictions(chatId);
                    clientChatMemberRestrictionsSub.onChange((value) => {
                                if(!!chatId && !!value) {
                                    handler.postMessage({ name: "clientChatMemberRestrictions", data: {[chatId]: value}});
                                }
                            });
        
                    return [chatStatusSub, chatMembersSub, chatMessagesSub, chatMetadataSub, chatSyncStatusesSub, clientChatMemberMetadataSub, clientChatMemberRestrictionsSub];
    
                    
                }).flat();
            });
    
            console.log("injection complete chat");
        } else {
            console.log("waiting... chat");
        }
    }, 100);
    """
    
    init(webview: WKWebView, data: ChatData) {
        print("WebViewChatBridgeHandler")
        self.webview = webview
        self.data = data
        let script = WKUserScript(source: js, injectionTime: .atDocumentEnd, forMainFrameOnly: false)
        self.webview.configuration.userContentController.addUserScript(script)
        
        super.init()
        self.webview.configuration.userContentController.add(self, name: "chatHandler")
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
            
            let (added, removed) = self.compareArrays(array1: self.data.chatsIds.value, array2: data as? [String] ?? [])
                if(!added.isEmpty) {
                    added.forEach {id in
                        self.data.chats.value.append(ChatInfo(id: id))
                    }
                }
                if(!removed.isEmpty) {
                    removed.forEach { idToRemove in
                        self.data.chats.value.removeAll { $0.id == idToRemove }
                    }
                }
            if(!added.isEmpty || !removed.isEmpty) {
                self.data.chats.send(self.data.chats.value)
            }
            
            
            self.data.handleUpdate(data, subject: self.data.chatsIds)
            break
        case "chatStatus":
            guard let data = dict["data"]! as? [String : String] else {
                return
            }
            
            let newStatus = ChatStatus(rawValue: data.values.first!)!
            
            if let index = self.data.chats.value.firstIndex(where: { $0.id == data.keys.first }) {
                self.data.chats.value[index].status = newStatus
            } else {
                print("no chat of id \(String(describing: data.keys.first)) in chats store")
            }
            
            self.data.chats.send(self.data.chats.value)
            break
        case "chatMembers":
           
            guard let data = dict["data"]! as? [String : String] else {
                return
            }
            
            if let index = self.data.chats.value.firstIndex(where: { $0.id == data.keys.first }) {
                self.data.chats.value[index].membersAmount = Int(data.values.first!)
            } else {
                print("no chat of id \(String(describing: data.keys.first)) in chats store")
            }

            self.data.chats.send(self.data.chats.value)
            break
        case "chatMetadata":
            guard let data = dict["data"]! as? [String: [String: AnyObject]] else {
                return
            }
            
            
            if let index = self.data.chats.value.firstIndex(where: { $0.id == data.keys.first }) {
                self.data.chats.value[index].metadata = data.values.first!
            } else {
                print("no chat of id \(String(describing: data.keys.first)) in chats store")
            }

            self.data.chats.send(self.data.chats.value)
            break
        case "chatSyncStatuses":
            guard let data = dict["data"]! as? [String : [String: String]] else {
                return
            }
            
            let chatStatus = ChatSyncStatus(rawValue: data.values.first!["chat"]!)!
            let memberStatus = ChatSyncStatus(rawValue: data.values.first!["member"]!)!
            let membersStatus = ChatSyncStatus(rawValue: data.values.first!["members"]!)!
            let messagesStatus = ChatSyncStatus(rawValue: data.values.first!["messages"]!)!
              
            if let index = self.data.chats.value.firstIndex(where: { $0.id == data.keys.first }) {
                self.data.chats.value[index].syncStatuses = SyncStatuses(chat: chatStatus, member: memberStatus, members: membersStatus, messages: messagesStatus)
            } else {
                print("no chat of id \(String(describing: data.keys.first)) in chats store")
            }
            self.data.chats.send(self.data.chats.value)
            break
        case "chatMessages":
            guard let data = dict["data"]! as? [String: [[String: AnyObject]]] else {
                return
            }
            
            if let index = self.data.chats.value.firstIndex(where: { $0.id == data.keys.first }) {
                let messages = data.values.first!.compactMap { dict -> ChatMessage? in
                    guard let id = dict["id"] as? String,
                          let content = dict["content"] as? String,
                          let userId = dict["userId"] as? String,
                          let chatId = dict["chatId"] as? String,
                          let sendingStatusRawValue = dict["sendingStatus"] as? String,
                          let sendingStatus = SendingStatus(rawValue: sendingStatusRawValue),
                          let metadata = dict["metadata"]! as? [String: AnyObject]
                           else {
                        return nil
                    }
                    return ChatMessage(chatId: chatId, id: id, userId: userId, content: content, metadata: metadata, sendingStatus: sendingStatus )
                }
                
                self.data.chats.value[index].messages = messages
            } else {
                print("no chat of id \(String(describing: data.keys.first)) in chats store")
            }

            self.data.chats.send(self.data.chats.value)
            break
        case "clientChatMemberMetadata":
            guard let data = dict["data"]! as? [String: [String: AnyObject]] else {
                return
            }
            
            if let index = self.data.chats.value.firstIndex(where: { $0.id == data.keys.first }) {
                self.data.chats.value[index].clientChatMemberMetadata = data.values.first!
            } else {
                print("no chat of id \(String(describing: data.keys.first)) in chats store")
            }

            self.data.chats.send(self.data.chats.value)
            break
        case "clientChatMemberRestrictions":
            guard let data = dict["data"]! as? [String: NSArray] else {
                return
            }
            
            do {
                let restrictions: [Chat_Members_Public_Server_V1_Restriction] = try self.data.deserialize(data.values.first!)
                
                if let index = self.data.chats.value.firstIndex(where: { $0.id == data.keys.first }) {
                    self.data.chats.value[index].clientChatMemberRestrictions = restrictions
                } else {
                    print("no chat of id \(String(describing: data.keys.first)) in chats store")
                }
                
            } catch {
                fatalError(error.localizedDescription)
            }
            
            break
        default:
            print("unhandled data in chatHandler")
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
