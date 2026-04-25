import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { generateId } from '../utils/generateId';
import { Profile } from '../types';
import { storage } from '../database';
import { useParent } from './ParentContext';

interface ProfileContextType {
  profiles: Profile[];
  activeProfile: Profile | null;
  isLoading: boolean;
  setActiveProfile: (profileId: string) => Promise<void>;
  addProfile: (name: string, avatar?: string, color?: string) => Promise<Profile>;
  updateProfile: (profileId: string, updates: Partial<Omit<Profile, 'id' | 'createdAt' | 'parentId'>>) => Promise<void>;
  deleteProfile: (profileId: string) => Promise<void>;
  refreshProfiles: () => Promise<void>;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

interface ProfileProviderProps {
  children: ReactNode;
}

export function ProfileProvider({ children }: ProfileProviderProps) {
  const { parent } = useParent();
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [activeProfile, setActiveProfileState] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshProfiles = useCallback(async () => {
    try {
      const allProfiles = await storage.getProfiles();
      const parentProfiles = parent ? allProfiles.filter(p => p.parentId === parent.id) : [];
      setProfiles(parentProfiles);

      const activeId = await storage.getActiveProfileId();
      if (activeId && parentProfiles.length > 0) {
        const profile = parentProfiles.find(p => p.id === activeId);
        if (profile) {
          setActiveProfileState(profile);
        }
      } else {
        setActiveProfileState(null);
      }
    } catch (error) {
      console.error('Error refreshing profiles:', error);
    }
  }, [parent]);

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
    }
  }, [profiles]);

  const addProfile = useCallback(async (name: string, avatar?: string, color?: string): Promise<Profile> => {
    const newProfile: Profile = {
      id: generateId(),
      parentId: parent?.id || '',
      name: name.trim(),
      avatar: avatar || '👤',
      color: color || '#f59e0b',
      createdAt: Date.now(),
    };

    const allProfiles = await storage.getProfiles();
    const updatedProfiles = [...allProfiles, newProfile];
    await storage.saveProfiles(updatedProfiles);
    
    setProfiles(prev => [...prev, newProfile]);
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
  }, [parent]);

  const updateProfile = useCallback(async (profileId: string, updates: Partial<Omit<Profile, 'id' | 'createdAt' | 'parentId'>>) => {
    try {
      const allProfiles = await storage.getProfiles();
      const updatedProfiles = allProfiles.map(p => {
        if (p.id === profileId) {
          return { ...p, ...updates };
        }
        return p;
      });
      await storage.saveProfiles(updatedProfiles);
      
      const parentProfiles = parent ? updatedProfiles.filter(p => p.parentId === parent.id) : [];
      setProfiles(parentProfiles);

      if (activeProfile?.id === profileId) {
        const updated = parentProfiles.find(p => p.id === profileId);
        if (updated) {
          setActiveProfileState(updated);
        }
      }
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  }, [parent, activeProfile]);

  const deleteProfile = useCallback(async (profileId: string) => {
    try {
      const allProfiles = await storage.getProfiles();
      const updatedProfiles = allProfiles.filter(p => p.id !== profileId);
      await storage.saveProfiles(updatedProfiles);
      await storage.deleteProfileData(profileId);
      
      const parentProfiles = parent ? updatedProfiles.filter(p => p.parentId === parent.id) : [];
      setProfiles(parentProfiles);

      if (activeProfile?.id === profileId) {
        if (parentProfiles.length > 0) {
          await storage.setActiveProfileId(parentProfiles[0].id);
          setActiveProfileState(parentProfiles[0]);
        } else {
          setActiveProfileState(null);
        }
      }
    } catch (error) {
      console.error('Error deleting profile:', error);
    }
  }, [parent, activeProfile]);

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