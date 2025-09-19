import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';

interface ListItem {
  id: string;
  title: string;
  subtitle: string;
}

interface DemoListProps {
  onScroll?: (event: any) => void;
}

const generateMockData = (): ListItem[] => {
  return Array.from({ length: 100 }, (_, index) => ({
    id: `item-${index}`,
    title: `Item ${index + 1}`,
    subtitle: `Description for item ${index + 1}`,
  }));
};

const renderItem = ({ item }: { item: ListItem }) => (
  <ThemedView style={styles.itemContainer}>
    <ThemedText style={styles.title}>{item.title}</ThemedText>
    <ThemedText style={styles.subtitle}>{item.subtitle}</ThemedText>
  </ThemedView>
);

export const DemoList: React.FC<DemoListProps> = ({ onScroll }) => {
  const data = generateMockData();

  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      onScroll={onScroll}
      scrollEventThrottle={16}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    />
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    paddingBottom: 120,
  },
  itemContainer: {
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    opacity: 0.7,
  },
});