import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { generateId } from '../utils/generateId';
import { Story } from '../types';
import { storage } from '../database';
import { useProfiles } from './ProfileContext';

interface StoriesContextType {
  stories: Story[];
  isLoading: boolean;
  addStory: (title: string, content: string, sourceType?: 'text' | 'pdf' | 'docx') => Promise<Story>;
  updateStory: (storyId: string, updates: Partial<Omit<Story, 'id' | 'profileId' | 'createdAt'>>) => Promise<void>;
  deleteStory: (storyId: string) => Promise<void>;
  getStoryById: (storyId: string) => Story | undefined;
  markStoryCompleted: (storyId: string) => Promise<void>;
  refreshStories: () => Promise<void>;
}

const StoriesContext = createContext<StoriesContextType | undefined>(undefined);

interface StoriesProviderProps {
  children: ReactNode;
}

export function StoriesProvider({ children }: StoriesProviderProps) {
  const { activeProfile } = useProfiles();
  const [stories, setStories] = useState<Story[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const refreshStories = useCallback(async () => {
    if (!activeProfile) {
      setStories([]);
      return;
    }
    setIsLoading(true);
    try {
      const loadedStories = await storage.getStories(activeProfile.id);
      setStories(loadedStories);
    } catch (error) {
      console.error('Error refreshing stories:', error);
    } finally {
      setIsLoading(false);
    }
  }, [activeProfile]);

  useEffect(() => {
    refreshStories();
  }, [refreshStories]);

  const addStory = useCallback(async (title: string, content: string, sourceType: 'text' | 'pdf' | 'docx' = 'text'): Promise<Story> => {
    if (!activeProfile) throw new Error('No active profile');

    const wordCount = content.trim().split(/\s+/).filter(w => w.length > 0).length;
    
    const newStory: Story = {
      id: generateId(),
      profileId: activeProfile.id,
      title: title.trim(),
      content: content,
      sourceType,
      wordCount,
      isCompleted: false,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    const updatedStories = [...stories, newStory];
    await storage.saveStories(activeProfile.id, updatedStories);
    setStories(updatedStories);
    return newStory;
  }, [activeProfile, stories]);

  const updateStory = useCallback(async (storyId: string, updates: Partial<Omit<Story, 'id' | 'profileId' | 'createdAt'>>) => {
    if (!activeProfile) return;

    const updatedStories = stories.map(s => {
      if (s.id === storyId) {
        return { ...s, ...updates, updatedAt: Date.now() };
      }
      return s;
    });
    await storage.saveStories(activeProfile.id, updatedStories);
    setStories(updatedStories);
  }, [activeProfile, stories]);

  const deleteStory = useCallback(async (storyId: string) => {
    if (!activeProfile) return;

    const updatedStories = stories.filter(s => s.id !== storyId);
    await storage.saveStories(activeProfile.id, updatedStories);
    setStories(updatedStories);
  }, [activeProfile, stories]);

  const getStoryById = useCallback((storyId: string): Story | undefined => {
    return stories.find(s => s.id === storyId);
  }, [stories]);

  const markStoryCompleted = useCallback(async (storyId: string) => {
    await updateStory(storyId, { isCompleted: true });
  }, [updateStory]);

  return (
    <StoriesContext.Provider
      value={{
        stories,
        isLoading,
        addStory,
        updateStory,
        deleteStory,
        getStoryById,
        markStoryCompleted,
        refreshStories,
      }}
    >
      {children}
    </StoriesContext.Provider>
  );
}

export function useStories(): StoriesContextType {
  const context = useContext(StoriesContext);
  if (!context) {
    throw new Error('useStories must be used within a StoriesProvider');
  }
  return context;
}

export default StoriesContext;