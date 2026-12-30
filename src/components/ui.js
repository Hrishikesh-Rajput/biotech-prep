import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTheme } from '../theme';

// Shared shapes, so every screen uses the same corners and spacing.
export const RADIUS = 14;
export const card = (colors) => ({ backgroundColor: colors.card, borderRadius: RADIUS, padding: 14, borderWidth: 1, borderColor: colors.border });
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
            <Text style={{ color: on ? colors.onPrimary : colors.sub, fontWeight: '800', fontSize: 14 * settings.fontScale }}>{t.label}</Text>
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
        backgroundColor: solid ? colors.primary : colors.accent, opacity: disabled ? 0.4 : 1 }, style]}>
      <Text style={{ color: solid ? colors.onPrimary : colors.primary, fontWeight: '800', fontSize: 14 * settings.fontScale }}>{label}</Text>
    </TouchableOpacity>
  );
}

export function ProgressBar({ value, color }) {
  const { colors } = useTheme();
  return (
    <View style={{ height: 6, borderRadius: 3, backgroundColor: colors.border, overflow: 'hidden' }}>
      <View style={{ height: 6, width: `${Math.round(value * 100)}%`, backgroundColor: color || colors.primary }} />
    </View>
  );
}
