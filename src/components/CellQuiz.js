import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTheme } from '../theme';

export default function CellQuiz({ spec }) {
  const { colors, settings } = useTheme();
  const fs = settings.fontScale;
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const total = spec.riddles.length;
  const finished = at === total;
  const item = spec.riddles[at];
  const button = { padding: 11, borderRadius: 8, marginTop: 8, borderWidth: 1, borderColor: colors.border };

  const choose = (i) => {
    setPicked(i);
    if (i === item.answer) setScore(score + 1);
  };
  const next = () => { setAt(at + 1); setPicked(null); };
  const restart = () => { setAt(0); setPicked(null); setScore(0); };

  return (
    <View style={{ backgroundColor: colors.card, borderRadius: 14, padding: 14, borderWidth: 1, borderColor: colors.border }}>
      {finished ? (
        <>
          <Text style={{ color: colors.text, fontWeight: '800', fontSize: 18 * fs }}>You scored {score} out of {total}.</Text>
          <TouchableOpacity onPress={restart} style={[button, { backgroundColor: colors.accent }]}>
            <Text style={{ color: colors.primary, fontWeight: '700', textAlign: 'center', fontSize: 14 * fs }}>Play again</Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <Text style={{ color: colors.sub, fontSize: 12 * fs, fontWeight: '700' }}>CLUE {at + 1} OF {total}</Text>
          <Text style={{ color: colors.text, fontWeight: '700', fontSize: 16 * fs, lineHeight: 23 * fs, marginTop: 4 }}>{item.clue}</Text>
          {spec.choices.map((c, i) => {
            const right = picked !== null && i === item.answer;
            const wrong = picked === i && i !== item.answer;
            return (
              <TouchableOpacity key={c} disabled={picked !== null} onPress={() => choose(i)}
                style={[button, right && { borderColor: colors.primary, borderWidth: 2, backgroundColor: colors.accent }, wrong && { borderColor: '#EF4444', borderWidth: 2 }]}>
                <Text style={{ color: colors.text, fontSize: 15 * fs }}>{c}{right ? '  ✓' : wrong ? '  ✗' : ''}</Text>
              </TouchableOpacity>
            );
          })}
          {picked !== null && (
            <TouchableOpacity onPress={next} style={[button, { backgroundColor: colors.accent }]}>
              <Text style={{ color: colors.primary, fontWeight: '700', textAlign: 'center', fontSize: 14 * fs }}>
                {at + 1 === total ? 'See score' : 'Next clue'}
              </Text>
            </TouchableOpacity>
          )}
        </>
      )}
    </View>
  );
}
