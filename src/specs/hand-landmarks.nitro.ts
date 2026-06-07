import type { HybridObject } from 'react-native-nitro-modules'

export interface HandLandmarks extends HybridObject<{ android: 'kotlin' }> {
  // By accepting a generic HybridObject, Nitrogen stops looking for VisionCamera
  process(frame: HybridObject<{ android: 'kotlin' }>): string
}