import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { generateId } from '../utils/generateId';
import { Profile } from '../types';
import { storage } from '../database';

interface ProfileContextType {
  profiles: Profile[];
  activeProfile: Profile | null;
  isLoading: boolean;
  setActiveProfile: (profileId: string) => Promise<void>;
  addProfile: (name: string, avatar?: string, color?: string) => Promise<Profile>;
  updateProfile: (profileId: string, updates: Partial<Omit<Profile, 'id' | 'createdAt'>>) => Promise<void>;
  deleteProfile: (profileId: string) => Promise<void>;
  refreshProfiles: () => Promise<void>;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

interface ProfileProviderProps {
  children: ReactNode;
}

export function ProfileProvider({ children }: ProfileProviderProps) {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [activeProfile, setActiveProfileState] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshProfiles = useCallback(async () => {
    try {
      const loadedProfiles = await storage.getProfiles();
      setProfiles(loadedProfiles);

      const activeId = await storage.getActiveProfileId();
      if (activeId && loadedProfiles.length > 0) {
        const profile = loadedProfiles.find(p => p.id === activeId);
        if (profile) {
          setActiveProfileState(profile);
        }
      }
    } catch (error) {
      console.error('Error refreshing profiles:', error);
    }
  }, []);

  useEffect(() => {
    const initializeProfiles = async () => {
      setIsLoading(true);
      await refreshProfiles();
      setIsLoading(false);
    };
    initializeProfiles();
  }, [refreshProfiles]);

  const setActiveProfile = useCallback(async (profileId: string) => {
    try {
      const profile = profiles.find(p => p.id === profileId);
      if (profile) {
        await storage.setActiveProfileId(profileId);
        setActiveProfileState(profile);
      }
    } catch (error) {
      console.error('Error setting active profile:', error);
      throw error;
    }
  }, [profiles]);

  const addProfile = useCallback(async (name: string, avatar?: string, color?: string): Promise<Profile> => {
    const newProfile: Profile = {
      id: generateId(),
      name: name.trim(),
      avatar: avatar || '👤',
      color: color || '#f59e0b',
      createdAt: Date.now(),
    };

    setProfiles(prev => {
      const updated = [...prev, newProfile];
      storage.saveProfiles(updated).catch(console.error);
      return updated;
    });

    await storage.setActiveProfileId(newProfile.id);
    setActiveProfileState(newProfile);

    const initialProgress = {
      id: generateId(),
      profileId: newProfile.id,
      wordsRead: 0,
      storiesCompleted: 0,
      exercisesCompleted: 0,
      exercisesCorrect: 0,
      currentStreak: 0,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    await storage.saveProgress(newProfile.id, initialProgress);

    return newProfile;
  }, []);

  const updateProfile = useCallback(async (profileId: string, updates: Partial<Omit<Profile, 'id' | 'createdAt'>>) => {
    try {
      const updatedProfiles = profiles.map(p => {
        if (p.id === profileId) {
          return { ...p, ...updates };
        }
        return p;
      });
      await storage.saveProfiles(updatedProfiles);
      setProfiles(updatedProfiles);

      if (activeProfile?.id === profileId) {
        const updated = updatedProfiles.find(p => p.id === profileId);
        if (updated) {
          setActiveProfileState(updated);
        }
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      throw error;
    }
  }, [profiles, activeProfile]);

  const deleteProfile = useCallback(async (profileId: string) => {
    try {
      const updatedProfiles = profiles.filter(p => p.id !== profileId);
      await storage.saveProfiles(updatedProfiles);
      await storage.deleteProfileData(profileId);
      setProfiles(updatedProfiles);

      if (activeProfile?.id === profileId) {
        if (updatedProfiles.length > 0) {
          await storage.setActiveProfileId(updatedProfiles[0].id);
          setActiveProfileState(updatedProfiles[0]);
        } else {
          setActiveProfileState(null);
        }
      }
    } catch (error) {
      console.error('Error deleting profile:', error);
      throw error;
    }
  }, [profiles, activeProfile]);

  return (
    <ProfileContext.Provider
      value={{
        profiles,
        activeProfile,
        isLoading,
        setActiveProfile,
        addProfile,
        updateProfile,
        deleteProfile,
        refreshProfiles,
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfiles(): ProfileContextType {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfiles must be used within a ProfileProvider');
  }
  return context;
}

export default ProfileContext;