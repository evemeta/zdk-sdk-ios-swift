//
//  ConnectionsService.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 19/03/2024.
//

import Foundation
import zdkpb
import GRPC
import SwiftProtobuf
import NIO

class ConnectionsService: Service<Room_Connections_Public_Server_V1_ServiceAsyncClient> {
    init(config: ServiceConfiguration){
        super.init(serviceName: "room", config: config) { channel, options in
            return Room_Connections_Public_Server_V1_ServiceAsyncClient(channel: channel, defaultCallOptions: options)
        }
    }
    
    public func select(
      _ request: Room_Connections_Public_Server_V1_SelectRequest) async throws -> Room_Connections_Public_Server_V1_SelectResponse {
      return try await self.performAsyncUnaryCall(
        path: Room_Connections_Public_Server_V1_ServiceClientMetadata.Methods.select.path,
        request: request
      )
    }
    
}
