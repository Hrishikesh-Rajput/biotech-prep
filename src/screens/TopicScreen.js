import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity } from 'react-native';
import { allTopics, findTopic } from '../data/subjects';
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
import Icon from '../components/Icon';
import { Tabs, Button } from '../components/ui';
import { saveJSON, markOpened, useBookmarks } from '../storage';
import { useTheme } from '../theme';

const EXPLORERS = { cellAnatomy: CellAnatomy, crossSection: CellCrossSection, sizeScale: SizeScale, stageSlider: StageSlider, cellQuiz: CellQuiz, osmosisLab: OsmosisLab, dnaToProtein: DnaToProtein, strandBuilder: StrandBuilder, spliceLab: SpliceLab, mutationLab: MutationLab, lacSwitch: LacSwitch };

const TABS = [{ id: 'learn', label: 'Learn' }, { id: 'visual', label: 'Visual' }, { id: 'exam', label: 'Exam' }];

export default function TopicScreen({ route, navigation }) {
  const topic = findTopic(route.params.topicId);
  const { colors, settings } = useTheme();
  const { ids, toggle } = useBookmarks();
  const saved = ids.includes(topic.id);
  const fs = settings.fontScale;
  const Explorer = topic.explorer ? EXPLORERS[topic.explorer.type] : null;
  const extra = extras[topic.id] || {};

  const [tab, setTab] = useState('learn');
  const scroll = useRef(null);
  const scrollY = useRef(0);
  const headerHeight = useRef(0);
  // A tab change starts that tab from its top, without jumping if the title is still showing.
  const changeTab = (id) => {
    setTab(id);
    if (scrollY.current > headerHeight.current) scroll.current?.scrollTo({ y: headerHeight.current, animated: false });
  };
  const siblings = allTopics.filter((t) => t.subjectId === topic.subjectId);
  const at = siblings.findIndex((t) => t.id === topic.id);
  const prev = siblings[at - 1];
  const next = siblings[at + 1];
  const goTo = (t) => navigation.replace('Topic', { topicId: t.id });
  // Hidden tabs stay mounted, so an activity keeps its place when you switch back.
  const shown = (id) => ({ display: tab === id ? 'flex' : 'none' });

  useEffect(() => { saveJSON('lastRead', topic.id); markOpened(topic.id); }, [topic.id]);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: topic.subjectTitle,
      headerRight: () => (
        <TouchableOpacity onPress={() => toggle(topic.id)} hitSlop={10} accessibilityLabel={saved ? 'Remove bookmark' : 'Add bookmark'}>
          <Icon name="star" color={saved ? '#F59E0B' : colors.sub} filled={saved} />
        </TouchableOpacity>
      ),
    });
  }, [navigation, saved, topic.id, colors]);

  return (
    <ScrollView ref={scroll} style={{ backgroundColor: colors.bg }} contentContainerStyle={{ paddingBottom: 60 }}
      stickyHeaderIndices={topic.exam ? undefined : [1]} scrollEventThrottle={32}
      onScroll={(e) => { scrollY.current = e.nativeEvent.contentOffset.y; }}>
      <View style={{ paddingHorizontal: 16, paddingTop: 16, paddingBottom: 8 }} onLayout={(e) => { headerHeight.current = e.nativeEvent.layout.height; }}>
        <Text style={{ color: colors.sub, fontSize: 13 * fs }}>{topic.chapterTitle}</Text>
        <Text style={{ color: colors.text, fontSize: 24 * fs, fontWeight: '800', marginTop: 4 }}>{topic.title}</Text>
      </View>

      {!topic.exam && (
        <View style={{ backgroundColor: colors.bg, paddingHorizontal: 16, paddingVertical: 8 }}>
          <Tabs list={TABS} value={tab} onChange={changeTab} />
        </View>
      )}

      <View style={{ paddingHorizontal: 16 }}>
        {topic.exam ? <ExamPaper key={topic.id} id={topic.id} exam={topic.exam} /> : (
          <>
          <View style={shown('learn')}>
            {topic.what && (
              <Section emoji="📘" title="What is it?"><P>{topic.what}</P></Section>
            )}

            {topic.why && (
              <Section emoji="❓" title="Why it matters"><P>{topic.why}</P></Section>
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
          </View>

          <View style={shown('visual')}>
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
          </View>

          <View style={shown('exam')}>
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
          </View>
          </>
        )}

        <View style={{ flexDirection: 'row', gap: 10, marginTop: 28 }}>
          <Button label="◀ Previous topic" disabled={!prev} onPress={() => goTo(prev)} style={{ flex: 1 }} />
          <Button label="Next topic ▶" solid disabled={!next} onPress={() => goTo(next)} style={{ flex: 1 }} />
        </View>
        {next && <Text style={{ color: colors.sub, fontSize: 12.5 * fs, textAlign: 'right', marginTop: 6 }}>Next: {next.title}</Text>}
      </View>
    </ScrollView>
  );
}
