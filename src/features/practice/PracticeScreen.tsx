import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useProfiles, useStories, useExercises, useProgress } from '../../context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';

type PracticeScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'MainTabs'>;
};

export function PracticeScreen({ navigation }: PracticeScreenProps) {
  const { activeProfile } = useProfiles();
  const { stories } = useStories();
  const { getExercisesForStory, generateExercises, isLoading } = useExercises();
  const [generatingFor, setGeneratingFor] = useState<string | null>(null);

  const handleGenerateExercises = async (storyId: string) => {
    setGeneratingFor(storyId);
    try {
      await generateExercises(storyId);
    } catch (err) {
      console.error('Error generating exercises:', err);
    } finally {
      setGeneratingFor(null);
    }
  };

  const renderStoryCard = ({ item }: { item: typeof stories[0] }) => {
    const exercises = getExercisesForStory(item.id);
    const exerciseCount = exercises.length;
    const completedCount = exercises.filter(e => e.isCorrect !== undefined).length;

    return (
      <View style={[styles.storyCard, { borderLeftColor: activeProfile?.color || '#f59e0b' }]}>
        <View style={styles.storyHeader}>
          <Text style={styles.storyTitle}>{item.title}</Text>
          <Text style={styles.storyMeta}>{item.wordCount} words</Text>
        </View>

        <View style={styles.exerciseInfo}>
          {exerciseCount > 0 ? (
            <>
              <Text style={styles.exerciseCount}>{exerciseCount} exercises</Text>
              {completedCount > 0 && (
                <TouchableOpacity
                  style={styles.practiceButton}
                  onPress={() => navigation.navigate('ExercisePractice', { storyId: item.id })}
                >
                  <Text style={styles.practiceButtonText}>Practice Now →</Text>
                </TouchableOpacity>
              )}
            </>
          ) : (
            <TouchableOpacity
              style={styles.generateButton}
              onPress={() => handleGenerateExercises(item.id)}
              disabled={generatingFor !== null}
            >
              {generatingFor === item.id ? (
                <ActivityIndicator size="small" color="#ffffff" />
              ) : (
                <Text style={styles.generateButtonText}>Generate Exercises</Text>
              )}
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#f59e0b" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Practice</Text>
        {activeProfile && (
          <Text style={styles.welcome}>Hi {activeProfile.name}! 🧠</Text>
        )}
      </View>

      {stories.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>📝</Text>
          <Text style={styles.emptyText}>Add stories to practice!</Text>
          <TouchableOpacity 
            style={styles.goToLibrary} 
            onPress={() => navigation.navigate('Library' as never)}
          >
            <Text style={styles.goToLibraryText}>Go to Library</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={stories}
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
    backgroundColor: '#faf5ff',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#faf5ff',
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
    color: '#1f2937',
  },
  welcome: {
    fontSize: 16,
    color: '#6b7280',
    marginTop: 4,
  },
  list: {
    paddingHorizontal: 24,
    paddingBottom: 100,
  },
  storyCard: {
    backgroundColor: '#ffffff',
    borderRadius: '2xl',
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
    marginBottom: 12,
  },
  storyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
  },
  storyMeta: {
    fontSize: 12,
    color: '#9ca3af',
  },
  exerciseInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  exerciseCount: {
    fontSize: 14,
    color: '#6b7280',
  },
  practiceButton: {
    backgroundColor: '#14b8a6',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: '2xl',
  },
  practiceButtonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 14,
  },
  generateButton: {
    backgroundColor: '#f59e0b',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: '2xl',
  },
  generateButtonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 14,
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
  goToLibrary: {
    backgroundColor: '#f59e0b',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: '2xl',
  },
  goToLibraryText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default PracticeScreen;