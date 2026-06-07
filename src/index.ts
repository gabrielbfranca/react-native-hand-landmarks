import { NitroModules } from 'react-native-nitro-modules'
import type { HandLandmarks as HandLandmarksSpec } from './specs/hand-landmarks.nitro'

export const HandLandmarks =
  NitroModules.createHybridObject<HandLandmarksSpec>('HandLandmarks')