import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useTheme } from '../theme';

export default function FilterRow({ title, list, value, onChange }) {
  const { colors, settings } = useTheme();
  const fs = settings.fontScale;
  return (
    <View style={{ marginBottom: 10 }}>
      <Text style={{ color: colors.sub, fontSize: 12 * fs, fontWeight: '700', marginBottom: 5 }}>{title}</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {list.map((o) => {
          const on = value === o.id;
          return (
            <TouchableOpacity key={o.id} onPress={() => onChange(o.id)}
              style={{ paddingVertical: 7, paddingHorizontal: 12, borderRadius: 18, marginRight: 8,
                backgroundColor: on ? colors.primary : colors.card, borderWidth: 1, borderColor: colors.border }}>
              <Text style={{ color: on ? '#fff' : colors.text, fontWeight: '600', fontSize: 13 * fs }}>{o.label}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}