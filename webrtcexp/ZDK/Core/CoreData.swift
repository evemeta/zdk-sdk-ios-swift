//
//  CoreData.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 01/02/2024.
//

import Foundation
import Combine


public class CoreData: DataRepository {
    let host: String
    @Published var token: String? = nil
    
    init(host: String) {
        self.host = host
    }
}
