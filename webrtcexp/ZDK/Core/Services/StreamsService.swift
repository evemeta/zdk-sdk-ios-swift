//
//  StreamsService.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 26/12/2023.
//

import Foundation
import zdkpb
import GRPC
import SwiftProtobuf
import NIO

class StreamsService: Service<Room_Streams_Public_Server_V1_ServiceAsyncClient> {
    init(config: ServiceConfiguration){
        super.init(serviceName: "room", config: config) { channel, options in
            return Room_Streams_Public_Server_V1_ServiceAsyncClient(channel: channel, defaultCallOptions: options)
        }
    }
    
    public func create(
      _ request: Room_Streams_Public_Server_V1_CreateRequest) async throws -> Room_Streams_Public_Server_V1_CreateResponse {
      return try await self.performAsyncUnaryCall(
        path: Room_Streams_Public_Server_V1_ServiceClientMetadata.Methods.create.path,
        request: request
      )
    }
    
    public func select(
      _ request: Room_Streams_Public_Server_V1_SelectRequest) async throws -> Room_Streams_Public_Server_V1_SelectResponse {
      return try await self.performAsyncUnaryCall(
        path: Room_Streams_Public_Server_V1_ServiceClientMetadata.Methods.select.path,
        request: request
      )
    }
    
    public func update(
      _ request: Room_Streams_Public_Server_V1_UpdateRequest
    ) async throws -> Room_Streams_Public_Server_V1_UpdateResponse {
        return try await self.performAsyncUnaryCall(
        path: Room_Streams_Public_Server_V1_ServiceClientMetadata.Methods.update.path,
        request: request
      )
    }

    public func delete(
      _ request: Room_Streams_Public_Server_V1_DeleteRequest
    ) async throws -> Room_Streams_Public_Server_V1_DeleteResponse {
      return try await self.performAsyncUnaryCall(
        path: Room_Streams_Public_Server_V1_ServiceClientMetadata.Methods.delete.path,
        request: request
      )
    }
}
