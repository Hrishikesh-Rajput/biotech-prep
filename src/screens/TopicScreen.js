import React, { useEffect, useLayoutEffect } from 'react';
import { ScrollView, View, Text, TouchableOpacity } from 'react-native';
import { findTopic } from '../data/subjects';
import { extras } from '../data/extras';
import { Section, P } from '../components/Section';
import DynamicDiagram from '../components/DynamicDiagram';
import TimelineExplorer from '../components/TimelineExplorer';
import CellAnatomy from '../components/CellAnatomy';
import CellCrossSection from '../components/CellCrossSection';
import SizeScale from '../components/SizeScale';
import ExamDrawing from '../components/ExamDrawing';
import ExamPaper from '../components/ExamPaper';
import StageSlider from '../components/StageSlider';
import CellQuiz from '../components/CellQuiz';
import OsmosisLab from '../components/OsmosisLab';
import DnaToProtein from '../components/DnaToProtein';
import StrandBuilder from '../components/StrandBuilder';
import SpliceLab from '../components/SpliceLab';
import MutationLab from '../components/MutationLab';
import LacSwitch from '../components/LacSwitch';
import { saveJSON, useBookmarks } from '../storage';
import { useTheme } from '../theme';

const EXPLORERS = { cellAnatomy: CellAnatomy, crossSection: CellCrossSection, sizeScale: SizeScale, stageSlider: StageSlider, cellQuiz: CellQuiz, osmosisLab: OsmosisLab, dnaToProtein: DnaToProtein, strandBuilder: StrandBuilder, spliceLab: SpliceLab, mutationLab: MutationLab, lacSwitch: LacSwitch };

export default function TopicScreen({ route, navigation }) {
  const topic = findTopic(route.params.topicId);
  const { colors, settings } = useTheme();
  const { ids, toggle } = useBookmarks();
  const saved = ids.includes(topic.id);
  const fs = settings.fontScale;
  const Explorer = topic.explorer ? EXPLORERS[topic.explorer.type] : null;
  const extra = extras[topic.id] || {};

  useEffect(() => { saveJSON('lastRead', topic.id); }, [topic.id]);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: topic.title,
      headerRight: () => (
        <TouchableOpacity onPress={() => toggle(topic.id)}>
          <Text style={{ fontSize: 22 }}>{saved ? '⭐' : '☆'}</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation, saved, topic.id]);

  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={{ padding: 16, paddingBottom: 60 }}>
      <Text style={{ color: colors.sub, fontSize: 13 * fs }}>{topic.subjectTitle} › {topic.chapterTitle}</Text>
      <Text style={{ color: colors.text, fontSize: 24 * fs, fontWeight: '800', marginTop: 4 }}>{topic.title}</Text>

      {topic.exam && <ExamPaper exam={topic.exam} />}

      {topic.what && (
        <Section emoji="📘" title="What is it?"><P>{topic.what}</P></Section>
      )}

      {topic.why && (
        <Section emoji="❓" title="Why it matters"><P>{topic.why}</P></Section>
      )}

      {Explorer && (
        <Section emoji="🎛️" title={topic.explorer.title}>
          <Explorer spec={topic.explorer} />
        </Section>
      )}

      {topic.timeline && (
        <Section emoji="📜" title="History timeline">
          <TimelineExplorer spec={topic.timeline} />
        </Section>
      )}

      {topic.history?.length > 0 && (
        <Section emoji="📜" title="History">
          {topic.history.map((h, i) => (
            <View key={i} style={{ flexDirection: 'row', marginBottom: 10 }}>
              <Text style={{ width: 56, color: colors.primary, fontWeight: '800', fontSize: 14 * fs }}>{h.year}</Text>
              <View style={{ flex: 1 }}><P>{h.event}</P></View>
            </View>
          ))}
        </Section>
      )}

      {topic.now && (
        <Section emoji="🌍" title="Where it's used today"><P>{topic.now}</P></Section>
      )}

      {(topic.how?.length > 0 || topic.diagram) && (
        <Section emoji="⚙️" title={topic.timeline ? 'Scope and tools' : 'How it works'}>
          {topic.diagram && <View style={{ marginBottom: 14 }}><DynamicDiagram spec={topic.diagram} /></View>}
          {topic.how?.map((s, i) => (
            <View key={i} style={{ flexDirection: 'row', marginBottom: 8 }}>
              <Text style={{ width: 26, color: colors.primary, fontWeight: '800', fontSize: 15 * fs }}>{i + 1}.</Text>
              <View style={{ flex: 1 }}><P>{s}</P></View>
            </View>
          ))}
        </Section>
      )}

      {topic.production?.length > 0 && (
        <Section emoji="🏭" title="Real-life & production use">
          {topic.production.map((p, i) => (
            <View key={i} style={{ backgroundColor: colors.card, padding: 12, borderRadius: 10, marginBottom: 10, borderWidth: 1, borderColor: colors.border }}>
              <Text style={{ color: colors.text, fontWeight: '700', fontSize: 15 * fs, marginBottom: 3 }}>{p.title}</Text>
              <P>{p.text}</P>
            </View>
          ))}
        </Section>
      )}

      {topic.keyPoints?.length > 0 && (
        <Section emoji="✅" title="Key points">
          <View style={{ backgroundColor: colors.accent, padding: 12, borderRadius: 10 }}>
            {topic.keyPoints.map((k, i) => <P key={i} style={{ marginBottom: 4 }}>• {k}</P>)}
          </View>
        </Section>
      )}

      {topic.examNotes && (
        <>
          <Section emoji="📝" title="Exam notes">
            {topic.examNotes.notes.map((n, i) => <P key={i} style={{ marginBottom: 6 }}>• {n}</P>)}
          </Section>
          <Section emoji="✏️" title="Diagram to draw in the exam">
            <ExamDrawing drawing={topic.examNotes.drawing} />
          </Section>
        </>
      )}

      {extra.tips?.length > 0 && (
        <Section emoji="🎯" title="Exam tips">
          <View style={{ backgroundColor: colors.card, padding: 12, borderRadius: 10, borderWidth: 1, borderLeftWidth: 5,
            borderColor: colors.border, borderLeftColor: '#F59E0B' }}>
            {extra.tips.map((t, i) => <P key={i} style={{ marginBottom: 6 }}>• {t}</P>)}
          </View>
        </Section>
      )}

      {extra.mnemonics?.length > 0 && (
        <Section emoji="🧠" title="Mnemonics">
          {extra.mnemonics.map((m, i) => (
            <View key={i} style={{ backgroundColor: colors.accent, padding: 12, borderRadius: 10, marginBottom: 10 }}>
              <Text style={{ color: colors.text, fontWeight: '700', fontSize: 15.5 * fs, lineHeight: 23 * fs }}>{m.text}</Text>
              <Text style={{ color: colors.sub, fontSize: 13.5 * fs, marginTop: 4 }}>{m.meaning}</Text>
            </View>
          ))}
        </Section>
      )}
    </ScrollView>
  );
}