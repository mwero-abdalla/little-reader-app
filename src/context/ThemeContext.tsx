import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface Theme {
  isDark: boolean;
  colors: {
    background: string;
    card: string;
    text: string;
    textSecondary: string;
    primary: string;
    secondary: string;
    border: string;
    success: string;
    error: string;
    warning: string;
  };
}

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  setDarkMode: (isDark: boolean) => void;
}

const lightTheme: Theme = {
  isDark: false,
  colors: {
    background: '#faf5ff',
    card: '#ffffff',
    text: '#1f2937',
    textSecondary: '#6b7280',
    primary: '#f59e0b',
    secondary: '#14b8a6',
    border: '#e5e7eb',
    success: '#22c55e',
    error: '#ef4444',
    warning: '#eab308',
  },
};

const darkTheme: Theme = {
  isDark: true,
  colors: {
    background: '#0f172a',
    card: '#1e293b',
    text: '#f1f5f9',
    textSecondary: '#94a3b8',
    primary: '#fbbf24',
    secondary: '#2dd4bf',
    border: '#334155',
    success: '#4ade80',
    error: '#f87171',
    warning: '#facc15',
  },
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const STORAGE_KEY = 'themeMode';

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    loadTheme();
  }, []);

  const loadTheme = async () => {
    try {
      const savedTheme = await AsyncStorage.getItem(STORAGE_KEY);
      if (savedTheme !== null) {
        setIsDark(savedTheme === 'dark');
      }
    } catch (error) {
      console.error('Error loading theme:', error);
    }
  };

  const toggleTheme = useCallback(() => {
    const newIsDark = !isDark;
    setIsDark(newIsDark);
    AsyncStorage.setItem(STORAGE_KEY, newIsDark ? 'dark' : 'light');
  }, [isDark]);

  const setDarkMode = useCallback((darkMode: boolean) => {
    setIsDark(darkMode);
    AsyncStorage.setItem(STORAGE_KEY, darkMode ? 'dark' : 'light');
  }, []);

  const theme = isDark ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setDarkMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

export default ThemeContext;