import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Svg, { Circle, Line, G, Text as SvgText } from 'react-native-svg';
import { useTheme } from '../theme';
import Shape from './Shape';

// A labelled drawing to practise for exams. Tap a number or a name to see what it is.
export default function ExamDrawing({ drawing }) {
  const { colors, settings } = useTheme();
  const fs = settings.fontScale;
  const [sel, setSel] = useState(null);
  const [test, setTest] = useState(false);
  const [done, setDone] = useState(0);
  const [miss, setMiss] = useState(false);
  const total = drawing.labels.length;
  // Ask the names in a mixed order (stepping by 3, or 2 when the count divides by 3).
  const step = total % 3 === 0 ? (total % 5 === 0 ? 7 : 5) : 3;
  const asked = (done * step + 1) % total;

  const pick = (i) => {
    if (!test) { setSel((cur) => (cur === i ? null : i)); return; }
    if (done === total) return;
    if (i === asked) { setDone(done + 1); setMiss(false); } else setMiss(true);
  };
  const toggleTest = () => { setTest(!test); setDone(0); setMiss(false); setSel(null); };

  return (
    <View style={{ backgroundColor: colors.card, borderRadius: 14, padding: 12, borderWidth: 1, borderColor: colors.border }}>
      <Text style={{ color: colors.text, fontWeight: '800', fontSize: 15 * fs, marginBottom: 8 }}>{drawing.title}</Text>
      {/* White in both themes, like exam paper, so the drawing colours stay readable. */}
      <View style={{ aspectRatio: drawing.width / drawing.height, backgroundColor: '#FFFFFF', borderRadius: 10 }}>
        <Svg width="100%" height="100%" viewBox={`0 0 ${drawing.width} ${drawing.height}`}>
          {drawing.shapes.map((s, i) => <Shape key={i} s={s} />)}
          {drawing.labels.map((l, i) => {
            const on = sel === i;
            return (
              <G key={l.name} onPress={() => pick(i)}>
                <Line x1={l.x} y1={l.y} x2={l.tx} y2={l.ty} stroke="#334155" strokeWidth={on ? 2.5 : 1} />
                <Circle cx={l.tx} cy={l.ty} r={on ? 4 : 2} fill="#334155" />
                <Circle cx={l.x} cy={l.y} r="9" fill={on ? '#0E9F6E' : '#FFFFFF'} stroke="#334155" />
                <SvgText x={l.x} y={l.y + 3.5} fontSize="10" fontWeight="bold" textAnchor="middle" fill={on ? '#FFFFFF' : '#14202B'}>
                  {i + 1}
                </SvgText>
              </G>
            );
          })}
        </Svg>
      </View>
      <TouchableOpacity onPress={toggleTest} style={{ alignSelf: 'center', marginVertical: 8, paddingVertical: 8, paddingHorizontal: 18, borderRadius: 8, backgroundColor: colors.accent }}>
        <Text style={{ color: colors.primary, fontWeight: '700', fontSize: 14 * fs }}>{test ? 'Show the names' : 'Test me'}</Text>
      </TouchableOpacity>
      {test && (
        <>
          <Text style={{ color: colors.text, fontWeight: '700', fontSize: 15 * fs, textAlign: 'center' }}>
            {done === total ? 'All labelled. Well done.' : `Tap the number for: ${drawing.labels[asked].name}`}
          </Text>
          {miss && <Text style={{ color: '#EF4444', textAlign: 'center', fontSize: 13 * fs }}>Not that one, try again.</Text>}
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', marginTop: 8 }}>
            {drawing.labels.map((l, i) => (
              <TouchableOpacity key={l.name} onPress={() => pick(i)}
                style={{ width: 40, height: 40, margin: 4, borderRadius: 20, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.border }}>
                <Text style={{ color: colors.text, fontWeight: '700' }}>{i + 1}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </>
      )}
      {!test && drawing.labels.map((l, i) => (
        <TouchableOpacity key={l.name} onPress={() => pick(i)}
          style={{ padding: 6, marginTop: 2, borderRadius: 8, backgroundColor: sel === i ? colors.accent : 'transparent' }}>
          <Text style={{ color: colors.text, fontWeight: '700', fontSize: 14 * fs }}>{i + 1}. {l.name}</Text>
          {sel === i && <Text style={{ color: colors.text, fontSize: 13.5 * fs, lineHeight: 20 * fs, marginTop: 2 }}>{l.info}</Text>}
        </TouchableOpacity>
      ))}
    </View>
  );
}
