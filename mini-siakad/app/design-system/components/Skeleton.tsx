import React from 'react'
import { StyleSheet, View } from 'react-native'
import tokens from '../tokens'

export default function Skeleton({ style }: { style?: any }) {
  return <View style={[styles.skeleton, style]} />
}

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: tokens.colors.neutral400,
    borderRadius: tokens.radii.md,
    opacity: 0.12,
  },
})
