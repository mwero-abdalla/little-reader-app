import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useProfiles, useProgress } from '../../context';
import { Button, Input, AvatarPicker, ColorPicker } from '../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../../types';

type EditProfileScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'EditProfile'>;
  route: RouteProp<RootStackParamList, 'EditProfile'>;
};

export function EditProfileScreen({ navigation, route }: EditProfileScreenProps) {
  const { profileId } = route.params;
  const { profiles, updateProfile, deleteProfile } = useProfiles();
  const { refreshProgress } = useProgress();
  
  const profile = profiles.find(p => p.id === profileId);
  const [name, setName] = useState(profile?.name || '');
  const [avatar, setAvatar] = useState(profile?.avatar || '👤');
  const [color, setColor] = useState(profile?.color || '#f59e0b');
  const [error, setError] = useState('');

  if (!profile) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>Profile not found</Text>
      </SafeAreaView>
    );
  }

  const handleSave = async () => {
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError('Please enter a name');
      return;
    }
    if (trimmedName.length < 2) {
      setError('Name must be at least 2 characters');
      return;
    }

    try {
      await updateProfile(profileId, { name: trimmedName, avatar, color });
      navigation.goBack();
    } catch (err) {
      setError('Failed to update profile');
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Profile',
      `Are you sure you want to delete ${profile.name}'s profile? All progress will be lost!`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteProfile(profileId);
              await refreshProgress();
              if (profiles.length <= 1) {
                navigation.replace('AddChildProfile');
              } else {
                navigation.goBack();
              }
            } catch (err) {
              Alert.alert('Error', 'Failed to delete profile');
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backButton}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Edit Profile</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Name</Text>
          <Input
            value={name}
            onChangeText={(text) => {
              setName(text);
              setError('');
            }}
            placeholder="Enter your name"
            error={error}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Avatar</Text>
          <AvatarPicker selected={avatar} onSelect={setAvatar} />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Favorite Color</Text>
          <ColorPicker selected={color} onSelect={setColor} />
        </View>

        <Button title="Save Changes" onPress={handleSave} size="lg" style={styles.saveButton} />

        {profiles.length > 1 && (
          <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
            <Text style={styles.deleteText}>Delete Profile</Text>
          </TouchableOpacity>
        )}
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
  backButton: {
    fontSize: 16,
    color: '#f59e0b',
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1f2937',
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
  saveButton: {
    marginTop: 16,
  },
  deleteButton: {
    alignItems: 'center',
    marginTop: 24,
    padding: 12,
  },
  deleteText: {
    color: '#ef4444',
    fontSize: 16,
    fontWeight: '600',
  },
  errorText: {
    color: '#ef4444',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 24,
  },
});

export default EditProfileScreen;