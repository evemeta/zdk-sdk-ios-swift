//
//  CoreModule.swift
//  ZDK
//
//  Created by Patryk Rogalski on 01/02/2024.
//

import Foundation
import Combine



/// Core module that is required for any other module to run.
public protocol CoreModule {
    var serviceConfiguration: ServiceConfiguration { get }
    var data: CoreData { get }
}
