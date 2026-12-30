import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '../theme';
import { GlossaryText } from './GlossaryText';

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
  const base = [{ fontSize: 15.5 * settings.fontScale, lineHeight: 24 * settings.fontScale, color: colors.text }, style];

  let text = null;
  if (typeof children === 'string') text = children;
  else if (Array.isArray(children) && children.every((c) => typeof c === 'string')) text = children.join('');

  if (text === null) return <Text style={base}>{children}</Text>;
  return <GlossaryText text={text} style={base} />;
}