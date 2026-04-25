import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, SafeAreaView, ActivityIndicator } from 'react-native';
import { useParent, useProfiles } from '../../context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';

type ChildProfileSelectionScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'ChildProfileSelection'>;
};

export function ChildProfileSelectionScreen({ navigation }: ChildProfileSelectionScreenProps) {
  const { parent } = useParent();
  const { profiles, activeProfile, setActiveProfile, isLoading } = useProfiles();

  if (isLoading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#f59e0b" />
      </SafeAreaView>
    );
  }

  const handleSelectProfile = async (profileId: string) => {
    await setActiveProfile(profileId);
    navigation.replace('MainTabs');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Who's Reading?</Text>
          <Text style={styles.subtitle}>Select your profile</Text>
        </View>

        {profiles.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>📚</Text>
            <Text style={styles.emptyText}>No profiles yet!</Text>
            <TouchableOpacity
              style={styles.parentButton}
              onPress={() => navigation.replace('ParentDashboard')}
            >
              <Text style={styles.parentButtonText}>Ask a Parent to Add One</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.profilesGrid}>
            {profiles.map((profile) => (
              <TouchableOpacity
                key={profile.id}
                style={[
                  styles.profileCard,
                  { borderColor: profile.color || '#f59e0b' },
                  activeProfile?.id === profile.id && styles.activeCard,
                ]}
                onPress={() => handleSelectProfile(profile.id)}
              >
                <Text style={styles.avatar}>{profile.avatar || '👤'}</Text>
                <Text style={styles.profileName}>{profile.name}</Text>
                {activeProfile?.id === profile.id && (
                  <View style={[styles.activeIndicator, { backgroundColor: profile.color || '#f59e0b' }]}>
                    <Text style={styles.checkmark}>✓</Text>
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        )}

        <TouchableOpacity
          style={styles.switchButton}
          onPress={() => navigation.replace('ParentLogin')}
        >
          <Text style={styles.switchText}>Parent Login</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#faf5ff',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#faf5ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: '#6b7280',
  },
  profilesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 16,
    marginBottom: 32,
  },
  profileCard: {
    width: 140,
    height: 160,
    backgroundColor: '#ffffff',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  activeCard: {
    backgroundColor: '#fef3c7',
  },
  avatar: {
    fontSize: 48,
    marginBottom: 12,
  },
  profileName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
  },
  activeIndicator: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  emptyState: {
    alignItems: 'center',
    marginBottom: 32,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 18,
    color: '#6b7280',
    marginBottom: 16,
  },
  parentButton: {
    backgroundColor: '#f59e0b',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 24,
  },
  parentButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  switchButton: {
    alignItems: 'center',
    marginTop: 16,
    padding: 12,
  },
  switchText: {
    color: '#9ca3af',
    fontSize: 14,
  },
});

export default ChildProfileSelectionScreen;