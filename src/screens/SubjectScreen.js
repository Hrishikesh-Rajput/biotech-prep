import React, { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity } from 'react-native';
import { subjects } from '../data/subjects';
import TopicRow from '../components/TopicRow';
import { card, plural, ProgressBar } from '../components/ui';
import { useOpened } from '../storage';
import { useTheme } from '../theme';

export default function SubjectScreen({ route, navigation }) {
  const { colors, settings } = useTheme();
  const fs = settings.fontScale;
  const subject = subjects.find((s) => s.id === route.params.subjectId);
  const opened = useOpened();
  // Units start closed. The screen stays mounted, so they stay open when you come back.
  const [open, setOpen] = useState({});

  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
      {subject.chapters.length === 0 && (
        <Text style={{ color: colors.sub, fontSize: 15 * fs }}>Content for this subject is coming soon.</Text>
      )}
      {subject.chapters.map((c, i) => {
        const isOpen = !!open[c.id];
        const lessons = c.topics.filter((t) => !t.exam);
        const done = lessons.filter((t) => opened.includes(t.id)).length;
        return (
          <React.Fragment key={c.id}>
            <TouchableOpacity onPress={() => setOpen((cur) => ({ ...cur, [c.id]: !cur[c.id] }))}
              accessibilityRole="button" accessibilityState={{ expanded: isOpen }}
              style={[card(colors), { marginBottom: 10 }, isOpen && { borderColor: subject.color }]}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: colors.primary, fontWeight: '800', fontSize: 11.5 * fs, letterSpacing: 1.5, fontFamily: colors.mono }}>UNIT {String(i + 1).padStart(2, '0')}</Text>
                  <Text style={{ color: colors.text, fontWeight: '800', fontSize: 16 * fs, marginTop: 2 }}>{c.title}</Text>
                  <Text style={{ color: colors.sub, fontSize: 12 * fs, marginTop: 3, fontFamily: colors.mono }}>
                    {lessons.length ? `${plural(lessons.length, 'topic')} · ${done} opened` : 'Coming soon'}
                  </Text>
                </View>
                <Text style={{ color: colors.primary, fontWeight: '800', fontSize: 16 * fs, marginLeft: 10 }}>{isOpen ? '▲' : '▼'}</Text>
              </View>
              {lessons.length > 0 && <View style={{ marginTop: 10 }}><ProgressBar value={done / lessons.length} color={subject.color} /></View>}
            </TouchableOpacity>
            {isOpen && c.topics.map((t, n) => (
              <TopicRow key={t.id} topic={t} number={n + 1} opened={opened.includes(t.id)}
                onPress={() => navigation.navigate('Topic', { topicId: t.id })} />
            ))}
          </React.Fragment>
        );
      })}
    </ScrollView>
  );
}
