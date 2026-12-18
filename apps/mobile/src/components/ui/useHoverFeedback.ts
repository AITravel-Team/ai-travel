import { useCallback, useEffect, useRef, useSyncExternalStore } from 'react';
import { AccessibilityInfo, Animated, Easing, Platform } from 'react-native';
import { v5 } from '../../theme';

let reduceMotion = false;
let reduceMotionSubscription: { remove: () => void } | undefined;
const reduceMotionListeners = new Set<() => void>();

function updateReduceMotion(enabled: boolean) {
  if (reduceMotion === enabled) return;
  reduceMotion = enabled;
  reduceMotionListeners.forEach((listener) => listener());
}

function subscribeToReduceMotion(listener: () => void) {
  if (Platform.OS !== 'web') return () => {};
  reduceMotionListeners.add(listener);
  if (reduceMotionListeners.size === 1) {
    reduceMotionSubscription = AccessibilityInfo.addEventListener(
      'reduceMotionChanged',
      updateReduceMotion,
    );
    void AccessibilityInfo.isReduceMotionEnabled().then(updateReduceMotion);
  }
  return () => {
    reduceMotionListeners.delete(listener);
    if (reduceMotionListeners.size === 0) {
      reduceMotionSubscription?.remove();
      reduceMotionSubscription = undefined;
    }
  };
}

function getReduceMotionSnapshot() {
  return reduceMotion;
}

export function useHoverFeedback() {
  const hoverProgress = useRef(new Animated.Value(0)).current;
  useEffect(() => () => hoverProgress.stopAnimation(), [hoverProgress]);
  const reduceMotion = useSyncExternalStore(
    subscribeToReduceMotion,
    getReduceMotionSnapshot,
    getReduceMotionSnapshot,
  );

  const animateTo = useCallback(
    (toValue: number) => {
      if (Platform.OS !== 'web') return;
      hoverProgress.stopAnimation();
      if (reduceMotion) {
        hoverProgress.setValue(toValue);
        return;
      }
      Animated.timing(hoverProgress, {
        toValue,
        duration: v5.motion.state,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: false,
      }).start();
    },
    [hoverProgress, reduceMotion],
  );
  const onHoverIn = useCallback(() => animateTo(1), [animateTo]);
  const onHoverOut = useCallback(() => animateTo(0), [animateTo]);
  const lift = hoverProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, reduceMotion ? 0 : -3],
  });

  return { hoverProgress, lift, onHoverIn, onHoverOut };
}
