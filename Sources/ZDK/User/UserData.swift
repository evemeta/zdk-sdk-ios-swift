//
//  UserData.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 31/01/2024.
//

import Foundation
import zdkpb
import Combine
import SwiftProtobuf

public enum UserStatus: String{
    case inactive = "inactive"
    case loading = "loading"
    case active = "active"
}

public class UserData: DataRepository {
    let coreData: CoreData
    
    @Published internal var token: String?
    @Published public internal(set) var clientId: String?
    @Published public internal(set) var clientNickname: String?
    @Published public internal(set) var status: UserStatus = .inactive
    
    init(coreData: CoreData) {
        self.coreData = coreData
    }
}
