import React from 'react';
import { View, Text, StyleSheet, ViewStyle, StyleProp } from 'react-native';

interface CardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  color?: string;
}

export function Card({ children, style, color }: CardProps) {
  const cardStyle = [
    styles.card,
    color ? { borderLeftColor: color, borderLeftWidth: 4 } : null,
    style,
  ];

  return <View style={cardStyle}>{children}</View>;
}

interface CardTitleProps {
  title: string;
  style?: ViewStyle;
}

export function CardTitle({ title, style }: CardTitleProps) {
  return <Text style={[styles.title, style]}>{title}</Text>;
}

interface CardContentProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

export function CardContent({ children, style }: CardContentProps) {
  return <View style={[styles.content, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: '2xl',
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 8,
  },
  content: {
    flex: 1,
  },
});

export default Card;