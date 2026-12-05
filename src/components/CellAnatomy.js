import React, { useState } from 'react';
import { View, Text } from 'react-native';
import Svg, { Rect, Circle, Ellipse, Line, G } from 'react-native-svg';
import FilterRow from './FilterRow';
import { useTheme } from '../theme';

const CELLS = [{ id: 'plant', label: 'Plant' }, { id: 'animal', label: 'Animal' }];
const VIEWS = [
  { id: 'structure', label: 'Structure' },
  { id: 'function', label: 'Function' },
  { id: 'comparison', label: 'Comparison' },
];
const val = (v, cell) => (typeof v === 'string' ? v : v[cell]);

function Illustration({ cell, sel, pick }) {
  const op = (id) => (sel === 'all' || sel === id ? 1 : 0.2);
  const core = sel === 'all' ? 1 : 0.4;
  const mito = (x, y) => <Ellipse key={x + '-' + y} cx={x} cy={y} rx="9" ry="4.5" fill="#F9A8D4" stroke="#BE185D" />;

  if (cell === 'plant') {
    return (
      <Svg width="100%" height="100%" viewBox="0 0 300 220">
        <Rect x="14" y="14" width="272" height="192" rx="12" fill="#ECFCCB" opacity={core} />
        <G opacity={op('wall')} onPress={() => pick('wall')}>
          <Rect x="7" y="7" width="286" height="206" rx="16" fill="none" stroke="#16A34A" strokeWidth="10" />
        </G>
        <G opacity={op('vacuole')} onPress={() => pick('vacuole')}>
          <Ellipse cx="150" cy="110" rx="76" ry="58" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
        </G>
        <G opacity={core}>
          <Circle cx="55" cy="62" r="22" fill="#C4B5FD" stroke="#6D28D9" strokeWidth="2" />
          <Circle cx="50" cy="58" r="7" fill="#6D28D9" />
          {[[110, 40], [200, 40], [40, 105]].map(([x, y]) => mito(x, y))}
        </G>
        <G opacity={op('chloro')} onPress={() => pick('chloro')}>
          {[[45, 150], [105, 188], [195, 188], [250, 150], [245, 60], [150, 30]].map(([x, y]) => (
            <G key={x + '-' + y}>
              <Ellipse cx={x} cy={y} rx="17" ry="9" fill="#22C55E" stroke="#166534" strokeWidth="1.5" />
              <Line x1={x - 8} y1={y} x2={x + 8} y2={y} stroke="#166534" strokeWidth="2" opacity="0.6" />
            </G>
          ))}
        </G>
      </Svg>
    );
  }

  return (
    <Svg width="100%" height="100%" viewBox="0 0 300 220">
      <Ellipse cx="150" cy="110" rx="136" ry="96" fill="#FDF2F8" stroke="#DB2777" strokeWidth="3" opacity={core} />
      <G opacity={core}>
        <Circle cx="120" cy="108" r="34" fill="#C4B5FD" stroke="#6D28D9" strokeWidth="2" />
        <Circle cx="112" cy="102" r="10" fill="#6D28D9" />
        {[[215, 70], [170, 165], [240, 110]].map(([x, y]) => mito(x, y))}
      </G>
      <G opacity={op('vacuole')} onPress={() => pick('vacuole')}>
        {[[60, 70], [230, 160], [75, 165]].map(([x, y]) => (
          <Circle key={x + '-' + y} cx={x} cy={y} r="10" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
        ))}
      </G>
      <G opacity={op('centriole')} onPress={() => pick('centriole')}>
        <Rect x="175" y="96" width="24" height="9" rx="4" fill="#F59E0B" stroke="#B45309" />
        <Rect x="186" y="106" width="9" height="24" rx="4" fill="#F59E0B" stroke="#B45309" />
      </G>
    </Svg>
  );
}

export default function CellAnatomy({ spec }) {
  const { colors, settings } = useTheme();
  const fs = settings.fontScale;
  const [cell, setCell] = useState('plant');
  const [org, setOrg] = useState('all');
  const [view, setView] = useState('structure');

  const orgList = [{ id: 'all', label: 'All' }, ...spec.organelles.map((o) => ({ id: o.id, label: o.name }))];
  const shown = org === 'all' ? spec.organelles : spec.organelles.filter((o) => o.id === org);
  const pick = (id) => setOrg((cur) => (cur === id ? 'all' : id));
  const other = cell === 'plant' ? 'animal' : 'plant';

  return (
    <View>
      <FilterRow title="CELL" list={CELLS} value={cell} onChange={setCell} />
      <FilterRow title="ORGANELLE (or tap it in the drawing)" list={orgList} value={org} onChange={setOrg} />
      <FilterRow title="VIEW" list={VIEWS} value={view} onChange={setView} />

      <View style={{ backgroundColor: colors.card, borderRadius: 14, padding: 10, borderWidth: 1, borderColor: colors.border, marginBottom: 12 }}>
        <Text style={{ color: colors.sub, fontSize: 12 * fs, fontWeight: '700', marginBottom: 6 }}>
          {cell === 'plant' ? 'PLANT CELL' : 'ANIMAL CELL'} (schematic)
        </Text>
        <View style={{ aspectRatio: 300 / 220 }}>
          <Illustration cell={cell} sel={org} pick={pick} />
        </View>
      </View>

      {shown.map((o) => {
        const here = o.in.includes(cell);
        return (
          <View key={o.id} style={{ backgroundColor: colors.card, borderRadius: 12, padding: 12, marginBottom: 10,
            borderWidth: 1, borderColor: colors.border, borderLeftWidth: 5, borderLeftColor: o.color }}>
            <Text style={{ color: colors.text, fontWeight: '800', fontSize: 16 * fs }}>{o.name}</Text>
            {view === 'comparison' ? (
              ['plant', 'animal'].map((c) => (
                <View key={c} style={{ marginTop: 8, padding: 8, borderRadius: 8, backgroundColor: c === cell ? colors.accent : 'transparent' }}>
                  <Text style={{ color: colors.primary, fontWeight: '700', fontSize: 13 * fs }}>{c === 'plant' ? 'Plant cell' : 'Animal cell'}</Text>
                  <Text style={{ color: colors.text, fontSize: 14 * fs, lineHeight: 21 * fs }}>{o[c]}</Text>
                </View>
              ))
            ) : here ? (
              <Text style={{ color: colors.text, fontSize: 14.5 * fs, lineHeight: 22 * fs, marginTop: 6 }}>{val(o[view], cell)}</Text>
            ) : (
              <Text style={{ color: colors.sub, fontSize: 14 * fs, lineHeight: 21 * fs, marginTop: 6 }}>
                Not found in {cell} cells. Switch Cell to {other} to see it.
              </Text>
            )}
          </View>
        );
      })}
    </View>
  );
}