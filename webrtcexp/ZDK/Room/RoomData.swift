//
//  RoomData.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 24/01/2024.
//

import Foundation
import zdkpb
import Combine
import SwiftProtobuf

class RoomData: DataRepository {
    let members = CurrentValueSubject<[Room_Members_Public_Server_V1_Member], Never>([])
    
}
