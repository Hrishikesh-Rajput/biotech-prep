import React, { useState } from 'react';
import { View, Text } from 'react-native';
import Svg, { Circle, Ellipse, Path, G } from 'react-native-svg';
import FilterRow from './FilterRow';
import { useTheme } from '../theme';

const FUNCS = [
  { id: 'all', label: 'All' },
  { id: 'energy', label: 'Energy' },
  { id: 'protein', label: 'Protein synthesis' },
  { id: 'transport', label: 'Transport' },
  { id: 'storage', label: 'Storage' },
];
const FN_NAME = { energy: 'Energy', protein: 'Protein synthesis', transport: 'Transport', storage: 'Storage' };
const VIEWS = [
  { id: 'structure', label: 'Structure' },
  { id: 'function', label: 'Function' },
  { id: 'location', label: 'Location' },
];

function Section({ lit, pick }) {
  const op = (id) => (lit.has(id) ? 1 : 0.2);
  const mito = (cx, cy) => (
    <G key={cx + '-' + cy}>
      <Ellipse cx={cx} cy={cy} rx="22" ry="11" fill="#FBCFE8" stroke="#BE185D" strokeWidth="2" />
      <Path d={`M${cx - 15} ${cy} l5 -6 l5 12 l5 -12 l5 12 l5 -12 l5 6`} stroke="#BE185D" strokeWidth="1.5" fill="none" />
    </G>
  );
  const erLines = [152, 164, 176].map((x) => (
    <Path key={x} d={`M${x} 60 q12 12 0 24 t0 24 t0 24 t0 24`} stroke="#10B981" strokeWidth="6" strokeLinecap="round" fill="none" />
  ));
  return (
    <Svg width="100%" height="100%" viewBox="0 0 300 220">
      <Ellipse cx="150" cy="110" rx="140" ry="98" fill="#F0FDFA" stroke="#0F766E" strokeWidth="3" />
      <G opacity={op('nucleus')} onPress={() => pick('nucleus')}>
        <Circle cx="105" cy="100" r="38" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="3" />
        <Circle cx="105" cy="100" r="11" fill="#1D4ED8" />
      </G>
      <G opacity={op('er')} onPress={() => pick('er')}>{erLines}</G>
      <G opacity={op('ribo')} onPress={() => pick('ribo')}>
        {[[160, 72], [172, 96], [184, 120], [160, 128], [172, 148], [60, 170], [95, 185], [130, 180], [215, 75], [232, 98], [70, 45]].map(([x, y]) => (
          <Circle key={x + '-' + y} cx={x} cy={y} r="3.2" fill="#1E293B" />
        ))}
      </G>
      <G opacity={op('golgi')} onPress={() => pick('golgi')}>
        {[148, 158, 168, 178].map((y, i) => (
          <Path key={y} d={`M${205 + i * 2} ${y} q20 -10 ${42 - i * 4} 0`} stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" fill="none" />
        ))}
        <Circle cx="258" cy="150" r="4.5" fill="#FCD34D" stroke="#B45309" />
        <Circle cx="200" cy="184" r="4.5" fill="#FCD34D" stroke="#B45309" />
      </G>
      <G opacity={op('mito')} onPress={() => pick('mito')}>
        {mito(215, 62)}
        {mito(68, 160)}
      </G>
    </Svg>
  );
}

export default function CellCrossSection({ spec }) {
  const { colors, settings } = useTheme();
  const fs = settings.fontScale;
  const [comp, setComp] = useState('all');
  const [fn, setFn] = useState('all');
  const [view, setView] = useState('structure');

  const compList = [{ id: 'all', label: 'All' }, ...spec.components.map((c) => ({ id: c.id, label: c.name }))];
  const shown = spec.components.filter((c) => (comp === 'all' || c.id === comp) && (fn === 'all' || c.functions.includes(fn)));
  const lit = new Set(shown.map((c) => c.id));
  const pick = (id) => { setFn('all'); setComp((cur) => (cur === id ? 'all' : id)); };

  return (
    <View>
      <FilterRow title="COMPONENT (or tap it in the drawing)" list={compList} value={comp} onChange={setComp} />
      <FilterRow title="FUNCTION" list={FUNCS} value={fn} onChange={setFn} />
      <FilterRow title="VIEW" list={VIEWS} value={view} onChange={setView} />

      <View style={{ backgroundColor: colors.card, borderRadius: 14, padding: 10, borderWidth: 1, borderColor: colors.border, marginBottom: 12 }}>
        <Text style={{ color: colors.sub, fontSize: 12 * fs, fontWeight: '700', marginBottom: 6 }}>CELL CROSS-SECTION (schematic)</Text>
        <View style={{ aspectRatio: 300 / 220 }}>
          <Section lit={lit} pick={pick} />
        </View>
      </View>

      {shown.length === 0 && (
        <Text style={{ color: colors.sub, fontSize: 14 * fs, lineHeight: 21 * fs }}>
          This component does not match the chosen function. Set Function or Component to All.
        </Text>
      )}

      {shown.map((c) => (
        <View key={c.id} style={{ backgroundColor: colors.card, borderRadius: 12, padding: 12, marginBottom: 10,
          borderWidth: 1, borderColor: colors.border, borderLeftWidth: 5, borderLeftColor: c.color }}>
          <Text style={{ color: colors.text, fontWeight: '800', fontSize: 16 * fs }}>{c.name}</Text>
          <Text style={{ color: colors.sub, fontSize: 12 * fs, marginBottom: 4 }}>
            Roles: {c.functions.map((f) => FN_NAME[f]).join(', ')}
          </Text>
          <Text style={{ color: colors.text, fontSize: 14.5 * fs, lineHeight: 22 * fs }}>
            {view === 'structure' ? c.structure : view === 'location' ? c.location : c.function}
          </Text>
          {fn !== 'all' && c.roles[fn] && (
            <View style={{ backgroundColor: colors.accent, borderRadius: 8, padding: 8, marginTop: 8 }}>
              <Text style={{ color: colors.primary, fontWeight: '700', fontSize: 12 * fs }}>ROLE IN {FN_NAME[fn].toUpperCase()}</Text>
              <Text style={{ color: colors.text, fontSize: 14 * fs, lineHeight: 21 * fs }}>{c.roles[fn]}</Text>
            </View>
          )}
        </View>
      ))}
    </View>
  );
}