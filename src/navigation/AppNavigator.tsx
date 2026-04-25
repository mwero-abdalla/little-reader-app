import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, View, StyleSheet } from 'react-native';

import { ParentSetupScreen } from '../features/profiles/ParentSetupScreen';
import { ParentLoginScreen } from '../features/profiles/ParentLoginScreen';
import { ParentDashboardScreen } from '../features/profiles/ParentDashboardScreen';
import { AddChildProfileScreen } from '../features/profiles/AddChildProfileScreen';
import { ChildProfileSelectionScreen } from '../features/profiles/ChildProfileSelectionScreen';
import { EditProfileScreen } from '../features/profiles/EditProfileScreen';
import { SettingsScreen } from '../features/profiles/SettingsScreen';
import { LibraryScreen } from '../features/stories/LibraryScreen';
import { AddStoryScreen } from '../features/stories/AddStoryScreen';
import { ReadingContentScreen } from '../features/stories/ReadingContentScreen';
import { PracticeScreen } from '../features/practice/PracticeScreen';
import { ExercisePracticeScreen } from '../features/practice/ExercisePracticeScreen';
import { ProgressScreen } from '../features/progress/ProgressScreen';
import { RootStackParamList, MainTabParamList } from '../types';
import { useParent } from '../context';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

function TabIcon({ icon, label }: { icon: string; label: string }) {
  return (
    <View style={styles.tabIcon}>
      <Text style={styles.tabEmoji}>{icon}</Text>
      <Text style={styles.tabLabel}>{label}</Text>
    </View>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: false,
      }}
    >
      <Tab.Screen
        name="Library"
        component={LibraryScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon icon="📚" label={focused ? 'Library' : ''} />
          ),
        }}
      />
      <Tab.Screen
        name="Practice"
        component={PracticeScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon icon="✏️" label={focused ? 'Practice' : ''} />
          ),
        }}
      />
      <Tab.Screen
        name="Progress"
        component={ProgressScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon icon="📊" label={focused ? 'Progress' : ''} />
          ),
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon icon="⚙️" label={focused ? 'Settings' : ''} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export function AppNavigator() {
  const { parent, isLoading } = useParent();

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
        }}
      >
        {!parent ? (
          <>
            <Stack.Screen name="ParentSetup" component={ParentSetupScreen} />
            <Stack.Screen name="ParentLogin" component={ParentLoginScreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="ParentDashboard" component={ParentDashboardScreen} />
            <Stack.Screen name="AddChildProfile" component={AddChildProfileScreen} />
            <Stack.Screen name="ChildProfileSelection" component={ChildProfileSelectionScreen} />
            <Stack.Screen name="MainTabs" component={MainTabs} />
            <Stack.Screen name="EditProfile" component={EditProfileScreen} />
            <Stack.Screen name="AddStory" component={AddStoryScreen} />
            <Stack.Screen name="ReadingContent" component={ReadingContentScreen} />
            <Stack.Screen name="ExercisePractice" component={ExercisePracticeScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#ffffff',
    borderTopWidth: 0,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    height: 80,
    paddingTop: 8,
    paddingBottom: 24,
  },
  tabIcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabEmoji: {
    fontSize: 24,
  },
  tabLabel: {
    fontSize: 10,
    color: '#6b7280',
    marginTop: 2,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#faf5ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: '#6b7280',
  },
});

export default AppNavigator;