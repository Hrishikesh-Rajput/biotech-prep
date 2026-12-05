import React, { useState } from 'react';
import { View, TextInput, FlatList, Text } from 'react-native';
import { allTopics, topicText } from '../data/subjects';
import TopicRow from '../components/TopicRow';
import { useTheme } from '../theme';

export default function SearchScreen({ navigation }) {
  const { colors } = useTheme();
  const [q, setQ] = useState('');
  const term = q.trim().toLowerCase();
  const results = term ? allTopics.filter((t) => topicText(t).includes(term)) : [];

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg, padding: 16 }}>
      <TextInput autoFocus value={q} onChangeText={setQ} placeholder="Search all notes…" placeholderTextColor={colors.sub}
        style={{ backgroundColor: colors.card, color: colors.text, padding: 12, borderRadius: 10, marginBottom: 12, borderWidth: 1, borderColor: colors.border }} />
      <FlatList
        data={results}
        keyExtractor={(t) => t.id}
        ListEmptyComponent={term ? <Text style={{ color: colors.sub }}>No results.</Text> : null}
        renderItem={({ item }) => (
          <TopicRow topic={item} subtitle={`${item.subjectTitle} › ${item.chapterTitle}`}
            onPress={() => navigation.navigate('Topic', { topicId: item.id })} />
        )}
      />
    </View>
  );
}