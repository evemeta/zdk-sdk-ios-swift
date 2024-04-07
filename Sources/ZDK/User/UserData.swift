//
//  UserData.swift
//  ZDK
//
//  Created by Patryk Rogalski on 31/01/2024.
//

import Foundation
import zdkpb
import Combine
import SwiftProtobuf

public typealias User = User_Users_Public_Server_V1_User

public enum UserStatus: String {
    case inactive = "inactive"
    case loading = "loading"
    case active = "active"
}

public class UserData: DataRepository {
    let coreData: CoreData
    
    @Published internal var token: String?
    
    /// ClientId of the initiated user.
    ///
    /// Obtains the unique identifier assigned to the user's client.
    /// This ID is used to manage and track the user's session and interactions within the ZDK system.
    /// If the user's client ID has not been set or is otherwise inaccessible, the getter will yield nil.
    @Published public internal(set) var clientId: String?

    /// Nickname of the initiated user.
    ///
    /// Provides the nickname associated with the user's client, allowing for a more personalized user experience within the ZDK system.
    /// In cases where the nickname is not set or cannot be retrieved, the getter will return nil.
    @Published public internal(set) var clientNickname: String?
    /// Status of the UserModule.
    ///
    /// Retrieves the current status of the user, reflecting their activity state within the ZDK system.
    /// Possible statuses include 'inactive' (no current activity or session), 'loading' (user-related processes are initializing), and 'active' (user is fully active and engaged within the system).
    @Published public internal(set) var status: UserStatus = .inactive
    
    init(coreData: CoreData) {
        self.coreData = coreData
    }
}
