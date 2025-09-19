import { useRef, useState } from 'react';
import { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';

export type ScrollDirection = 'up' | 'down' | 'idle';

export const useScrollDirection = () => {
  const [scrollDirection, setScrollDirection] = useState<ScrollDirection>('idle');
  const lastScrollY = useRef(0);
  const scrollThreshold = useRef(10);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const currentScrollY = event.nativeEvent.contentOffset.y;
    const difference = currentScrollY - lastScrollY.current;

    if (Math.abs(difference) > scrollThreshold.current) {
      if (difference > 0 && currentScrollY > 50) {
        setScrollDirection('down');
      } else if (difference < 0) {
        setScrollDirection('up');
      }
      lastScrollY.current = currentScrollY;
    }
  };

  return {
    scrollDirection,
    handleScroll,
  };
};