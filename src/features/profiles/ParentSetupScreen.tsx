import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useParent } from '../../context';
import { Button, Input } from '../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';

type ParentSetupScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'ParentSetup'>;
};

export function ParentSetupScreen({ navigation }: ParentSetupScreenProps) {
  const { createParent } = useParent();
  const [name, setName] = useState('');
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [error, setError] = useState('');

  const handleCreate = async () => {
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError('Please enter your name');
      return;
    }
    if (trimmedName.length < 2) {
      setError('Name must be at least 2 characters');
      return;
    }
    if (pin.length < 4) {
      setError('PIN must be at least 4 digits');
      return;
    }
    if (pin !== confirmPin) {
      setError('PINs do not match');
      return;
    }

    try {
      await createParent(trimmedName, pin);
      navigation.replace('AddChildProfile');
    } catch (err) {
      setError('Failed to create account. Please try again.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Parent Account</Text>
          <Text style={styles.subtitle}>Create your account to manage children's profiles</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Name</Text>
          <Input
            value={name}
            onChangeText={(text) => {
              setName(text);
              setError('');
            }}
            placeholder="Enter your name"
            error={error && error.includes('name') ? error : ''}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Create PIN</Text>
          <Input
            value={pin}
            onChangeText={(text) => {
              setPin(text.replace(/[^0-9]/g, ''));
              setError('');
            }}
            placeholder="4+ digit PIN"
            keyboardType="numeric"
            error={error && error.includes('PIN') ? error : ''}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Confirm PIN</Text>
          <Input
            value={confirmPin}
            onChangeText={(text) => {
              setConfirmPin(text.replace(/[^0-9]/g, ''));
              setError('');
            }}
            placeholder="Re-enter PIN"
            keyboardType="numeric"
          />
        </View>

        {error && <Text style={styles.error}>{error}</Text>}

        <Button
          title="Create Account"
          onPress={handleCreate}
          size="lg"
          style={styles.createButton}
        />

        <TouchableOpacity
          style={styles.loginButton}
          onPress={() => navigation.replace('ParentLogin')}
        >
          <Text style={styles.loginText}>Already have an account? Sign In</Text>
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
    textAlign: 'center',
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
  error: {
    color: '#ef4444',
    fontSize: 14,
    marginBottom: 16,
    textAlign: 'center',
  },
  createButton: {
    marginTop: 16,
  },
  loginButton: {
    alignItems: 'center',
    marginTop: 24,
    padding: 12,
  },
  loginText: {
    color: '#f59e0b',
    fontSize: 16,
  },
});

export default ParentSetupScreen;