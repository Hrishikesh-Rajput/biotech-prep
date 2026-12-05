import React, { useState, useCallback } from 'react';
import { ScrollView, Text, TouchableOpacity } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { subjects, findTopic } from '../data/subjects';
import { loadJSON } from '../storage';
import { useTheme } from '../theme';

export default function HomeScreen({ navigation }) {
  const { colors, settings } = useTheme();
  const [last, setLast] = useState(null);
  useFocusEffect(useCallback(() => { loadJSON('lastRead', null).then(setLast); }, []));
  const lastTopic = last ? findTopic(last) : null;
  const fs = settings.fontScale;

  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={{ padding: 16 }}>
      {lastTopic && (
        <TouchableOpacity onPress={() => navigation.navigate('Topic', { topicId: lastTopic.id })}
          style={{ backgroundColor: colors.accent, padding: 14, borderRadius: 12, marginBottom: 16 }}>
          <Text style={{ color: colors.sub, fontSize: 12 * fs }}>CONTINUE READING</Text>
          <Text style={{ color: colors.text, fontWeight: '700', fontSize: 16 * fs, marginTop: 2 }}>{lastTopic.title}</Text>
        </TouchableOpacity>
      )}
      {subjects.map((s) => {
        const count = s.chapters.reduce((n, c) => n + c.topics.length, 0);
        return (
          <TouchableOpacity key={s.id} onPress={() => navigation.navigate('Subject', { subjectId: s.id, title: s.title })}
            style={{ backgroundColor: colors.card, padding: 16, borderRadius: 14, marginBottom: 12,
              borderLeftWidth: 6, borderLeftColor: s.color, borderWidth: 1, borderColor: colors.border }}>
            <Text style={{ fontSize: 28 }}>{s.icon}</Text>
            <Text style={{ color: colors.text, fontWeight: '800', fontSize: 18 * fs, marginTop: 6 }}>{s.title}</Text>
            <Text style={{ color: colors.sub, marginTop: 2, fontSize: 13 * fs }}>
              {count === 0 ? 'Coming soon' : `${s.chapters.filter((c) => c.topics.length).length} units · ${count} topics`}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}