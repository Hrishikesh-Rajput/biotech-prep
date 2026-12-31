import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTheme } from '../theme';

// Shared shapes, so every screen uses the same corners and spacing.
export const RADIUS = 10;
export const card = (colors) => ({
  backgroundColor: colors.card, borderRadius: RADIUS, padding: 14, borderWidth: 1, borderColor: colors.border,
  shadowColor: colors.glow, shadowOpacity: 0.1, shadowRadius: 8, shadowOffset: { width: 0, height: 0 },
});
export const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

export function Tabs({ list, value, onChange }) {
  const { colors, settings } = useTheme();
  return (
    <View accessibilityRole="tablist" style={{ flexDirection: 'row', backgroundColor: colors.card, borderRadius: RADIUS, padding: 4, borderWidth: 1, borderColor: colors.border }}>
      {list.map((t) => {
        const on = t.id === value;
        return (
          <TouchableOpacity key={t.id} onPress={() => onChange(t.id)} accessibilityRole="tab" accessibilityState={{ selected: on }}
            style={{ flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: RADIUS - 4, backgroundColor: on ? colors.primary : 'transparent' }}>
            <Text style={{ color: on ? colors.onPrimary : colors.sub, fontWeight: '800', fontSize: 12.5 * settings.fontScale, fontFamily: colors.mono, letterSpacing: 1 }}>{t.label.toUpperCase()}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

export function Button({ label, onPress, disabled, solid, style }) {
  const { colors, settings } = useTheme();
  return (
    <TouchableOpacity onPress={onPress} disabled={disabled} accessibilityRole="button"
      style={[{ paddingVertical: 12, paddingHorizontal: 16, borderRadius: RADIUS, alignItems: 'center',
        backgroundColor: solid ? colors.primary : colors.accent, borderWidth: 1, borderColor: colors.primary, opacity: disabled ? 0.4 : 1 }, style]}>
      <Text style={{ color: solid ? colors.onPrimary : colors.primary, fontWeight: '800', fontSize: 13 * settings.fontScale, fontFamily: colors.mono, letterSpacing: 0.8 }}>{label.toUpperCase()}</Text>
    </TouchableOpacity>
  );
}

export function ProgressBar({ value, color }) {
  const { colors } = useTheme();
  return (
    <View style={{ height: 5, borderRadius: 2, backgroundColor: colors.border, overflow: 'hidden' }}>
      <View style={{ height: 5, width: `${Math.round(value * 100)}%`, backgroundColor: color || colors.primary }} />
    </View>
  );
}


// Small monospace caption, used for codes, counts and section tags.
export function Tag({ children, color, style }) {
  const { colors, settings } = useTheme();
  return (
    <Text style={[{ color: color || colors.sub, fontFamily: colors.mono, fontSize: 11.5 * settings.fontScale, fontWeight: '700', letterSpacing: 1.2 }, style]}>
      {children}
    </Text>
  );
}
