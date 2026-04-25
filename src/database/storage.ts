import AsyncStorage from '@react-native-async-storage/async-storage';
import { Parent, Profile, Story, Exercise, Progress, Achievement } from '../types';

const STORAGE_KEYS = {
  PARENT: 'parent',
  PROFILES: 'profiles',
  ACTIVE_PROFILE_ID: 'activeProfileId',
  STORIES: (profileId: string) => `stories:${profileId}`,
  EXERCISES: (profileId: string, storyId: string) => `exercises:${profileId}:${storyId}`,
  PROGRESS: (profileId: string) => `progress:${profileId}`,
  ACHIEVEMENTS: (profileId: string) => `achievements:${profileId}`,
};

export const storage = {
  async getParent(): Promise<Parent | null> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.PARENT);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error getting parent:', error);
      return null;
    }
  },

  async saveParent(parent: Parent): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.PARENT, JSON.stringify(parent));
    } catch (error) {
      console.error('Error saving parent:', error);
    }
  },

  async getProfiles(): Promise<Profile[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.PROFILES);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting profiles:', error);
      return [];
    }
  },

  async saveProfiles(profiles: Profile[]): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.PROFILES, JSON.stringify(profiles));
    } catch (error) {
      console.error('Error saving profiles:', error);
    }
  },

  async getActiveProfileId(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(STORAGE_KEYS.ACTIVE_PROFILE_ID);
    } catch (error) {
      console.error('Error getting active profile ID:', error);
      return null;
    }
  },

  async setActiveProfileId(profileId: string): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.ACTIVE_PROFILE_ID, profileId);
    } catch (error) {
      console.error('Error setting active profile ID:', error);
    }
  },

  async getStories(profileId: string): Promise<Story[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.STORIES(profileId));
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting stories:', error);
      return [];
    }
  },

  async saveStories(profileId: string, stories: Story[]): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.STORIES(profileId), JSON.stringify(stories));
    } catch (error) {
      console.error('Error saving stories:', error);
    }
  },

  async getExercises(profileId: string, storyId: string): Promise<Exercise[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.EXERCISES(profileId, storyId));
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting exercises:', error);
      return [];
    }
  },

  async saveExercises(profileId: string, storyId: string, exercises: Exercise[]): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.EXERCISES(profileId, storyId), JSON.stringify(exercises));
    } catch (error) {
      console.error('Error saving exercises:', error);
    }
  },

  async getProgress(profileId: string): Promise<Progress | null> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.PROGRESS(profileId));
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error getting progress:', error);
      return null;
    }
  },

  async saveProgress(profileId: string, progress: Progress): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.PROGRESS(profileId), JSON.stringify(progress));
    } catch (error) {
      console.error('Error saving progress:', error);
    }
  },

  async getAchievements(profileId: string): Promise<Achievement[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.ACHIEVEMENTS(profileId));
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting achievements:', error);
      return [];
    }
  },

  async saveAchievements(profileId: string, achievements: Achievement[]): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.ACHIEVEMENTS(profileId), JSON.stringify(achievements));
    } catch (error) {
      console.error('Error saving achievements:', error);
    }
  },

  async deleteProfileData(profileId: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(STORAGE_KEYS.STORIES(profileId));
      await AsyncStorage.removeItem(STORAGE_KEYS.PROGRESS(profileId));
      await AsyncStorage.removeItem(STORAGE_KEYS.ACHIEVEMENTS(profileId));
    } catch (error) {
      console.error('Error deleting profile data:', error);
    }
  },

  async clearAll(): Promise<void> {
    try {
      const keys = await AsyncStorage.getAllKeys();
      for (const key of keys) { 
        if (key.startsWith('stories:') || 
            key.startsWith('progress:') || 
            key.startsWith('achievements:')) {
          await AsyncStorage.removeItem(key);
        }
      }
    } catch (error) {
      console.error('Error clearing all data:', error);
    }
  },
};

export default storage;