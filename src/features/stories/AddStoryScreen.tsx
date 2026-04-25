import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as DocumentPicker from 'expo-document-picker';
import { useStories } from '../../context';
import { Button, Input } from '../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';

type AddStoryScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'AddStory'>;
};

export function AddStoryScreen({ navigation }: AddStoryScreenProps) {
  const { addStory } = useStories();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [sourceType, setSourceType] = useState<'text' | 'pdf' | 'docx'>('text');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleImportFile = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'],
      });

      if (result.canceled) return;

      const file = result.assets[0];
      const uri = file.uri;
      const name = file.name || 'Untitled';
      
      let textContent = '';
      let type: 'text' | 'pdf' | 'docx' = 'text';

      if (name.endsWith('.pdf')) {
        textContent = `[PDF: ${name}] - PDF import not fully supported in this demo. Please add content manually or use text files.`;
        type = 'pdf';
      } else if (name.endsWith('.docx')) {
        textContent = `[DOCX: ${name}] - Word document. Please add content manually or convert to text file.`;
        type = 'docx';
      } else {
        textContent = `[Imported from ${name}]`;
        type = 'text';
      }

      if (!title.trim()) {
        setTitle(name.replace(/\.(txt|pdf|docx)$/, ''));
      }
      setContent(textContent);
      setSourceType(type);

      Alert.alert('File Selected', `Selected: ${name}`);
    } catch (err) {
      console.error('Document picker error:', err);
      Alert.alert('Error', 'Failed to import file');
    }
  };

  const handleSave = async () => {
    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();

    if (!trimmedTitle) {
      setError('Please enter a title');
      return;
    }
    if (!trimmedContent) {
      setError('Please add some content');
      return;
    }

    setIsLoading(true);
    try {
      await addStory(trimmedTitle, trimmedContent, sourceType);
      navigation.goBack();
    } catch (err) {
      setError('Failed to save story');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Add a New Story</Text>

        <View style={styles.importSection}>
          <Text style={styles.sectionTitle}>Import from file</Text>
          <View style={styles.importButtons}>
            <TouchableOpacity style={styles.importButton} onPress={handleImportFile}>
              <Text style={styles.importIcon}>📄</Text>
              <Text style={styles.importText}>Choose File</Text>
              <Text style={styles.importHint}>PDF, DOCX, TXT</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>OR</Text>
          <View style={styles.dividerLine} />
        </View>

        <Input
          label="Story Title"
          value={title}
          onChangeText={(text) => {
            setTitle(text);
            setError('');
          }}
          placeholder="Enter story title"
        />

        <Input
          label="Story Content"
          value={content}
          onChangeText={(text) => {
            setContent(text);
            setError('');
          }}
          placeholder="Write or paste your story here..."
          multiline
          numberOfLines={10}
        />

        {error && <Text style={styles.error}>{error}</Text>}

        <Button
          title="Save Story"
          onPress={handleSave}
          size="lg"
          disabled={isLoading}
          style={styles.saveButton}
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
  backButton: {
    marginBottom: 16,
  },
  backText: {
    fontSize: 16,
    color: '#f59e0b',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 24,
  },
  importSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 12,
  },
  importButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  importButton: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: '2xl',
    padding: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#e5e7eb',
    borderStyle: 'dashed',
  },
  importIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  importText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
  },
  importHint: {
    fontSize: 12,
    color: '#9ca3af',
    marginTop: 4,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#e5e7eb',
  },
  dividerText: {
    paddingHorizontal: 16,
    color: '#9ca3af',
    fontSize: 14,
  },
  error: {
    color: '#ef4444',
    fontSize: 14,
    marginBottom: 12,
  },
  saveButton: {
    marginTop: 16,
  },
});

export default AddStoryScreen;