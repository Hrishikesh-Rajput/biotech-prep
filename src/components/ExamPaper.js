import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTheme } from '../theme';
import FilterRow from './FilterRow';

const PARTS = [{ id: 'mcqs', label: 'MCQ' }, { id: 'theory', label: 'Theory' }];
const LETTERS = ['A', 'B', 'C', 'D'];
const PARTS_OF_ANSWER = [['what', 'What'], ['where', 'Where'], ['how', 'How'], ['real', 'Real life']];

function Mcq({ item, n, picked, onPick }) {
  const { colors, settings } = useTheme();
  const fs = settings.fontScale;
  const done = picked !== undefined;
  return (
    <View style={{ backgroundColor: colors.card, borderRadius: 12, padding: 12, marginBottom: 12, borderWidth: 1, borderColor: colors.border }}>
      <Text style={{ color: colors.text, fontWeight: '700', fontSize: 15.5 * fs, lineHeight: 23 * fs, marginBottom: 8 }}>{n}. {item.q}</Text>
      {item.options.map((o, i) => {
        const right = done && i === item.answer;
        const wrong = done && i === picked && i !== item.answer;
        return (
          <TouchableOpacity key={o} disabled={done} onPress={() => onPick(i)}
            style={{ padding: 10, borderRadius: 8, marginBottom: 6, borderWidth: right || wrong ? 2 : 1,
              borderColor: right ? colors.primary : wrong ? '#EF4444' : colors.border,
              backgroundColor: right ? colors.accent : 'transparent' }}>
            <Text style={{ color: colors.text, fontSize: 14.5 * fs }}>
              {LETTERS[i]}. {o}{right ? '  ✓' : wrong ? '  ✗' : ''}
            </Text>
          </TouchableOpacity>
        );
      })}
      {done && <Text style={{ color: colors.sub, fontSize: 14 * fs, lineHeight: 21 * fs, marginTop: 4 }}>{item.why}</Text>}
    </View>
  );
}

function Theory({ item, n }) {
  const { colors, settings } = useTheme();
  const fs = settings.fontScale;
  const [open, setOpen] = useState(false);
  return (
    <View style={{ backgroundColor: colors.card, borderRadius: 12, padding: 12, marginBottom: 10, borderWidth: 1, borderColor: colors.border }}>
      <Text style={{ color: colors.text, fontWeight: '700', fontSize: 15.5 * fs, lineHeight: 23 * fs }}>{n}. {item.q}</Text>
      <TouchableOpacity onPress={() => setOpen((v) => !v)} style={{ paddingVertical: 8 }}>
        <Text style={{ color: colors.primary, fontWeight: '700', fontSize: 14 * fs }}>{open ? 'Hide answer' : 'Show answer'}</Text>
      </TouchableOpacity>
      {open && (
        <>
          {item.more && PARTS_OF_ANSWER.map(([key, label]) => (
            <View key={key} style={{ marginBottom: 8 }}>
              <Text style={{ color: colors.primary, fontWeight: '800', fontSize: 13 * fs }}>{label.toUpperCase()}</Text>
              <Text style={{ color: colors.text, fontSize: 14.5 * fs, lineHeight: 22 * fs }}>{item.more[key]}</Text>
            </View>
          ))}
          <Text style={{ color: colors.primary, fontWeight: '800', fontSize: 13 * fs, marginBottom: 2 }}>POINTS TO INCLUDE</Text>
          {item.points.map((p) => (
            <Text key={p} style={{ color: colors.text, fontSize: 14.5 * fs, lineHeight: 22 * fs }}>• {p}</Text>
          ))}
        </>
      )}
    </View>
  );
}

export default function ExamPaper({ exam }) {
  const { colors, settings } = useTheme();
  const fs = settings.fontScale;
  const [part, setPart] = useState('mcqs');
  const [picks, setPicks] = useState({});
  const tried = Object.keys(picks).length;
  const score = Object.entries(picks).filter(([i, p]) => exam.mcqs[i].answer === p).length;
  const marks = [...new Set(exam.theory.map((t) => t.marks))];

  return (
    <View style={{ marginTop: 16 }}>
      <FilterRow title="QUESTION TYPE" list={PARTS} value={part} onChange={setPart} />

      {part === 'mcqs' ? (
        <>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
            <Text style={{ color: colors.sub, fontSize: 13 * fs }}>Score {score} / {tried} answered, {exam.mcqs.length} questions</Text>
            {tried > 0 && (
              <TouchableOpacity onPress={() => setPicks({})}>
                <Text style={{ color: colors.primary, fontWeight: '700', fontSize: 13 * fs }}>Try again</Text>
              </TouchableOpacity>
            )}
          </View>
          {exam.mcqs.map((m, i) => (
            <Mcq key={m.q} item={m} n={i + 1} picked={picks[i]} onPick={(p) => setPicks((cur) => ({ ...cur, [i]: p }))} />
          ))}
        </>
      ) : (
        marks.map((m) => (
          <View key={m}>
            <Text style={{ color: colors.primary, fontWeight: '800', fontSize: 16 * fs, marginVertical: 8 }}>{m} mark questions</Text>
            {exam.theory.filter((t) => t.marks === m).map((t, i) => <Theory key={t.q} item={t} n={i + 1} />)}
          </View>
        ))
      )}
    </View>
  );
}
