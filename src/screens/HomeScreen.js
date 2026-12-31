import React, { useState, useCallback } from 'react';
import { ScrollView, View, Text, TouchableOpacity } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { subjects, findTopic } from '../data/subjects';
import { loadJSON, useOpened } from '../storage';
import { useTheme } from '../theme';
import { card, plural, ProgressBar, RADIUS, Tag } from '../components/ui';

const lessonsOf = (s) => s.chapters.flatMap((c) => c.topics).filter((t) => !t.exam);
const ready = subjects.filter((s) => lessonsOf(s).length);
const soon = subjects.filter((s) => !lessonsOf(s).length);

export default function HomeScreen({ navigation }) {
  const { colors, settings } = useTheme();
  const [last, setLast] = useState(null);
  useFocusEffect(useCallback(() => { loadJSON('lastRead', null).then(setLast); }, []));
  const opened = useOpened();
  const lastTopic = last ? findTopic(last) : null;
  const fs = settings.fontScale;
  const open = (s) => navigation.navigate('Subject', { subjectId: s.id, title: s.title });
  const heading = { color: colors.sub, fontWeight: '800', fontSize: 12 * fs, letterSpacing: 1.5, marginBottom: 10, marginTop: 8, fontFamily: colors.mono };
  const totalLessons = ready.reduce((n, s) => n + lessonsOf(s).length, 0);
  const readout = (value, label) => (
    <View style={{ flex: 1, alignItems: 'center' }}>
      <Text style={{ color: colors.primary, fontFamily: colors.mono, fontWeight: '800', fontSize: 22 * fs }}>{value}</Text>
      <Tag style={{ marginTop: 2 }}>{label}</Tag>
    </View>
  );

  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
      <View style={[card(colors), { marginBottom: 14, borderColor: colors.primary }]}>
        <Tag color={colors.primary}>◉ RESEARCH CONSOLE · ONLINE</Tag>
        <View style={{ flexDirection: 'row', marginTop: 12 }}>
          {readout(ready.length, 'SUBJECTS')}
          {readout(totalLessons, 'LESSONS')}
          {readout(opened.length, 'OPENED')}
        </View>
      </View>
      {lastTopic && (
        <TouchableOpacity onPress={() => navigation.navigate('Topic', { topicId: lastTopic.id })}
          style={{ backgroundColor: colors.primary, padding: 16, borderRadius: RADIUS, marginBottom: 12 }}>
          <Text style={{ color: colors.onPrimary, fontSize: 12 * fs, fontWeight: '800', letterSpacing: 1.5, fontFamily: colors.mono }}>RESUME SESSION ▶</Text>
          <Text style={{ color: colors.onPrimary, fontWeight: '800', fontSize: 18 * fs, marginTop: 4 }}>{lastTopic.title}</Text>
          <Text style={{ color: colors.onPrimary, fontSize: 13 * fs, marginTop: 2 }}>{lastTopic.subjectTitle}</Text>
        </TouchableOpacity>
      )}

      <Text style={heading}>{'// SUBJECTS'}</Text>
      {ready.map((s, idx) => {
        const lessons = lessonsOf(s);
        const done = lessons.filter((t) => opened.includes(t.id)).length;
        const units = s.chapters.filter((c) => c.topics.length).length;
        return (
          <TouchableOpacity key={s.id} onPress={() => open(s)} style={[card(colors), { marginBottom: 12 }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={{ width: 52, height: 52, borderRadius: RADIUS, marginRight: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: s.color + '26', borderWidth: 1, borderColor: s.color + '88' }}>
                <Text allowFontScaling={false} style={{ fontSize: 28 }}>{s.icon}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Tag color={s.color}>SUBJ-{String(idx + 1).padStart(2, '0')}</Tag>
                <Text style={{ color: colors.text, fontWeight: '800', fontSize: 17 * fs, marginTop: 2 }}>{s.title}</Text>
                <Text style={{ color: colors.sub, marginTop: 2, fontSize: 12.5 * fs, fontFamily: colors.mono }}>{plural(units, 'unit')} · {plural(lessons.length, 'topic')}</Text>
              </View>
            </View>
            <View style={{ marginTop: 12 }}>
              <ProgressBar value={done / lessons.length} color={s.color} />
              <Text style={{ color: colors.sub, fontSize: 11.5 * fs, marginTop: 5, fontFamily: colors.mono }}>{done}/{lessons.length} OPENED · {Math.round((100 * done) / lessons.length)}%</Text>
            </View>
          </TouchableOpacity>
        );
      })}

      <Text style={heading}>{'// QUEUED'}</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
        {soon.map((s) => (
          <TouchableOpacity key={s.id} onPress={() => open(s)} style={[card(colors), { width: '48.5%', marginBottom: 10, padding: 12 }]}>
            <Text allowFontScaling={false} style={{ fontSize: 22 }}>{s.icon}</Text>
            <Text style={{ color: colors.sub, fontWeight: '700', fontSize: 13.5 * fs, marginTop: 6 }}>{s.title}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}
