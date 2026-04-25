import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useProfiles, useStories, useTheme } from '../../context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { SAMPLE_STORIES } from '../../data/sampleStories';
import { storage } from '../../database';
import { generateId } from '../../utils/generateId';

type LibraryScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'MainTabs'>;
};

export function LibraryScreen({ navigation }: LibraryScreenProps) {
  const { activeProfile } = useProfiles();
  const { stories, isLoading, addStory, markStoryCompleted, deleteStory, refreshStories } = useStories();
  const { theme } = useTheme();
  const [filter, setFilter] = useState<'all' | 'in_progress' | 'completed'>('all');

  React.useEffect(() => {
    if (stories.length === 0 && activeProfile) {
      loadSampleStories();
    }
  }, [activeProfile]);

  const loadSampleStories = async () => {
    if (!activeProfile) return;
    
    const sampleStoriesToAdd = SAMPLE_STORIES.map(s => ({
      id: generateId(),
      profileId: activeProfile.id,
      title: s.title,
      content: s.content,
      sourceType: s.sourceType,
      wordCount: s.wordCount,
      isCompleted: s.isCompleted,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    }));

    for (const story of sampleStoriesToAdd) {
      await storage.saveStories(activeProfile.id, [...(await storage.getStories(activeProfile.id)), story]);
    }
    await refreshStories();
  };

  const filteredStories = stories.filter(s => {
    if (filter === 'all') return true;
    if (filter === 'completed') return s.isCompleted;
    if (filter === 'in_progress') return !s.isCompleted;
    return true;
  });

  const renderStoryCard = ({ item }: { item: typeof stories[0] }) => (
    <TouchableOpacity
      style={[styles.storyCard, { borderLeftColor: activeProfile?.color || theme.colors.primary, backgroundColor: theme.colors.card }]}
      onPress={() => navigation.navigate('ReadingContent', { storyId: item.id })}
    >
      <View style={styles.storyHeader}>
        <Text style={[styles.storyTitle, { color: theme.colors.text }]}>{item.title}</Text>
        {item.isCompleted && (
          <Text style={[styles.completedBadge, { color: theme.colors.success }]}>✓</Text>
        )}
      </View>
      <Text style={[styles.storyMeta, { color: theme.colors.textSecondary }]}>{item.wordCount} words</Text>
      <Text style={[styles.storyPreview, { color: theme.colors.textSecondary }]} numberOfLines={2}>{item.content}</Text>
    </TouchableOpacity>
  );

  if (isLoading) {
    return (
      <SafeAreaView style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>My Library</Text>
        {activeProfile && (
          <Text style={[styles.welcome, { color: theme.colors.textSecondary }]}>Hi {activeProfile.name}! 📚</Text>
        )}
      </View>

      <View style={styles.filters}>
        {(['all', 'in_progress', 'completed'] as const).map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.filterButton, filter === f && { backgroundColor: theme.colors.primary }]}
            onPress={() => setFilter(f)}
          >
            <Text style={[styles.filterText, filter === f && styles.activeFilterText]}>
              {f === 'all' ? 'All' : f === 'in_progress' ? 'Reading' : 'Done'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {filteredStories.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>📖</Text>
          <Text style={[styles.emptyText, { color: theme.colors.textSecondary }]}>
            {filter === 'all' ? 'No stories yet!' : `No ${filter.replace('_', ' ')} stories`}
          </Text>
          <TouchableOpacity style={[styles.addStoryButton, { backgroundColor: theme.colors.primary }]} onPress={() => navigation.navigate('AddStory')}>
            <Text style={styles.addStoryText}>Add a Story</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={filteredStories}
          renderItem={renderStoryCard}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    padding: 24,
    paddingBottom: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  welcome: {
    fontSize: 16,
    marginTop: 4,
  },
  filters: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    gap: 12,
    marginBottom: 16,
  },
  filterButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 24,
    backgroundColor: '#f3f4f6',
  },
  activeFilter: {
    backgroundColor: '#f59e0b',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
  },
  activeFilterText: {
    color: '#ffffff',
  },
  list: {
    paddingHorizontal: 24,
    paddingBottom: 100,
  },
  storyCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 16,
    marginBottom: 16,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  storyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  storyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    flex: 1,
  },
  completedBadge: {
    fontSize: 16,
    color: '#22c55e',
    fontWeight: 'bold',
  },
  storyMeta: {
    fontSize: 12,
    color: '#9ca3af',
    marginBottom: 8,
  },
  storyPreview: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 18,
    color: '#6b7280',
    marginBottom: 16,
  },
  addStoryButton: {
    backgroundColor: '#f59e0b',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 24,
  },
  addStoryText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default LibraryScreen;