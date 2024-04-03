// swift-tools-version: 5.10

import PackageDescription

let package = Package(
    name: "ZDK",
    platforms: [
        .iOS(.v15)
    ],
    products: [
        .library(name: "ZDK", targets: ["ZDK"]),
    ],
    dependencies: [
        .package(url: "https://gitlab.com/evemeta/zdk/pb", exact: "1.0.57"),
        .package(url: "https://gitlab.com/evemeta/zdk/webrtc-sdk-swift", exact: "114.0.0"),
        .package(url: "https://github.com/CombineCommunity/CombineExt.git", .upToNextMajor(from: "1.8.1")),
        .package(url: "https://github.com/dominicegginton/Nanoseconds", .upToNextMajor(from: "1.1.2")),
        .package(url: "https://github.com/mw99/DataCompression", .upToNextMajor(from: "3.8.0")),
    ],
    targets: [
        .target(
            name: "ZDK",
            dependencies: [
                .product(name: "zdkpb", package: "pb"),
                .product(name: "WebRTC", package: "webrtc-sdk-swift"),
                .product(name: "CombineExt", package: "CombineExt"),
                .product(name: "Nanoseconds", package: "Nanoseconds"),
                .product(name: "DataCompression", package: "DataCompression"),
            ],
            resources: [
                .copy("Web")
            ]
        ),
        .testTarget(
            name: "ZDKTests",
            dependencies: ["ZDK"]),
    ],
    swiftLanguageVersions: [.v5]
)
