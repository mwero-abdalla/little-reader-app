import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { Parent } from '../types';
import { storage } from '../database';

interface ParentContextType {
  parent: Parent | null;
  isLoading: boolean;
  createParent: (name: string, pin: string) => Promise<void>;
  loginParent: (pin: string) => Promise<boolean>;
  logoutParent: () => Promise<void>;
  refreshParent: () => Promise<void>;
}

const ParentContext = createContext<ParentContextType | undefined>(undefined);

interface ParentProviderProps {
  children: ReactNode;
}

export function ParentProvider({ children }: ParentProviderProps) {
  const [parent, setParent] = useState<Parent | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshParent = useCallback(async () => {
    try {
      const loadedParent = await storage.getParent();
      setParent(loadedParent);
    } catch (error) {
      console.error('Error refreshing parent:', error);
    }
  }, []);

  useEffect(() => {
    const initialize = async () => {
      setIsLoading(true);
      await refreshParent();
      setIsLoading(false);
    };
    initialize();
  }, [refreshParent]);

  const createParent = useCallback(async (name: string, pin: string) => {
    const newParent: Parent = {
      id: `parent_${Date.now()}`,
      name: name.trim(),
      pin: pin,
      createdAt: Date.now(),
    };
    await storage.saveParent(newParent);
    setParent(newParent);
  }, []);

  const loginParent = useCallback(async (pin: string): Promise<boolean> => {
    if (parent && parent.pin === pin) {
      return true;
    }
    return false;
  }, [parent]);

  const logoutParent = useCallback(async () => {
    setParent(null);
  }, []);

  return (
    <ParentContext.Provider
      value={{
        parent,
        isLoading,
        createParent,
        loginParent,
        logoutParent,
        refreshParent,
      }}
    >
      {children}
    </ParentContext.Provider>
  );
}

export function useParent(): ParentContextType {
  const context = useContext(ParentContext);
  if (!context) {
    throw new Error('useParent must be used within a ParentProvider');
  }
  return context;
}

export default ParentContext;