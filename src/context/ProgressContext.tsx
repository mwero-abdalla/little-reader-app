import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { generateId } from '../utils/generateId';
import { Progress, Achievement } from '../types';
import { storage } from '../database';
import { useProfiles } from './ProfileContext';

interface ProgressContextType {
  progress: Progress | null;
  achievements: Achievement[];
  isLoading: boolean;
  updateWordsRead: (wordCount: number) => Promise<void>;
  incrementStoriesCompleted: () => Promise<void>;
  incrementExercisesCompleted: (correct: boolean) => Promise<void>;
  updateLastReadStory: (storyId: string) => Promise<void>;
  checkAchievements: () => Promise<void>;
  refreshProgress: () => Promise<void>;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

interface ProgressProviderProps {
  children: ReactNode;
}

const ACHIEVEMENT_DEFINITIONS: Omit<Achievement, 'id' | 'profileId' | 'unlockedAt'>[] = [
  { type: 'first_story', title: 'First Story', description: 'Complete your first story!' },
  { type: 'ten_stories', title: 'Bookworm', description: 'Complete 10 stories!' },
  { type: 'first_exercise', title: 'Practice Makes Perfect', description: 'Complete your first exercise!' },
  { type: 'streak_3', title: 'On Fire!', description: 'Read 3 days in a row!' },
  { type: 'streak_7', title: 'Week Warrior', description: 'Read 7 days in a row!' },
  { type: 'word_master', title: 'Word Master', description: 'Read 1000 words!' },
];

export function ProgressProvider({ children }: ProgressProviderProps) {
  const { activeProfile } = useProfiles();
  const [progress, setProgress] = useState<Progress | null>(null);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const refreshProgress = useCallback(async () => {
    if (!activeProfile) {
      setProgress(null);
      setAchievements([]);
      return;
    }
    setIsLoading(true);
    try {
      const loadedProgress = await storage.getProgress(activeProfile.id);
      if (!loadedProgress) {
        const newProgress: Progress = {
          id: generateId(),
          profileId: activeProfile.id,
          wordsRead: 0,
          storiesCompleted: 0,
          exercisesCompleted: 0,
          exercisesCorrect: 0,
          currentStreak: 0,
          createdAt: Date.now(),
          updatedAt: Date.now(),
        };
        await storage.saveProgress(activeProfile.id, newProgress);
        setProgress(newProgress);
      } else {
        setProgress(loadedProgress);
      }
      const loadedAchievements = await storage.getAchievements(activeProfile.id);
      setAchievements(loadedAchievements);
    } catch (error) {
      console.error('Error refreshing progress:', error);
    } finally {
      setIsLoading(false);
    }
  }, [activeProfile]);

  useEffect(() => {
    refreshProgress();
  }, [refreshProgress]);

  const updateWordsRead = useCallback(async (wordCount: number) => {
    if (!progress || !activeProfile) return;
    const updated: Progress = {
      ...progress,
      wordsRead: progress.wordsRead + wordCount,
      updatedAt: Date.now(),
    };
    await storage.saveProgress(activeProfile.id, updated);
    setProgress(updated);
    await checkAchievements();
  }, [progress, activeProfile]);

  const incrementStoriesCompleted = useCallback(async () => {
    if (!progress || !activeProfile) return;
    const updated: Progress = {
      ...progress,
      storiesCompleted: progress.storiesCompleted + 1,
      updatedAt: Date.now(),
    };
    await storage.saveProgress(activeProfile.id, updated);
    setProgress(updated);
    await checkAchievements();
  }, [progress, activeProfile]);

  const incrementExercisesCompleted = useCallback(async (correct: boolean) => {
    if (!progress || !activeProfile) return;
    const updated: Progress = {
      ...progress,
      exercisesCompleted: progress.exercisesCompleted + 1,
      exercisesCorrect: correct ? progress.exercisesCorrect + 1 : progress.exercisesCorrect,
      updatedAt: Date.now(),
    };
    await storage.saveProgress(activeProfile.id, updated);
    setProgress(updated);
    await checkAchievements();
  }, [progress, activeProfile]);

  const updateLastReadStory = useCallback(async (storyId: string) => {
    if (!progress || !activeProfile) return;
    const now = Date.now();
    const lastReadDate = progress.lastReadDate || now;
    const daysSinceLastRead = Math.floor((now - lastReadDate) / (1000 * 60 * 60 * 24));
    
    let newStreak = progress.currentStreak;
    if (daysSinceLastRead === 1) {
      newStreak = progress.currentStreak + 1;
    } else if (daysSinceLastRead > 1) {
      newStreak = 1;
    }

    const updated: Progress = {
      ...progress,
      lastReadStoryId: storyId,
      lastReadDate: now,
      currentStreak: newStreak,
      updatedAt: Date.now(),
    };
    await storage.saveProgress(activeProfile.id, updated);
    setProgress(updated);
    await checkAchievements();
  }, [progress, activeProfile]);

  const checkAchievements = useCallback(async () => {
    if (!progress || !activeProfile) return;

    const unlockedAchievements: Achievement[] = [];
    const currentAchievements = await storage.getAchievements(activeProfile.id);
    const unlockedIds = new Set(currentAchievements.map(a => a.type));

    if (progress.storiesCompleted >= 1 && !unlockedIds.has('first_story')) {
      unlockedAchievements.push({ type: 'first_story', id: '', profileId: '', title: 'First Story', description: 'Complete your first story!', unlockedAt: undefined });
    }
    if (progress.storiesCompleted >= 10 && !unlockedIds.has('ten_stories')) {
      unlockedAchievements.push({ type: 'ten_stories', id: '', profileId: '', title: 'Bookworm', description: 'Complete 10 stories!', unlockedAt: undefined });
    }
    if (progress.exercisesCompleted >= 1 && !unlockedIds.has('first_exercise')) {
      unlockedAchievements.push({ type: 'first_exercise', id: '', profileId: '', title: 'Practice Makes Perfect', description: 'Complete your first exercise!', unlockedAt: undefined });
    }
    if (progress.currentStreak >= 3 && !unlockedIds.has('streak_3')) {
      unlockedAchievements.push({ type: 'streak_3', id: '', profileId: '', title: 'On Fire!', description: 'Read 3 days in a row!', unlockedAt: undefined });
    }
    if (progress.currentStreak >= 7 && !unlockedIds.has('streak_7')) {
      unlockedAchievements.push({ type: 'streak_7', id: '', profileId: '', title: 'Week Warrior', description: 'Read 7 days in a row!', unlockedAt: undefined });
    }
    if (progress.wordsRead >= 1000 && !unlockedIds.has('word_master')) {
      unlockedAchievements.push({ type: 'word_master', id: '', profileId: '', title: 'Word Master', description: 'Read 1000 words!', unlockedAt: undefined });
    }

    if (unlockedAchievements.length > 0) {
      const newAchievements: Achievement[] = unlockedAchievements.map(a => ({
        ...a,
        id: generateId(),
        profileId: activeProfile.id,
        unlockedAt: Date.now(),
      }));
      const allAchievements = [...currentAchievements, ...newAchievements];
      await storage.saveAchievements(activeProfile.id, allAchievements);
      setAchievements(allAchievements);
    }
  }, [progress, activeProfile]);

  return (
    <ProgressContext.Provider
      value={{
        progress,
        achievements,
        isLoading,
        updateWordsRead,
        incrementStoriesCompleted,
        incrementExercisesCompleted,
        updateLastReadStory,
        checkAchievements,
        refreshProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
}

export default ProgressContext;