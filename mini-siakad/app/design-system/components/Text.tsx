import React from 'react'
import { Text as RNText, StyleSheet, TextProps } from 'react-native'
import tokens from '../tokens'

type Variant = 'h1' | 'h2' | 'h3' | 'body' | 'caption'

export function CustomText({ children, variant = 'body', style, ...rest }: TextProps & { variant?: Variant }) {
  return (
    <RNText style={[styles[variant], style]} {...rest}>
      {children}
    </RNText>
  )
}

const styles = StyleSheet.create({
  h1: { fontSize: 28, fontWeight: '700', color: tokens.colors.neutral900 },
  h2: { fontSize: 22, fontWeight: '600', color: tokens.colors.neutral900 },
  h3: { fontSize: 18, fontWeight: '600', color: tokens.colors.neutral900 },
  body: { fontSize: 16, fontWeight: '400', color: tokens.colors.neutral700 },
  caption: { fontSize: 13, fontWeight: '400', color: tokens.colors.neutral400 },
})

export default CustomText
