import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useParent, useProfiles } from '../../context';
import { Button, Input, AvatarPicker, ColorPicker } from '../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';

type AddChildProfileScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'AddChildProfile'>;
};

export function AddChildProfileScreen({ navigation }: AddChildProfileScreenProps) {
  const { parent } = useParent();
  const { addProfile } = useProfiles();
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState('👤');
  const [color, setColor] = useState('#f59e0b');
  const [error, setError] = useState('');

  const handleCreate = async () => {
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError('Please enter your child\'s name');
      return;
    }
    if (trimmedName.length < 2) {
      setError('Name must be at least 2 characters');
      return;
    }

    try {
      await addProfile(trimmedName, avatar, color);
      navigation.replace('ParentDashboard');
    } catch (err) {
      setError('Failed to create profile. Please try again.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backButton}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Add Child Profile</Text>
          <Text style={styles.subtitle}>Create a reading profile for your child</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Child's Name</Text>
          <Input
            value={name}
            onChangeText={(text) => {
              setName(text);
              setError('');
            }}
            placeholder="Enter child's name"
            error={error}
            autoFocus
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Choose an Avatar</Text>
          <AvatarPicker selected={avatar} onSelect={setAvatar} />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Favorite Color</Text>
          <ColorPicker selected={color} onSelect={setColor} />
        </View>

        <Button
          title="Create Profile"
          onPress={handleCreate}
          size="lg"
          style={styles.createButton}
        />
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
    marginBottom: 32,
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
});

export default AddChildProfileScreen;