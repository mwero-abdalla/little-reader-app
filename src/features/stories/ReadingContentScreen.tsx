import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useProfiles, useStories, useProgress } from '../../context';
import { Button } from '../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../../types';

type ReadingContentScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'ReadingContent'>;
  route: RouteProp<RootStackParamList, 'ReadingContent'>;
};

export function ReadingContentScreen({ navigation, route }: ReadingContentScreenProps) {
  const { storyId } = route.params;
  const { getStoryById, markStoryCompleted } = useStories();
  const { updateWordsRead, incrementStoriesCompleted, updateLastReadStory } = useProgress();
  const { activeProfile } = useProfiles();

  const story = getStoryById(storyId);
  const [readingProgress, setReadingProgress] = useState(0);

  if (!story) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>Story not found</Text>
      </SafeAreaView>
    );
  }

  const handleFinishReading = async () => {
    try {
      await markStoryCompleted(storyId);
      await updateWordsRead(story.wordCount);
      await incrementStoriesCompleted();
      await updateLastReadStory(storyId);
      navigation.goBack();
    } catch (err) {
      console.error('Error completing story:', err);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>← Back to Library</Text>
        </TouchableOpacity>

        <View style={styles.header}>
          <Text style={styles.title}>{story.title}</Text>
          <Text style={styles.meta}>{story.wordCount} words</Text>
        </View>

        <View style={styles.progressBar}>
          <View 
            style={[
              styles.progressFill, 
              { width: `${story.isCompleted ? 100 : readingProgress}%` }
            ]} 
          />
        </View>

        <View style={styles.storyContent}>
          <Text style={styles.storyText}>{story.content}</Text>
        </View>

        {!story.isCompleted && (
          <View style={styles.actions}>
            <Button
              title="Finish Reading!"
              onPress={handleFinishReading}
              size="lg"
              style={styles.finishButton}
            />
          </View>
        )}

        {story.isCompleted && (
          <View style={styles.completedMessage}>
            <Text style={styles.completedIcon}>🎉</Text>
            <Text style={styles.completedText}>Great job! You finished this story!</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  content: {
    padding: 24,
    paddingBottom: 48,
  },
  backButton: {
    marginBottom: 16,
  },
  backText: {
    fontSize: 16,
    color: '#f59e0b',
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  meta: {
    fontSize: 14,
    color: '#9ca3af',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#f3f4f6',
    borderRadius: 4,
    marginBottom: 24,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#22c55e',
    borderRadius: 4,
  },
  storyContent: {
    marginBottom: 32,
  },
  storyText: {
    fontSize: 20,
    lineHeight: 32,
    color: '#374151',
  },
  actions: {
    marginTop: 16,
  },
  finishButton: {
    marginTop: 16,
  },
  completedMessage: {
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#ecfdf5',
    borderRadius: '2xl',
  },
  completedIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  completedText: {
    fontSize: 18,
    color: '#059669',
    fontWeight: '600',
    textAlign: 'center',
  },
  errorText: {
    color: '#ef4444',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 24,
  },
});

export default ReadingContentScreen;