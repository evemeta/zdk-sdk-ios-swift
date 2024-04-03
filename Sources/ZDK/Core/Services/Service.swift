//
//  Service.swift
//  webrtcexp
//
//  Created by Patryk Rogalski on 26/12/2023.
//

import Foundation
import zdkpb
import GRPC
import SwiftProtobuf
import NIO
import Combine
import NIOHTTP2
import NIOHTTP1
import NIOHPACK

enum ServiceError: Error {
    case unknown(message: String)
}

class Service<T : GRPCClient> {
    private var cancellableSet: Set<AnyCancellable> = []
    let config: ServiceConfiguration
    
    var client: T
    
    init(serviceName: String, config: ServiceConfiguration, createClient: @escaping (GRPCChannel, CallOptions) -> T){
        self.config = config
        let channel = try! GRPCChannelPool.with(
            target: .host("\(serviceName).\(config.hostAddress)"),
            transportSecurity: .tls(.makeClientDefault(compatibleWith: config.group)),
            eventLoopGroup: config.group,
            {x in }
        )
        
        let encodingConfiguration = ClientMessageEncoding.Configuration(
            forRequests: .gzip,
            acceptableForResponses: CompressionAlgorithm.all,
            decompressionLimit: .ratio(20)
        )
        
        let create: (String?) -> T = { currentToken in
            let headers: HPACKHeaders = ["authorization": "Bearer \(currentToken ?? "")"]
            let options = CallOptions(customMetadata: headers, messageEncoding: .enabled(encodingConfiguration))
            return createClient(channel, options)
        }
        
        self.client = create(config.coreData.token)
        self.config.coreData.$token.map({ newToken in create(newToken)}).assign(to: \.client, on: self).store(in: &self.cancellableSet)
    }
    
    public func performAsyncUnaryCall<Request: Message & Sendable, Response: Message & Sendable>(
      path: String,
      request: Request,
      maxRetries: Int = 3,
      responseType: Response.Type = Response.self
    ) async throws -> Response {
        var previousError: Error?
        for count in 0 ..< maxRetries {
            do {
                return try await self.client.performAsyncUnaryCall(path: path,
                                                         request: request,
                                                         callOptions: client.defaultCallOptions,
                                                         interceptors: [])
            } catch let status as GRPCStatus where status.code == .internalError || status.code == .unknown {
                previousError = status
                print("performAsyncUnaryCall failed(\(count)) with GRPCStatus")
            } catch {
                print("performAsyncUnaryCall failed(\(count)) with other error: \(error)")
                throw error
            }
            
            try await Task.sleep(nanoseconds: 1_000_000_000)
        }
        
        if let error = previousError {
            throw error
        }
        
        throw ServiceError.unknown(message: "this was never meant to happen!")
    }
}
