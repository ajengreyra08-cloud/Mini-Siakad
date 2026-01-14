import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import tokens from '../tokens';

export default function Card({ children, style }: { children: React.ReactNode; style?: ViewStyle | any }) {
  return <View style={[styles.card, style]}>{children}</View>
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: tokens.colors.surface,
    borderRadius: tokens.radii.md,
    padding: tokens.spacing.lg,
    // subtle shadow (works for Android) + iOS shadow props
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
  },
})
