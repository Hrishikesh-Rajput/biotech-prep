import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTheme } from '../theme';

const Chip = ({ label, on, onPress, colors }) => (
  <TouchableOpacity onPress={onPress}
    style={{ paddingVertical: 10, paddingHorizontal: 16, borderRadius: 20, backgroundColor: on ? colors.primary : colors.card, borderWidth: 1, borderColor: colors.border }}>
    <Text style={{ color: on ? colors.onPrimary : colors.text, fontWeight: '600' }}>{label}</Text>
  </TouchableOpacity>
);

export default function SettingsScreen() {
  const { colors, settings, update } = useTheme();
  const clamp = (v) => Math.max(0.85, Math.min(1.4, Math.round(v * 100) / 100));

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg, padding: 16 }}>
      <Text style={{ color: colors.text, fontWeight: '700', marginBottom: 10 }}>Theme</Text>
      <View style={{ flexDirection: 'row', gap: 10, marginBottom: 28 }}>
        {['system', 'light', 'dark'].map((m) => (
          <Chip colors={colors} key={m} label={m[0].toUpperCase() + m.slice(1)} on={settings.mode === m} onPress={() => update({ mode: m })} />
        ))}
      </View>
      <Text style={{ color: colors.text, fontWeight: '700', marginBottom: 10 }}>Text size</Text>
      <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
        <Chip colors={colors} label="A−" onPress={() => update({ fontScale: clamp(settings.fontScale - 0.1) })} />
        <Text style={{ color: colors.text }}>{Math.round(settings.fontScale * 100)}%</Text>
        <Chip colors={colors} label="A+" onPress={() => update({ fontScale: clamp(settings.fontScale + 0.1) })} />
      </View>
    </View>
  );
}