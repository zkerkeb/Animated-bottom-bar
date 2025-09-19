import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScrollDirection } from '@/hooks/use-scroll-direction';

interface AnimatedBottomBarProps {
  children: React.ReactNode;
  scrollDirection: ScrollDirection;
  backgroundColor?: string;
  height?: number;
}

export const AnimatedBottomBar: React.FC<AnimatedBottomBarProps> = ({
  children,
  scrollDirection,
  backgroundColor = '#fff',
  height = 80,
}) => {
  const insets = useSafeAreaInsets();
  const translateY = useSharedValue(0);
  const opacity = useSharedValue(1);

  useEffect(() => {
    if (scrollDirection === 'down') {
      translateY.value = withTiming(height + insets.bottom, {
        duration: 250,
      });
      opacity.value = withTiming(0, { duration: 200 });
    } else if (scrollDirection === 'up' || scrollDirection === 'idle') {
      translateY.value = withTiming(0, {
        duration: 400,
      });
      opacity.value = withTiming(1, { duration: 350 });
    }
  }, [scrollDirection, height, insets.bottom]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        styles.container,
        {
          backgroundColor,
          height: height + insets.bottom,
          paddingBottom: insets.bottom,
        },
        animatedStyle,
      ]}
    >
      <View style={[styles.content, { height }]}>
        {children}
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 10,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
  },
});