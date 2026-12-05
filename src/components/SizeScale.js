import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Svg, { Rect, Circle, Ellipse, Path, Line, Polygon } from 'react-native-svg';
import FilterRow from './FilterRow';
import { useTheme } from '../theme';

const ORGS = [
  { id: 'all', label: 'All' }, { id: 'bacteria', label: 'Bacteria' },
  { id: 'plant', label: 'Plant' }, { id: 'animal', label: 'Animal' },
];
const SHAPES = [
  { id: 'all', label: 'All' }, { id: 'spherical', label: 'Spherical' }, { id: 'rod', label: 'Rod' },
  { id: 'spiral', label: 'Spiral' }, { id: 'irregular', label: 'Irregular' },
];
const SCALES = [{ id: 'nm', label: 'Nanometres' }, { id: 'um', label: 'Micrometres' }];
const LEVELS = [{ id: 'single', label: 'Single cell' }, { id: 'tissue', label: 'Tissue' }, { id: 'organ', label: 'Organ' }];
const COLOR = { bacteria: '#F59E0B', plant: '#22C55E', animal: '#EC4899' };
const TICKS = [100, 1000, 10000, 100000];

const withCommas = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const fmt = (nm, scale) => (scale === 'nm' ? withCommas(nm) + ' nm' : +(nm / 1000).toFixed(2) + ' µm');
const pos = (nm) => Math.max(0, Math.min(1, (Math.log10(nm) - 2) / 3.5));

function Morph({ art, euk, color }) {
  const fill = { fill: color, fillOpacity: 0.35, stroke: color, strokeWidth: 3 };
  const nucleus = (cx, cy, r) => euk && <Circle cx={cx} cy={cy} r={r} fill="#6D28D9" opacity="0.8" />;
  const nucleoid = <Path d="M80 60 q9 -14 18 0 t18 0 t18 0" stroke="#7C3AED" strokeWidth="2.5" fill="none" />;
  let body = null;

  if (art === 'sphere') body = <><Circle cx="100" cy="60" r="44" {...fill} />{euk ? nucleus(100, 60, 16) : nucleoid}</>;
  else if (art === 'rod') body = <><Rect x="35" y="36" width="130" height="48" rx="24" {...fill} />{euk ? nucleus(100, 60, 14) : nucleoid}</>;
  else if (art === 'spiral') body = <Path d="M20 60 q10 -34 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke={color} strokeWidth="7" strokeLinecap="round" fill="none" />;
  else if (art === 'rbc') body = <><Ellipse cx="100" cy="60" rx="46" ry="40" {...fill} /><Ellipse cx="100" cy="60" rx="18" ry="14" fill="#FFF" opacity="0.6" /></>;
  else if (art === 'neuron') body = (
    <>
      {[[60, 25], [52, 72], [78, 102], [128, 26]].map(([x, y]) => (
        <Line key={x} x1="100" y1="60" x2={x} y2={y} stroke={color} strokeWidth="3" strokeLinecap="round" />
      ))}
      <Line x1="100" y1="60" x2="190" y2="60" stroke={color} strokeWidth="2.5" />
      <Line x1="170" y1="60" x2="190" y2="45" stroke={color} strokeWidth="2" />
      <Line x1="170" y1="60" x2="190" y2="76" stroke={color} strokeWidth="2" />
      <Circle cx="100" cy="60" r="16" {...fill} />{nucleus(100, 60, 7)}
    </>
  );
  else if (art === 'guard') body = (
    <>
      <Path d="M40 60 Q100 12 160 60 Q100 40 40 60 Z" {...fill} />
      <Path d="M40 60 Q100 108 160 60 Q100 80 40 60 Z" {...fill} />
    </>
  );
  else if (art === 'blob') body = <Path d="M60 60 q-12 -30 25 -32 q30 -10 45 8 q22 20 -5 40 q-30 22 -55 2 q-18 -8 -10 -18 z" {...fill} />;
  else if (art === 'flat') body = <><Polygon points="30,60 55,25 120,18 170,45 160,90 95,102 45,90" {...fill} />{nucleus(100, 60, 12)}</>;

  return <Svg width="100%" height="100%" viewBox="0 0 200 120">{body}</Svg>;
}

export default function SizeScale({ spec }) {
  const { colors, settings } = useTheme();
  const fs = settings.fontScale;
  const [org, setOrg] = useState('all');
  const [shape, setShape] = useState('all');
  const [scale, setScale] = useState('um');
  const [level, setLevel] = useState('single');
  const [selId, setSelId] = useState(null);

  const list = spec.entries
    .filter((e) => (org === 'all' || e.organism === org) && (shape === 'all' || e.shape === shape))
    .sort((a, b) => a.nm - b.nm);
  const sel = list.find((e) => e.id === selId) || list[0];
  const levelText = sel ? (level === 'single' ? sel.info : sel[level]) : '';

  return (
    <View>
      <FilterRow title="ORGANISM" list={ORGS} value={org} onChange={setOrg} />
      <FilterRow title="SHAPE" list={SHAPES} value={shape} onChange={setShape} />
      <FilterRow title="SCALE" list={SCALES} value={scale} onChange={setScale} />
      <FilterRow title="ORGANIZATION" list={LEVELS} value={level} onChange={setLevel} />

      <View style={{ backgroundColor: colors.card, borderRadius: 14, padding: 12, borderWidth: 1, borderColor: colors.border, marginBottom: 12 }}>
        <Text style={{ color: colors.sub, fontSize: 12 * fs, fontWeight: '700', marginBottom: 8 }}>
          SIZE COMPARISON (logarithmic scale, each step is 10 times bigger)
        </Text>

        <View style={{ height: 30, marginBottom: 6 }}>
          {TICKS.map((t) => (
            <View key={t} style={{ position: 'absolute', left: `${pos(t) * 100}%` }}>
              <View style={{ width: 1, height: 6, backgroundColor: colors.sub }} />
              <Text style={{ color: colors.sub, fontSize: 10 * fs, marginTop: 2 }}>{fmt(t, scale)}</Text>
            </View>
          ))}
        </View>

        {list.length === 0 && (
          <Text style={{ color: colors.sub, fontSize: 14 * fs, lineHeight: 21 * fs }}>
            No common example for this combination. For instance, spiral cells are found mainly among bacteria. Try changing Organism or Shape.
          </Text>
        )}

        {list.map((e) => {
          const on = sel && sel.id === e.id;
          return (
            <TouchableOpacity key={e.id} onPress={() => setSelId(e.id)}
              style={{ marginBottom: 10, padding: 6, borderRadius: 8, backgroundColor: on ? colors.accent : 'transparent' }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
                <Text style={{ color: colors.text, fontWeight: '700', fontSize: 13.5 * fs, flex: 1 }}>{e.name}</Text>
                <Text style={{ color: colors.sub, fontSize: 13 * fs }}>{fmt(e.nm, scale)}</Text>
              </View>
              <View style={{ height: 10, backgroundColor: colors.border, borderRadius: 5 }}>
                <View style={{ width: `${Math.max(3, pos(e.nm) * 100)}%`, height: 10, borderRadius: 5, backgroundColor: COLOR[e.organism] }} />
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      {sel && (
        <View style={{ backgroundColor: colors.card, borderRadius: 14, padding: 12, borderWidth: 1, borderColor: colors.border }}>
          <View style={{ aspectRatio: 200 / 120, borderRadius: 10, overflow: 'hidden', backgroundColor: colors.accent }}>
            <Morph art={sel.art} euk={sel.organism !== 'bacteria'} color={COLOR[sel.organism]} />
          </View>
          <Text style={{ color: colors.sub, fontSize: 12 * fs, marginTop: 10 }}>
            {sel.organism.toUpperCase()} · {sel.shape.toUpperCase()} · {fmt(sel.nm, scale)}
          </Text>
          <Text style={{ color: colors.text, fontWeight: '800', fontSize: 17 * fs, marginTop: 2 }}>{sel.name}</Text>
          <Text style={{ color: colors.sub, fontSize: 12.5 * fs, marginTop: 2 }}>Morphology: {sel.morphology}</Text>

          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 12 }}>
            {LEVELS.map((l, i) => (
              <React.Fragment key={l.id}>
                {i > 0 && <Text style={{ color: colors.sub, marginHorizontal: 6 }}>→</Text>}
                <View style={{ paddingVertical: 5, paddingHorizontal: 10, borderRadius: 8,
                  backgroundColor: level === l.id ? colors.primary : colors.accent }}>
                  <Text style={{ color: level === l.id ? '#fff' : colors.text, fontSize: 12.5 * fs, fontWeight: '700' }}>{l.label}</Text>
                </View>
              </React.Fragment>
            ))}
          </View>
          <Text style={{ color: colors.text, fontSize: 14.5 * fs, lineHeight: 22 * fs, marginTop: 8 }}>{levelText}</Text>
        </View>
      )}
    </View>
  );
}