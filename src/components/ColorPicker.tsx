import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';

interface ColorPickerProps {
  selected: string;
  onSelect: (color: string) => void;
}

const COLORS = [
  '#f59e0b', '#ef4444', '#ec4899', '#8b5cf6', '#3b82f6',
  '#14b8a6', '#22c55e', '#eab308', '#f97316', '#6b7280',
];

export function ColorPicker({ selected, onSelect }: ColorPickerProps) {
  return (
    <View style={styles.container}>
      {COLORS.map((color) => (
        <TouchableOpacity
          key={color}
          style={[
            styles.color,
            { backgroundColor: color },
            selected === color && styles.selected,
          ]}
          onPress={() => onSelect(color)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  color: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  selected: {
    borderWidth: 3,
    borderColor: '#1f2937',
  },
});

export default ColorPicker;