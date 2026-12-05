import React from 'react';
import { ScrollView, Text } from 'react-native';
import { subjects } from '../data/subjects';
import TopicRow from '../components/TopicRow';
import { useTheme } from '../theme';

export default function SubjectScreen({ route, navigation }) {
  const { colors, settings } = useTheme();
  const subject = subjects.find((s) => s.id === route.params.subjectId);

  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={{ padding: 16 }}>
      {subject.chapters.length === 0 && (
        <Text style={{ color: colors.sub }}>Content for this subject is coming soon.</Text>
      )}
      {subject.chapters.map((c, i) => (
        <React.Fragment key={c.id}>
          <Text style={{ color: colors.primary, fontWeight: '800', fontSize: 15 * settings.fontScale, marginVertical: 8 }}>
            Unit {i + 1}: {c.title}
          </Text>
          {c.topics.length === 0 && <Text style={{ color: colors.sub, marginBottom: 10 }}>Coming soon</Text>}
          {c.topics.map((t) => (
            <TopicRow key={t.id} topic={t} onPress={() => navigation.navigate('Topic', { topicId: t.id })} />
          ))}
        </React.Fragment>
      ))}
    </ScrollView>
  );
}