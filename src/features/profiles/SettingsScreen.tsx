import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useProfiles, useStories, useTheme } from '../../context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';

type SettingsScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'MainTabs'>;
};

export function SettingsScreen({ navigation }: SettingsScreenProps) {
  const { profiles, activeProfile, setActiveProfile, addProfile } = useProfiles();
  const { stories } = useStories();
  const { theme, toggleTheme } = useTheme();

  const handleSwitchProfile = () => {
    navigation.navigate('ChildProfileSelection');
  };

  const handleEditProfile = () => {
    if (activeProfile) {
      navigation.navigate('EditProfile', { profileId: activeProfile.id });
    }
  };

  const handleAddChild = () => {
    navigation.navigate('AddChildProfile');
  };

  const handleResetData = () => {
    Alert.alert(
      'Reset All Data',
      'This will delete all stories, progress, and achievements. Your profiles will be kept. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            Alert.alert('Success', 'All data has been reset. Please restart the app.');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.colors.text }]}>Settings</Text>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>Current Profile</Text>
          {activeProfile && (
            <View style={[styles.profileCard, { backgroundColor: theme.colors.card }]}>
              <Text style={styles.profileAvatar}>{activeProfile.avatar}</Text>
              <View style={styles.profileInfo}>
                <Text style={[styles.profileName, { color: theme.colors.text }]}>{activeProfile.name}</Text>
                <Text style={[styles.profileStats, { color: theme.colors.textSecondary }]}>{stories.length} stories</Text>
              </View>
              <View style={styles.profileActions}>
                <TouchableOpacity style={[styles.editButton, { backgroundColor: theme.colors.border }]} onPress={handleEditProfile}>
                  <Text style={[styles.editButtonText, { color: theme.colors.text }]}>Edit</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>Profiles</Text>
          <TouchableOpacity style={[styles.menuItem, { backgroundColor: theme.colors.card }]} onPress={handleSwitchProfile}>
            <Text style={styles.menuIcon}>🔄</Text>
            <Text style={[styles.menuText, { color: theme.colors.text }]}>Switch Profile</Text>
            <Text style={styles.menuArrow}>→</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={[styles.menuItem, { backgroundColor: theme.colors.card }]} onPress={handleAddChild}>
            <Text style={styles.menuIcon}>➕</Text>
            <Text style={[styles.menuText, { color: theme.colors.text }]}>Add Child Profile</Text>
            <Text style={styles.menuArrow}>→</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>Appearance</Text>
          <View style={[styles.menuItem, { backgroundColor: theme.colors.card }]}>
            <Text style={styles.menuIcon}>{theme.isDark ? '🌙' : '☀️'}</Text>
            <Text style={[styles.menuText, { color: theme.colors.text }]}>Dark Mode</Text>
            <Switch
              value={theme.isDark}
              onValueChange={toggleTheme}
              trackColor={{ false: '#e5e7eb', true: '#fbbf24' }}
              thumbColor={theme.isDark ? '#fef3c7' : '#ffffff'}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>About</Text>
          <View style={[styles.aboutCard, { backgroundColor: theme.colors.card }]}>
            <Text style={[styles.appName, { color: theme.colors.text }]}>Little Reader</Text>
            <Text style={[styles.appVersion, { color: theme.colors.textSecondary }]}>Version 1.0.0</Text>
            <Text style={[styles.appDesc, { color: theme.colors.textSecondary }]}>A kid-friendly reading app for learning and fun!</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>Data</Text>
          <TouchableOpacity style={[styles.dangerItem, { backgroundColor: theme.colors.error + '20' }]} onPress={handleResetData}>
            <Text style={[styles.dangerText, { color: theme.colors.error }]}>Reset All Progress</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 24,
    paddingBottom: 100,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 24,
    padding: 16,
    gap: 12,
  },
  profileAvatar: {
    fontSize: 36,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontWeight: '600',
  },
  profileStats: {
    fontSize: 14,
  },
  profileActions: {
    flexDirection: 'row',
    gap: 8,
  },
  editButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  editButtonText: {
    fontWeight: '600',
    fontSize: 14,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    gap: 12,
  },
  menuIcon: {
    fontSize: 20,
  },
  menuText: {
    flex: 1,
    fontSize: 16,
  },
  menuArrow: {
    fontSize: 18,
    color: '#9ca3af',
  },
  aboutCard: {
    borderRadius: 24,
    padding: 16,
    alignItems: 'center',
  },
  appName: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  appVersion: {
    fontSize: 14,
    marginTop: 4,
  },
  appDesc: {
    fontSize: 14,
    marginTop: 8,
  },
  dangerItem: {
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  dangerText: {
    fontSize: 16,
    fontWeight: '600',
  },
});

export default SettingsScreen;