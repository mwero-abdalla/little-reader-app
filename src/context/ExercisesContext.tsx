import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { generateId } from '../utils/generateId';
import { Exercise, ExerciseType } from '../types';
import { storage } from '../database';
import { useProfiles } from './ProfileContext';
import { useStories } from './StoriesContext';

interface ExercisesContextType {
  exercises: Map<string, Exercise[]>;
  isLoading: boolean;
  generateExercises: (storyId: string) => Promise<Exercise[]>;
  getExercisesForStory: (storyId: string) => Exercise[];
  clearExercises: (storyId: string) => Promise<void>;
  refreshExercises: () => Promise<void>;
}

const ExercisesContext = createContext<ExercisesContextType | undefined>(undefined);

interface ExercisesProviderProps {
  children: ReactNode;
}

const VOCABULARY: Record<string, string[]> = {
  easy: ['cat', 'dog', 'sun', 'run', 'big', 'red', 'box', 'hat', 'bird', 'tree'],
  medium: ['happy', 'jump', 'quickly', 'beautiful', 'friend', 'school', 'learn', 'read', 'write', 'think'],
  hard: ['adventure', 'wonderful', 'magnificent', 'explore', 'discover', 'imagination', 'creativity', 'knowledge', 'journey', 'treasure'],
};

function generateMockExercises(storyId: string, profileId: string, content: string): Exercise[] {
  const words = content.toLowerCase().split(/\s+/).filter(w => w.length > 2);
  const exercises: Exercise[] = [];
  
  const allVocab = [...VOCABULARY.easy, ...VOCABULARY.medium, ...VOCABULARY.hard];
  const storyWords = words.filter(w => allVocab.some(v => v.toLowerCase() === w.toLowerCase()));
  const uniqueWords = [...new Set(storyWords)].slice(0, 5);
  
  if (uniqueWords.length >= 2) {
    const shuffled = [...uniqueWords].sort(() => Math.random() - 0.5);
    const correct = shuffled[0];
    const others = allVocab.filter(v => !uniqueWords.includes(v)).sort(() => Math.random() - 0.5).slice(0, 3);
    const options = [...others, correct].sort(() => Math.random() - 0.5);
    
    exercises.push({
      id: generateId(),
      profileId,
      storyId,
      type: 'fill_blank',
      question: `Complete the sentence: "The ${correct.toUpperCase()} is very special."`,
      answer: correct,
      options,
      createdAt: Date.now(),
    });
  }

  if (uniqueWords.length >= 3) {
    const pairs: [string, string][] = [
      ['happy', 'feeling joy'],
      ['friend', 'someone you like'],
      ['learn', 'get knowledge'],
      ['read', 'look at words'],
      ['write', 'put words on paper'],
      ['think', 'use your mind'],
      ['run', 'move fast'],
      ['jump', 'go up in air'],
    ];
    
    const available = pairs.filter(p => 
      uniqueWords.some(w => w.toLowerCase() === p[0].toLowerCase())
    );
    
    if (available.length >= 2) {
      const selected = available.slice(0, 2);
      for (const [word, meaning] of selected) {
        const otherMeanings = pairs
          .filter(p => !selected.includes(p))
          .sort(() => Math.random() - 0.5)
          .slice(0, 2)
          .map(p => p[1]);
        
        exercises.push({
          id: generateId(),
          profileId,
          storyId,
          type: 'match',
          question: `What does "${word}" mean?`,
          answer: meaning,
          options: [meaning, ...otherMeanings].sort(() => Math.random() - 0.5),
          createdAt: Date.now(),
        });
      }
    }
  }

  if (uniqueWords.length >= 1) {
    const word = uniqueWords[Math.floor(Math.random() * uniqueWords.length)];
    const pronunciations = ['pronounce', 'spelling', 'read aloud'];
    const correct = pronunciations[0];
    
    exercises.push({
      id: generateId(),
      profileId,
      storyId,
      type: 'pronunciation',
      question: `How do you practice the word "${word}"?`,
      answer: correct,
      options: pronunciations.sort(() => Math.random() - 0.5),
      createdAt: Date.now(),
    });
  }

  return exercises;
}

export function ExercisesProvider({ children }: ExercisesProviderProps) {
  const { activeProfile } = useProfiles();
  const { getStoryById } = useStories();
  const [exercisesMap, setExercisesMap] = useState<Map<string, Exercise[]>>(new Map());
  const [isLoading, setIsLoading] = useState(false);

  const refreshExercises = useCallback(async () => {
    if (!activeProfile) {
      setExercisesMap(new Map());
      return;
    }
    setIsLoading(true);
    try {
      const stories = await storage.getStories(activeProfile.id);
      const newMap = new Map<string, Exercise[]>();
      
      for (const story of stories) {
        const exercises = await storage.getExercises(activeProfile.id, story.id);
        newMap.set(story.id, exercises);
      }
      
      setExercisesMap(newMap);
    } catch (error) {
      console.error('Error refreshing exercises:', error);
    } finally {
      setIsLoading(false);
    }
  }, [activeProfile]);

  useEffect(() => {
    refreshExercises();
  }, [refreshExercises]);

  const generateExercises = useCallback(async (storyId: string): Promise<Exercise[]> => {
    if (!activeProfile) throw new Error('No active profile');
    
    const story = getStoryById(storyId);
    if (!story) throw new Error('Story not found');

    const newExercises = generateMockExercises(storyId, activeProfile.id, story.content);
    
    const updatedExercises = [...(exercisesMap.get(storyId) || []), ...newExercises];
    await storage.saveExercises(activeProfile.id, storyId, updatedExercises);
    
    const newMap = new Map(exercisesMap);
    newMap.set(storyId, updatedExercises);
    setExercisesMap(newMap);
    
    return newExercises;
  }, [activeProfile, getStoryById, exercisesMap]);

  const getExercisesForStory = useCallback((storyId: string): Exercise[] => {
    return exercisesMap.get(storyId) || [];
  }, [exercisesMap]);

  const clearExercises = useCallback(async (storyId: string) => {
    if (!activeProfile) return;
    
    await storage.saveExercises(activeProfile.id, storyId, []);
    const newMap = new Map(exercisesMap);
    newMap.set(storyId, []);
    setExercisesMap(newMap);
  }, [activeProfile, exercisesMap]);

  return (
    <ExercisesContext.Provider
      value={{
        exercises: exercisesMap,
        isLoading,
        generateExercises,
        getExercisesForStory,
        clearExercises,
        refreshExercises,
      }}
    >
      {children}
    </ExercisesContext.Provider>
  );
}

export function useExercises(): ExercisesContextType {
  const context = useContext(ExercisesContext);
  if (!context) {
    throw new Error('useExercises must be used within an ExercisesProvider');
  }
  return context;
}

export default ExercisesContext;