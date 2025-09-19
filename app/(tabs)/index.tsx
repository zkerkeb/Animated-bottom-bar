import React from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { DemoList } from '@/components/demo-list';
import { AnimatedBottomBar } from '@/components/animated-bottom-bar';
import { FloatingActionButton } from '@/components/floating-action-button';
import { useScrollDirection } from '@/hooks/use-scroll-direction';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function HomeScreen() {
  const { scrollDirection, handleScroll } = useScrollDirection();
  const colorScheme = useColorScheme();

  const handleAddTask = () => {
    console.log('Add task pressed');
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText type="title">Animated Bottom Bar</ThemedText>
        <ThemedText style={styles.subtitle}>
          Scroll through the list to see the bottom bar hide and show
        </ThemedText>
      </ThemedView>
      
      <DemoList onScroll={handleScroll} />
      
      <AnimatedBottomBar
        scrollDirection={scrollDirection}
        backgroundColor={Colors[colorScheme ?? 'light'].background}
      >
        <TouchableOpacity
          style={styles.tabButton}
          onPress={() => console.log('Home pressed')}
        >
          <IconSymbol 
            size={24} 
            name="house.fill" 
            color={Colors[colorScheme ?? 'light'].tint} 
          />
          <ThemedText style={styles.tabLabel}>Home</ThemedText>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.tabButton}
          onPress={() => router.push('/explore')}
        >
          <IconSymbol 
            size={24} 
            name="magnifyingglass" 
            color={Colors[colorScheme ?? 'light'].text} 
          />
          <ThemedText style={styles.tabLabel}>Search</ThemedText>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.tabButton}
          onPress={() => console.log('Profile pressed')}
        >
          <IconSymbol 
            size={24} 
            name="person.fill" 
            color={Colors[colorScheme ?? 'light'].text} 
          />
          <ThemedText style={styles.tabLabel}>Profile</ThemedText>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.tabButton}
          onPress={() => console.log('Settings pressed')}
        >
          <IconSymbol 
            size={24} 
            name="gearshape.fill" 
            color={Colors[colorScheme ?? 'light'].text} 
          />
          <ThemedText style={styles.tabLabel}>Settings</ThemedText>
        </TouchableOpacity>
      </AnimatedBottomBar>
      
      <FloatingActionButton
        scrollDirection={scrollDirection}
        onPress={handleAddTask}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    opacity: 0.7,
    marginTop: 8,
  },
  tabButton: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingVertical: 8,
  },
  tabLabel: {
    fontSize: 12,
    marginTop: 4,
  },
});
