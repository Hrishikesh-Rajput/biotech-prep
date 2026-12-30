import React, { useState, useCallback } from 'react';
import { ScrollView, View, Text, TextInput } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { subjects, allTopics, findTopic } from '../data/subjects';
import TopicRow from '../components/TopicRow';
import { Button, ProgressBar, card, plural } from '../components/ui';
import { loadJSON, saveJSON, resetProgress } from '../storage';
import { useTheme } from '../theme';

const lessons = allTopics.filter((t) => !t.exam);
const exams = allTopics.filter((t) => t.exam);

// Everything shown here is kept on this phone only.
export default function ProfileScreen({ navigation }) {
  const { colors, settings } = useTheme();
  const fs = settings.fontScale;
  const [name, setName] = useState('');
  const [opened, setOpened] = useState([]);
  const [scores, setScores] = useState({});
  const [saved, setSaved] = useState(0);
  const [sure, setSure] = useState(false);

  useFocusEffect(useCallback(() => {
    loadJSON('profileName', '').then(setName);
    loadJSON('opened', []).then(setOpened);
    loadJSON('quizScores', {}).then(setScores);
    loadJSON('bookmarks', []).then((ids) => setSaved(ids.filter(findTopic).length));
    setSure(false);
  }, []));

  const rename = (text) => { setName(text); saveJSON('profileName', text); };
  const reset = async () => {
    if (!sure) { setSure(true); return; }
    await resetProgress();
    setOpened([]); setScores({}); setSure(false);
  };

  const done = lessons.filter((t) => opened.includes(t.id)).length;
  const taken = exams.filter((t) => scores[t.id]);
  const average = taken.length
    ? Math.round((100 * taken.reduce((n, t) => n + scores[t.id].best / scores[t.id].total, 0)) / taken.length)
    : null;

  const heading = { color: colors.sub, fontWeight: '800', fontSize: 12.5 * fs, letterSpacing: 1, marginBottom: 10, marginTop: 22 };
  const stat = (value, label) => (
    <View style={[card(colors), { flex: 1, alignItems: 'center', paddingHorizontal: 4 }]}>
      <Text style={{ color: colors.primary, fontWeight: '800', fontSize: 22 * fs }}>{value}</Text>
      <Text style={{ color: colors.sub, fontSize: 12 * fs, textAlign: 'center', marginTop: 2 }}>{label}</Text>
    </View>
  );

  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={{ padding: 16, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
      <TextInput value={name} onChangeText={rename} placeholder="Type your name" placeholderTextColor={colors.sub} maxLength={30}
        style={[card(colors), { color: colors.text, fontSize: 18 * fs, fontWeight: '800', marginBottom: 12 }]} />

      <View style={card(colors)}>
        <Text style={{ color: colors.text, fontWeight: '800', fontSize: 16 * fs, marginBottom: 10 }}>
          Overall: {done} of {lessons.length} topics opened
        </Text>
        <ProgressBar value={lessons.length ? done / lessons.length : 0} />
      </View>
      <View style={{ flexDirection: 'row', gap: 10, marginTop: 10 }}>
        {stat(`${taken.length}/${exams.length}`, 'Unit quizzes finished')}
        {stat(average === null ? '—' : `${average}%`, 'Average best score')}
        {stat(saved, 'Bookmarks')}
      </View>

      <Text style={heading}>BY SUBJECT AND UNIT</Text>
      {subjects.filter((s) => s.chapters.some((c) => c.topics.length)).map((s) => (
        <View key={s.id} style={[card(colors), { marginBottom: 10 }]}>
          <Text style={{ color: colors.text, fontWeight: '800', fontSize: 16 * fs }}>{s.icon} {s.title}</Text>
          {s.chapters.map((c, i) => {
            const list = c.topics.filter((t) => !t.exam);
            const read = list.filter((t) => opened.includes(t.id)).length;
            const exam = c.topics.find((t) => t.exam);
            const score = exam && scores[exam.id];
            return (
              <View key={c.id} style={{ marginTop: 12 }}>
                <Text style={{ color: colors.text, fontSize: 13.5 * fs, marginBottom: 4 }}>Unit {i + 1}: {c.title}</Text>
                <ProgressBar value={list.length ? read / list.length : 0} color={s.color} />
                <Text style={{ color: colors.sub, fontSize: 12 * fs, marginTop: 4 }}>
                  {read} of {plural(list.length, 'topic')} · {score ? `quiz best ${score.best}/${score.total}` : 'quiz not finished'}
                </Text>
              </View>
            );
          })}
        </View>
      ))}

      {taken.length > 0 && (
        <>
          <Text style={heading}>QUIZZES TO PRACTISE AGAIN</Text>
          {taken.filter((t) => scores[t.id].best < scores[t.id].total).map((t) => (
            <TopicRow key={t.id} topic={t} subtitle={`${t.subjectTitle} · best ${scores[t.id].best}/${scores[t.id].total}`}
              onPress={() => navigation.navigate('Topic', { topicId: t.id })} />
          ))}
          {taken.every((t) => scores[t.id].best === scores[t.id].total) && (
            <Text style={{ color: colors.text, fontSize: 14 * fs }}>Full marks on every quiz you finished.</Text>
          )}
        </>
      )}

      <Button label="Settings" onPress={() => navigation.navigate('Settings')} style={{ marginTop: 24 }} />
      <Button label={sure ? 'Tap again to erase your progress' : 'Reset progress'} onPress={reset} style={{ marginTop: 10 }} />
      <Text style={{ color: colors.sub, fontSize: 12 * fs, textAlign: 'center', marginTop: 8 }}>
        Stored only on this phone. Uninstalling the app erases it. Reset keeps your name and bookmarks.
      </Text>
    </ScrollView>
  );
}
