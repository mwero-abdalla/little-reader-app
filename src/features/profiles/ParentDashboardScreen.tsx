import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, SafeAreaView, Alert } from 'react-native';
import { useParent, useProfiles } from '../../context';
import { Button, Card } from '../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';

type ParentDashboardScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'ParentDashboard'>;
};

export function ParentDashboardScreen({ navigation }: ParentDashboardScreenProps) {
  const { parent, logoutParent } = useParent();
  const { profiles } = useProfiles();

  const handleLogout = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          onPress: async () => {
            await logoutParent();
            navigation.replace('ParentLogin');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Parent Dashboard</Text>
          <Text style={styles.welcome}>Welcome, {parent?.name}!</Text>
        </View>

        <Card style={styles.statsCard}>
          <Text style={styles.statsTitle}>Children's Profiles</Text>
          <Text style={styles.statsValue}>{profiles.length}</Text>
          <Text style={styles.statsLabel}>profiles created</Text>
        </Card>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Manage Children</Text>
          
          {profiles.map((profile) => (
            <TouchableOpacity
              key={profile.id}
              style={styles.profileCard}
              onPress={() => navigation.navigate('EditProfile', { profileId: profile.id })}
            >
              <Text style={styles.profileAvatar}>{profile.avatar || '👤'}</Text>
              <View style={styles.profileInfo}>
                <Text style={styles.profileName}>{profile.name}</Text>
              </View>
              <Text style={styles.profileArrow}>→</Text>
            </TouchableOpacity>
          ))}

          <TouchableOpacity
            style={styles.addButton}
            onPress={() => navigation.navigate('AddChildProfile')}
          >
            <Text style={styles.addIcon}>➕</Text>
            <Text style={styles.addText}>Add Child Profile</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Actions</Text>
          
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('ChildProfileSelection')}
          >
            <Text style={styles.actionIcon}>👶</Text>
            <Text style={styles.actionText}>Switch to Child View</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleLogout}
          >
            <Text style={styles.actionIcon}>🚪</Text>
            <Text style={[styles.actionText, styles.logoutText]}>Sign Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#faf5ff',
  },
  content: {
    padding: 24,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  welcome: {
    fontSize: 16,
    color: '#6b7280',
    marginTop: 4,
  },
  statsCard: {
    alignItems: 'center',
    marginBottom: 24,
  },
  statsTitle: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 8,
  },
  statsValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#f59e0b',
  },
  statsLabel: {
    fontSize: 14,
    color: '#6b7280',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 12,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
  },
  profileAvatar: {
    fontSize: 32,
    marginRight: 12,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
  },
  profileArrow: {
    fontSize: 18,
    color: '#9ca3af',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fef3c7',
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
    borderWidth: 2,
    borderColor: '#f59e0b',
    borderStyle: 'dashed',
  },
  addIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  addText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#f59e0b',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
  },
  actionIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  actionText: {
    fontSize: 16,
    color: '#1f2937',
  },
  logoutText: {
    color: '#ef4444',
  },
});

export default ParentDashboardScreen;