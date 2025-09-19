import { ThemedText } from '@/components/themed-text';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { ScrollDirection } from '@/hooks/use-scroll-direction';
import React, { useEffect } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface FloatingActionButtonProps {
  scrollDirection: ScrollDirection;
  onPress: () => void;
}

export const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({
  scrollDirection,
  onPress,
}) => {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const isExpanded = useSharedValue(1);
  
  useEffect(() => {
    if (scrollDirection === 'down') {
      isExpanded.value = withTiming(0, { duration: 300 });
    } else {
      isExpanded.value = withTiming(1, { duration: 400 });
    }
  }, [scrollDirection]);

  const textExpanded = useSharedValue(0);

  useEffect(() => {
    if (scrollDirection === 'down') {
      textExpanded.value = withTiming(0, { duration: 0 }); // Disparition immédiate
    } else {
      // Délai avant l'animation du texte pour attendre que le bouton soit ouvert
      setTimeout(() => {
        textExpanded.value = withTiming(1, { duration: 600 });
      }, 350);
    }
  }, [scrollDirection]);

  const containerAnimatedStyle = useAnimatedStyle(() => {
    const width = interpolate(isExpanded.value, [0, 1], [56, 140]);
    
    return {
      width,
    };
  });

  const textAnimatedStyle = useAnimatedStyle(() => {
    const opacity = interpolate(textExpanded.value, [0, 1], [0, 1]);
    const translateX = interpolate(textExpanded.value, [0, 1], [20, 0]);
    const scale = interpolate(textExpanded.value, [0, 1], [0.9, 1]);
    
    return {
      opacity,
      transform: [{ translateX }, { scale }],
    };
  });

  return (
    <Animated.View
      style={[
        styles.container,
        {
          bottom: insets.bottom + 100,
          backgroundColor: Colors[colorScheme ?? 'light'].tint,
        },
        containerAnimatedStyle,
      ]}
    >
      <TouchableOpacity
        style={styles.button}
        onPress={onPress}
        activeOpacity={0.8}
      >
        <View style={styles.iconContainer}>
          <IconSymbol
            size={24}
            name="plus"
            color="#000"
          />
        </View>
        
        <Animated.View style={[styles.textContainer, textAnimatedStyle]}>
          <ThemedText style={styles.text}>Add a task</ThemedText>
        </Animated.View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    right: 16,
    height: 56,
    borderRadius: 28,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  iconContainer: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textContainer: {
    flex: 1,
    marginLeft: 12,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  text: {
    overflow: 'hidden',
    color: '#000',
    fontSize: 14,

    fontWeight: '600',
  },
});