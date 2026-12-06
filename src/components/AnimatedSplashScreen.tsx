import { useEffect, useRef, useState } from 'react';
import type { LayoutChangeEvent } from 'react-native';
import { StyleSheet, View } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import Animated, {
  cancelAnimation,
  Easing,
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

const splashLogo = require('../../assets/splash-logo-transparent.png');
// Match the native expo-splash-screen configuration in app.json.
export const SPLASH_BACKGROUND_COLOR = '#000000';
const LOGO_SIZE = 200;
// The visible artwork occupies about 73% by 45% of the padded PNG.
const ARTWORK_WIDTH = LOGO_SIZE * 0.73;
const ARTWORK_HEIGHT = LOGO_SIZE * 0.45;
const SHRINK_DURATION = 200;
const EXPANSION_DURATION = 300;

type AnimatedSplashScreenProps = {
  ready: boolean;
  onFinish: () => void;
};

export function AnimatedSplashScreen({
  ready,
  onFinish,
}: AnimatedSplashScreenProps) {
  const [layoutReady, setLayoutReady] = useState(false);
  const [imageReady, setImageReady] = useState(false);
  const viewport = useRef({ width: 0, height: 0 });
  const reduceMotion = useReducedMotion();
  const progress = useSharedValue(0);
  const expansionScale = useSharedValue(1);

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      progress.value,
      [1.1, 1.65],
      [1, 0],
      Extrapolation.CLAMP,
    ),
  }));
  const logoStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      progress.value,
      [1.55, 2],
      [1, 0],
      Extrapolation.CLAMP,
    ),
    transform: [
      {
        scale: interpolate(
          progress.value,
          [0, 1, 2],
          [1, 0.75, expansionScale.value],
        ),
      },
    ],
  }));

  useEffect(() => {
    if (!ready || !layoutReady || !imageReady) {
      return;
    }

    SplashScreen.hide();
    // Give the native splash time to leave and present the matching still frame.
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        if (reduceMotion) {
          onFinish();
          return;
        }

        const { width, height } = viewport.current;
        expansionScale.value =
          Math.max(width / ARTWORK_WIDTH, height / ARTWORK_HEIGHT) * 1.1;
        progress.value = withSequence(
          withTiming(1, {
            duration: SHRINK_DURATION,
            easing: Easing.out(Easing.cubic),
          }),
          withTiming(
            2,
            {
              duration: EXPANSION_DURATION,
              easing: Easing.in(Easing.cubic),
            },
            finished => {
              if (finished) {
                scheduleOnRN(onFinish);
              }
            },
          ),
        );
      });
    });

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimation(progress);
    };
  }, [
    expansionScale,
    imageReady,
    layoutReady,
    onFinish,
    progress,
    ready,
    reduceMotion,
  ]);

  const handleLayout = ({ nativeEvent: { layout } }: LayoutChangeEvent) => {
    if (layout.width > 0 && layout.height > 0) {
      viewport.current = layout;
      setLayoutReady(true);
    }
  };

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      collapsable={false}
      onLayout={handleLayout}
      style={styles.overlay}
    >
      <Animated.View style={[styles.backdrop, backdropStyle]} />
      <Animated.Image
        fadeDuration={0}
        onLoadEnd={() => setImageReady(true)}
        resizeMethod="scale"
        resizeMode="contain"
        source={splashLogo}
        style={[styles.logo, logoStyle]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: SPLASH_BACKGROUND_COLOR,
  },
  logo: {
    width: LOGO_SIZE,
    height: LOGO_SIZE,
  },
});
