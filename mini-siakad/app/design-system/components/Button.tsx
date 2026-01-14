import React from 'react'
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native'
import tokens from '../tokens'

type Props = {
  title: string
  onPress?: () => void
  variant?: 'primary' | 'ghost'
  loading?: boolean
  style?: any
}

export default function CustomButton({ title, onPress, variant = 'primary', loading, style }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        variant === 'primary' ? styles.primary : styles.ghost,
        pressed && styles.pressed,
        style,
      ]}
    >
      {loading ? <ActivityIndicator color={tokens.colors.surface} /> : <Text style={styles.text}>{title}</Text>}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: tokens.spacing.sm,
    paddingHorizontal: tokens.spacing.lg,
    borderRadius: tokens.radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: { backgroundColor: tokens.colors.primary },
  ghost: { backgroundColor: 'transparent' },
  pressed: { transform: [{ scale: 0.985 }] },
  text: { color: tokens.colors.surface, fontWeight: '600' },
})
