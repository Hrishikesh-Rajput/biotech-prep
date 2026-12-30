import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Svg from 'react-native-svg';
import { useTheme } from '../theme';
import FilterRow from './FilterRow';
import Shape from './Shape';

const MODES = [{ id: 'learn', label: 'Learn' }, { id: 'order', label: 'Put in order' }];

// A fixed mixed-up starting order, so the first render is predictable.
const mixed = (n) => Array.from({ length: n }, (_, i) => (i * 5 + 3) % n);
const shuffled = (n) => {
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

function Picture({ shapes }) {
  return (
    // White in both themes so the drawing colours stay readable.
    <View style={{ aspectRatio: 320 / 200, backgroundColor: '#FFFFFF', borderRadius: 10 }}>
      <Svg width="100%" height="100%" viewBox="0 0 320 200">
        {shapes.map((s, i) => <Shape key={i} s={s} />)}
      </Svg>
    </View>
  );
}

export default function StageSlider({ spec }) {
  const { colors, settings } = useTheme();
  const fs = settings.fontScale;
  const { stages } = spec;
  const [mode, setMode] = useState('learn');
  const [at, setAt] = useState(0);
  const [order, setOrder] = useState(() => mixed(stages.length));
  const [done, setDone] = useState(0);
  const [miss, setMiss] = useState(false);

  const choose = (i) => {
    if (i === done) { setDone(done + 1); setMiss(false); }
    else setMiss(true);
  };
  const restart = () => { setOrder(shuffled(stages.length)); setDone(0); setMiss(false); };
  const card = { backgroundColor: colors.card, borderRadius: 14, padding: 12, borderWidth: 1, borderColor: colors.border };
  const button = { paddingVertical: 8, paddingHorizontal: 18, borderRadius: 8, backgroundColor: colors.accent };
  const buttonText = { color: colors.primary, fontWeight: '700', fontSize: 14 * fs };

  return (
    <View>
      <FilterRow title="MODE" list={MODES} value={mode} onChange={setMode} />

      {mode === 'learn' ? (
        <View style={card}>
          <Picture shapes={stages[at].shapes} />
          <View style={{ flexDirection: 'row', justifyContent: 'center', marginVertical: 8 }}>
            {stages.map((s, i) => (
              <TouchableOpacity key={s.name} onPress={() => setAt(i)} style={{ padding: 6 }} accessibilityLabel={s.name}>
                <View style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: i <= at ? colors.primary : colors.border }} />
              </TouchableOpacity>
            ))}
          </View>
          <Text style={{ color: colors.text, fontWeight: '800', fontSize: 16 * fs }}>{at + 1}. {stages[at].name}</Text>
          <Text style={{ color: colors.text, fontSize: 14.5 * fs, lineHeight: 22 * fs, marginTop: 4 }}>{stages[at].text}</Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 }}>
            <TouchableOpacity onPress={() => setAt((at + stages.length - 1) % stages.length)} style={button}>
              <Text style={buttonText}>◀ Previous</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setAt((at + 1) % stages.length)} style={button}>
              <Text style={buttonText}>Next ▶</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <View style={card}>
          <Text style={{ color: colors.text, fontWeight: '700', fontSize: 15 * fs, marginBottom: 8 }}>
            {done === stages.length ? 'All in order. Well done.' : `Tap stage number ${done + 1}. ${miss ? 'Not that one, try again.' : ''}`}
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
            {order.map((i) => (
              <TouchableOpacity key={stages[i].name} disabled={i < done} onPress={() => choose(i)}
                style={{ width: '48%', marginBottom: 10, padding: 4, borderRadius: 10, borderWidth: 2,
                  borderColor: i < done ? colors.primary : colors.border }}>
                <Picture shapes={stages[i].shapes} />
                <Text style={{ color: colors.text, textAlign: 'center', fontSize: 12.5 * fs, marginTop: 3 }}>
                  {i < done ? `${i + 1}. ${stages[i].name}` : '?'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <TouchableOpacity onPress={restart} style={[button, { alignSelf: 'center' }]}>
            <Text style={buttonText}>Shuffle and restart</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}
