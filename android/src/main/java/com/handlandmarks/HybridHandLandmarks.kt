package com.margelo.nitro.handlandmarks // Keep whatever package Nitrogen generated

import com.margelo.nitro.handlandmarks.HybridHandLandmarksSpec
import com.margelo.nitro.camera.HybridFrameSpec

// 1. Create the Tunnel right here in this file
object FrameTunnel {
    var onFrameProcessed: ((Any) -> String)? = null
}

// 2. Your Hybrid class simply passes the frame into the tunnel
class HybridHandLandmarks : HybridHandLandmarksSpec() {
    
    override fun process(frame: HybridFrameSpec): String {
        return FrameTunnel.onFrameProcessed?.invoke(frame) ?: "Tunnel not connected"
    }
}