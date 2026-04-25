import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useProfiles } from '../../context';
import { Button, Input, AvatarPicker, ColorPicker } from '../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';

type ProfileSetupScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'ProfileSetup'>;
};

export function ProfileSetupScreen({ navigation }: ProfileSetupScreenProps) {
  const { addProfile } = useProfiles();
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState('👤');
  const [color, setColor] = useState('#f59e0b');
  const [error, setError] = useState('');

  const handleCreate = async () => {
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError('Please enter a name');
      return;
    }
    if (trimmedName.length < 2) {
      setError('Name must be at least 2 characters');
      return;
    }
    if (trimmedName.length > 20) {
      setError('Name must be less than 20 characters');
      return;
    }

    try {
      console.log('Creating profile with:', { name: trimmedName, avatar, color });
      const result = await addProfile(trimmedName, avatar, color);
      console.log('Profile created successfully:', result);
      navigation.replace('MainTabs');
    } catch (err) {
      console.error('Failed to create profile:', err);
      setError('Failed to create profile. Please try again.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Create Your Profile</Text>
          <Text style={styles.subtitle}>Make it yours!</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What's your name?</Text>
          <Input
            value={name}
            onChangeText={(text) => {
              setName(text);
              setError('');
            }}
            placeholder="Enter your name"
            error={error}
            autoFocus
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Choose an avatar</Text>
          <AvatarPicker selected={avatar} onSelect={setAvatar} />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Pick your favorite color</Text>
          <ColorPicker selected={color} onSelect={setColor} />
        </View>

        <Button
          title="Let's Read!"
          onPress={handleCreate}
          size="lg"
          style={styles.createButton}
        />

        <TouchableOpacity
          style={styles.skipButton}
          onPress={() => navigation.replace('MainTabs')}
        >
          <Text style={styles.skipText}>Skip for now</Text>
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
  content: {
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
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
  createButton: {
    marginTop: 16,
  },
  skipButton: {
    alignItems: 'center',
    marginTop: 16,
    padding: 12,
  },
  skipText: {
    color: '#9ca3af',
    fontSize: 14,
  },
});

export default ProfileSetupScreen;