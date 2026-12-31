import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '../theme';
import { GlossaryText } from './GlossaryText';

export function Section({ title, children }) {
  const { colors, settings } = useTheme();
  return (
    <View style={{ marginTop: 24 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }}>
        <View style={{ width: 8, height: 8, backgroundColor: colors.primary, marginRight: 9 }} />
        <Text style={{ fontSize: 15 * settings.fontScale, fontWeight: '800', color: colors.text, fontFamily: colors.mono, letterSpacing: 1.2 }}>
          {String(title).toUpperCase()}
        </Text>
        <View style={{ flex: 1, height: 1, backgroundColor: colors.border, marginLeft: 10 }} />
      </View>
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