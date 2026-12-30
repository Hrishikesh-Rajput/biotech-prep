import React, { useState } from 'react';
import { ScrollView, Text, TouchableOpacity } from 'react-native';
import { subjects } from '../data/subjects';
import TopicRow from '../components/TopicRow';
import { useTheme } from '../theme';

export default function SubjectScreen({ route, navigation }) {
  const { colors, settings } = useTheme();
  const fs = settings.fontScale;
  const subject = subjects.find((s) => s.id === route.params.subjectId);
  // Units start closed. The screen stays mounted, so they stay open when you come back.
  const [open, setOpen] = useState({});

  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={{ padding: 16 }}>
      {subject.chapters.length === 0 && (
        <Text style={{ color: colors.sub }}>Content for this subject is coming soon.</Text>
      )}
      {subject.chapters.map((c, i) => {
        const isOpen = !!open[c.id];
        const count = c.topics.length;
        return (
          <React.Fragment key={c.id}>
            <TouchableOpacity onPress={() => setOpen((cur) => ({ ...cur, [c.id]: !cur[c.id] }))}
              accessibilityRole="button" accessibilityState={{ expanded: isOpen }}
              style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: colors.accent, padding: 14, borderRadius: 12, marginBottom: 10 }}>
              <Text style={{ flex: 1, color: colors.text, fontWeight: '800', fontSize: 15.5 * fs }}>
                Unit {i + 1}: {c.title}
              </Text>
              <Text style={{ color: colors.sub, fontSize: 12.5 * fs, marginHorizontal: 8 }}>
                {count === 0 ? 'Soon' : count}
              </Text>
              <Text style={{ color: colors.primary, fontWeight: '800', fontSize: 16 * fs }}>{isOpen ? '▲' : '▼'}</Text>
            </TouchableOpacity>
            {isOpen && count === 0 && <Text style={{ color: colors.sub, marginBottom: 10 }}>Coming soon</Text>}
            {isOpen && c.topics.map((t) => (
              <TopicRow key={t.id} topic={t} onPress={() => navigation.navigate('Topic', { topicId: t.id })} />
            ))}
          </React.Fragment>
        );
      })}
    </ScrollView>
  );
}
