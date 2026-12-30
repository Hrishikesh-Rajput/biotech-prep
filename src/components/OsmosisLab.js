import React, { useState } from 'react';
import { View, Text } from 'react-native';
import Svg, { Circle, Rect, Path } from 'react-native-svg';
import { useTheme } from '../theme';
import FilterRow from './FilterRow';

const CELLS = [{ id: 'red', label: 'Red blood cell' }, { id: 'plant', label: 'Plant cell' }];

function Picture({ cell, level }) {
  const { size } = level;
  if (cell === 'red') {
    const r = 48 * size;
    return level.burst ? (
      <Path d="M100 40 q10 -30 40 -18 M215 55 q35 -8 30 25 M235 130 q15 30 -20 38 M185 170 q-10 28 -40 12 M95 160 q-35 5 -32 -28 M75 80 q-22 -28 12 -36"
        stroke="#B91C1C" strokeWidth="6" strokeLinecap="round" fill="none" />
    ) : (
      <Circle cx="160" cy="100" r={r} fill="#FCA5A5" stroke="#B91C1C" strokeWidth="4" />
    );
  }
  const w = 190 * size;
  const h = 140 * size;
  return (
    <>
      <Rect x="60" y="25" width="200" height="150" rx="10" fill="#FFFFFF" stroke="#15803D" strokeWidth="8" />
      <Rect x={160 - w / 2} y={100 - h / 2} width={w} height={h} rx={14} fill="#BBF7D0" stroke="#7C3AED" strokeWidth="2.5" />
      <Circle cx="160" cy="100" r={38 * size} fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
    </>
  );
}

export default function OsmosisLab({ spec }) {
  const { colors, settings } = useTheme();
  const fs = settings.fontScale;
  const [cell, setCell] = useState('red');
  const [at, setAt] = useState(2);
  const levels = spec[cell];
  const level = levels[at];

  return (
    <View>
      <FilterRow title="CELL" list={CELLS} value={cell} onChange={setCell} />
      <FilterRow title={cell === 'red' ? 'SALT (NaCl) OUTSIDE' : 'SOLUTION OUTSIDE'}
        list={levels.map((l, i) => ({ id: i, label: l.label }))} value={at} onChange={setAt} />
      <View style={{ backgroundColor: colors.card, borderRadius: 14, padding: 12, borderWidth: 1, borderColor: colors.border }}>
        <View style={{ aspectRatio: 320 / 200, backgroundColor: '#EFF6FF', borderRadius: 10 }}>
          <Svg width="100%" height="100%" viewBox="0 0 320 200">
            <Picture cell={cell} level={level} />
          </Svg>
        </View>
        <Text style={{ color: colors.text, fontWeight: '700', fontSize: 15 * fs, lineHeight: 22 * fs, marginTop: 10 }}>{level.result}</Text>
      </View>
    </View>
  );
}
