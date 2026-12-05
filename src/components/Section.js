import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '../theme';

export function Section({ emoji, title, children }) {
  const { colors, settings } = useTheme();
  return (
    <View style={{ marginTop: 24 }}>
      <Text style={{ fontSize: 19 * settings.fontScale, fontWeight: '800', color: colors.text, marginBottom: 10 }}>
        {emoji} {title}
      </Text>
      {children}
    </View>
  );
}

export function P({ children, style }) {
  const { colors, settings } = useTheme();
  return (
    <Text style={[{ fontSize: 15.5 * settings.fontScale, lineHeight: 24 * settings.fontScale, color: colors.text }, style]}>
      {children}
    </Text>
  );
}