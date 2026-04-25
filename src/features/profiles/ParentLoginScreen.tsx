import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useParent } from '../../context';
import { Button, Input } from '../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';

type ParentLoginScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'ParentLogin'>;
};

export function ParentLoginScreen({ navigation }: ParentLoginScreenProps) {
  const { parent, loginParent } = useParent();
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (!pin) {
      setError('Please enter your PIN');
      return;
    }

    const success = await loginParent(pin);
    if (success) {
      navigation.replace('ParentDashboard');
    } else {
      setError('Incorrect PIN. Please try again.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Welcome Back!</Text>
          <Text style={styles.subtitle}>Enter your PIN to continue</Text>
        </View>

        <View style={styles.greeting}>
          <Text style={styles.greetingText}>Hello, {parent?.name}!</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Enter PIN</Text>
          <Input
            value={pin}
            onChangeText={(text) => {
              setPin(text.replace(/[^0-9]/g, ''));
              setError('');
            }}
            placeholder="Enter your PIN"
            keyboardType="numeric"
            error={error}
          />
        </View>

        <Button
          title="Sign In"
          onPress={handleLogin}
          size="lg"
          style={styles.loginButton}
        />

        <TouchableOpacity
          style={styles.switchButton}
          onPress={() => navigation.replace('ChildProfileSelection')}
        >
          <Text style={styles.switchText}>Switch to Child Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.forgotButton}
          onPress={() => navigation.replace('ParentSetup')}
        >
          <Text style={styles.forgotText}>Forgot PIN? Create new account</Text>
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
  greeting: {
    alignItems: 'center',
    marginBottom: 24,
  },
  greetingText: {
    fontSize: 18,
    color: '#374151',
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
  loginButton: {
    marginTop: 16,
  },
  switchButton: {
    alignItems: 'center',
    marginTop: 32,
    padding: 12,
  },
  switchText: {
    color: '#14b8a6',
    fontSize: 16,
    fontWeight: '600',
  },
  forgotButton: {
    alignItems: 'center',
    marginTop: 16,
    padding: 12,
  },
  forgotText: {
    color: '#9ca3af',
    fontSize: 14,
  },
});

export default ParentLoginScreen;