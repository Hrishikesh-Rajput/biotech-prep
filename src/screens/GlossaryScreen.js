import React, { useState } from 'react';
import { View, TextInput, FlatList, Text } from 'react-native';
import { glossary } from '../data/glossary';
import { useTheme } from '../theme';

const sorted = [...glossary].sort((a, b) => a.term.localeCompare(b.term));

export default function GlossaryScreen() {
  const { colors, settings } = useTheme();
  const fs = settings.fontScale;
  const [q, setQ] = useState('');
  const term = q.trim().toLowerCase();
  const data = term ? sorted.filter((g) => (g.term + ' ' + g.def).toLowerCase().includes(term)) : sorted;

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg, padding: 16 }}>
      <TextInput value={q} onChangeText={setQ} placeholder="Search terms…" placeholderTextColor={colors.sub}
        style={{ backgroundColor: colors.card, color: colors.text, padding: 12, borderRadius: 10, marginBottom: 12, borderWidth: 1, borderColor: colors.border }} />
      <FlatList
        data={data}
        keyExtractor={(g) => g.term}
        ListEmptyComponent={<Text style={{ color: colors.sub }}>No terms found.</Text>}
        renderItem={({ item }) => (
          <View style={{ backgroundColor: colors.card, padding: 12, borderRadius: 10, marginBottom: 10, borderWidth: 1, borderColor: colors.border }}>
            <Text style={{ color: colors.primary, fontWeight: '800', fontSize: 15.5 * fs }}>{item.term}</Text>
            <Text style={{ color: colors.text, fontSize: 14.5 * fs, lineHeight: 21 * fs, marginTop: 3 }}>{item.def}</Text>
          </View>
        )}
      />
    </View>
  );
}