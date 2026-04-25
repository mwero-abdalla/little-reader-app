import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

interface AvatarPickerProps {
  selected: string;
  onSelect: (avatar: string) => void;
}

const AVATARS = [
  '👤', '👶', '🧒', '👧', '👦', '🧑', '👱', '🐱', '🐶', '🦁',
  '🐻', '🐼', '🐨', '🐸', '🐵', '🦊', '🐰', '🐹', '🦄', '🐲',
  '🌟', '⭐', '🌈', '☀️', '🌙', '🎈', '🎉', '🎁', '🍎', '🥕',
];

export function AvatarPicker({ selected, onSelect }: AvatarPickerProps) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <View style={styles.container}>
        {AVATARS.map((avatar) => (
          <TouchableOpacity
            key={avatar}
            style={[
              styles.avatar,
              selected === avatar && styles.selected,
            ]}
            onPress={() => onSelect(avatar)}
          >
            <Text style={styles.avatarText}>{avatar}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#f3f4f6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selected: {
    backgroundColor: '#fef3c7',
    borderWidth: 2,
    borderColor: '#f59e0b',
  },
  avatarText: {
    fontSize: 24,
  },
});

export default AvatarPicker;