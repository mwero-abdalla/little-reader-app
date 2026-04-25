import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ParentProvider, ProfileProvider, StoriesProvider, ProgressProvider, ExercisesProvider, ThemeProvider } from './src/context';
import { AppNavigator } from './src/navigation/AppNavigator';
import { useTheme } from './src/context/ThemeContext';
import { View } from 'react-native';

function AppContent() {
  const { theme } = useTheme();

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <StatusBar style={theme.isDark ? 'light' : 'dark'} />
      <ParentProvider>
        <ProfileProvider>
          <StoriesProvider>
            <ProgressProvider>
              <ExercisesProvider>
                <AppNavigator />
              </ExercisesProvider>
            </ProgressProvider>
          </StoriesProvider>
        </ProfileProvider>
      </ParentProvider>
    </View>
  );
}

function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

export default App;