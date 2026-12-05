import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { useTheme } from '../theme';

export default function TopicRow({ topic, onPress, subtitle }) {
  const { colors, settings } = useTheme();
  return (
    <TouchableOpacity onPress={onPress}
      style={{ backgroundColor: colors.card, padding: 14, borderRadius: 12, marginBottom: 10, borderWidth: 1, borderColor: colors.border }}>
      <Text style={{ color: colors.text, fontWeight: '700', fontSize: 16 * settings.fontScale }}>{topic.title}</Text>
      <Text style={{ color: colors.sub, marginTop: 3, fontSize: 13 * settings.fontScale }}>{subtitle || topic.summary}</Text>
    </TouchableOpacity>
  );
}