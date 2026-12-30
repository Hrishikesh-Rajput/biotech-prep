import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTheme } from '../theme';

const PAIR = { A: 'T', T: 'A', G: 'C', C: 'G' };

// Build the partner strand one base at a time.
export default function StrandBuilder({ spec }) {
  const { colors, settings } = useTheme();
  const fs = settings.fontScale;
  const [which, setWhich] = useState(0);
  const [done, setDone] = useState(0);
  const [miss, setMiss] = useState(null);
  const top = spec.strands[which];
  const bonds = [...top.slice(0, done)].reduce((n, b) => n + (b === 'A' || b === 'T' ? 2 : 3), 0);

  const add = (base) => {
    if (done === top.length) return;
    if (base === PAIR[top[done]]) { setDone(done + 1); setMiss(null); } else setMiss(base);
  };
  const next = () => { setWhich((which + 1) % spec.strands.length); setDone(0); setMiss(null); };

  const row = { flexDirection: 'row', flexWrap: 'wrap' };
  const tile = (text, key, on) => (
    <View key={key} style={{ width: 26, height: 30, margin: 2, borderRadius: 6, alignItems: 'center', justifyContent: 'center',
      backgroundColor: on ? colors.accent : 'transparent', borderWidth: 1, borderColor: colors.border }}>
      <Text allowFontScaling={false} style={{ color: colors.text, fontWeight: '700' }}>{text}</Text>
    </View>
  );
  const small = { color: colors.sub, fontSize: 12 * fs, fontWeight: '700', marginTop: 8 };

  return (
    <View style={{ backgroundColor: colors.card, borderRadius: 14, padding: 12, borderWidth: 1, borderColor: colors.border }}>
      <Text style={small}>GIVEN STRAND 5′ → 3′</Text>
      <View style={row}>{[...top].map((b, i) => tile(b, i, true))}</View>
      <Text style={small}>YOUR STRAND 3′ → 5′</Text>
      <View style={row}>{[...top].map((b, i) => tile(i < done ? PAIR[b] : '?', i, i < done))}</View>
      <Text style={{ color: colors.text, fontSize: 14 * fs, marginVertical: 8 }}>
        {done === top.length ? `Complete. ${bonds} hydrogen bonds hold this piece.` : miss ? `${miss} does not pair with ${top[done]}. Try again.` : `Which base pairs with ${top[done]}?`}
      </Text>
      <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
        {Object.keys(PAIR).map((b) => (
          <TouchableOpacity key={b} onPress={() => add(b)} accessibilityLabel={`Add ${b}`}
            style={{ width: 52, height: 48, borderRadius: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.accent }}>
            <Text style={{ color: colors.primary, fontWeight: '800', fontSize: 18 * fs }}>{b}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity onPress={next} style={{ alignSelf: 'center', padding: 10, marginTop: 6 }}>
        <Text style={{ color: colors.primary, fontWeight: '700', fontSize: 14 * fs }}>New strand</Text>
      </TouchableOpacity>
    </View>
  );
}
