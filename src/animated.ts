import {Animated as NativeAnimated} from "react-native"

import AnimatedFlatList from "./animated-flat-list.js"
import AnimatedImage from "./animated-image.js"
import AnimatedPressable from "./animated-pressable.js"
import AnimatedScrollView from "./animated-scroll-view.js"
import AnimatedText from "./animated-text.js"
import AnimatedView from "./animated-view.js"

// React Native Web implements these controls but does not ship React Native's declarations.
type Point = {x: number, y: number}

export interface AnimatedValue {
  setValue(value: number): void
}

export interface AnimatedValueXY {
  x: AnimatedValue
  y: AnimatedValue
  setValue(value: Point): void
  getLayout(): Record<string, AnimatedValue>
  getTranslateTransform(): [{translateX: AnimatedValue}, {translateY: AnimatedValue}]
}

interface TimingOptions {
  toValue: number | Point
  useNativeDriver: boolean
  duration?: number
  delay?: number
  easing?: (progress: number) => number
  isInteraction?: boolean
}

interface AnimationControls {
  Value: new (value: number) => AnimatedValue
  ValueXY: new (value?: Point) => AnimatedValueXY
  timing(value: AnimatedValue | AnimatedValueXY, options: TimingOptions): {
    start(callback?: (result: {finished: boolean}) => void): void
    stop(): void
    reset(): void
  }
}

const {Value, ValueXY, timing}: AnimationControls = NativeAnimated

export const Animated = {
  Value,
  ValueXY,
  timing,
  FlatList: AnimatedFlatList,
  Image: AnimatedImage,
  Pressable: AnimatedPressable,
  ScrollView: AnimatedScrollView,
  Text: AnimatedText,
  View: AnimatedView
}
