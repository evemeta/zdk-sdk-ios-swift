//
//  DeviceActionsExtension.swift
//  
//
//  Created by Patryk Rogalski on 04/04/2024.
//

import Foundation

public extension AudioDeviceActions {
    
    func turnOnMic(constraints: AudioConstraints = AudioConstraints(), onCompletion: @escaping (Result<Void, Error>) -> Void){
        Task{
            do {
                try await self.turnOnMic(constraints: constraints)
                onCompletion(.success(()))
            }catch{
                onCompletion(.failure(error))
            }
        }
    }
    
}

public extension VideoDeviceActions {
    
    func turnOnCam(constraints: CameraConstraints? = nil, completionHandler handler: @escaping (Error?) -> Void){
        Task{
            do {
                try await self.turnOnCam(constraints: constraints)
                handler(nil)
            }catch{
                handler(error)
            }
        }
    }
    
    func switchCam(onCompletion: @escaping (Result<Void, Error>) -> Void) {
        Task {
              do {
                  try await self.switchCam()
                  onCompletion(.success(()))
              } catch {
                  onCompletion(.failure(error))
              }
          }
    }
    
}
