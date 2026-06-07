import type { HybridObject } from 'react-native-nitro-modules'

export interface HandLandmarks extends HybridObject<{ ios: 'c++', android: 'kotlin' }> {
  sum(num1: number, num2: number): number
}