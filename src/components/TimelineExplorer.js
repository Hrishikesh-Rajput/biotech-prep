import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import Svg, { Rect, Circle, Ellipse, Path, Line } from 'react-native-svg';
import { useTheme } from '../theme';

const SCIENTISTS = [
  { id: 'all', label: 'All' },
  { id: 'hooke', label: 'Hooke' },
  { id: 'leeuwenhoek', label: 'Leeuwenhoek' },
  { id: 'schleiden', label: 'Schleiden' },
  { id: 'schwann', label: 'Schwann' },
  { id: 'virchow', label: 'Virchow' },
];
const DISCOVERIES = [
  { id: 'all', label: 'All' },
  { id: 'cell', label: 'Cell' },
  { id: 'micro', label: 'Microorganisms' },
  { id: 'theory', label: 'Cell theory' },
];
const PERIODS = [
  { id: 'all', label: 'All' },
  { id: '17', label: '17th century' },
  { id: '18', label: '18th century' },
  { id: '19', label: '19th century' },
  { id: '20', label: '20th century' },
];
const DISC_NAME = { cell: 'Cell', micro: 'Microorganisms', theory: 'Cell theory' };

function Art({ kind }) {
  const { colors } = useTheme();
  let items = null;

  if (kind === 'cork') {
    items = [];
    for (let r = 0; r < 6; r++)
      for (let k = 0; k < 9; k++)
        items.push(<Rect key={r + '-' + k} x={10 + k * 20} y={10 + r * 17} width={20} height={17} fill="#D9B38C" stroke="#7A4E2A" strokeWidth="1.5" />);
  } else if (kind === 'animalcules') {
    items = (
      <>
        <Circle cx="100" cy="60" r="52" fill="#BFE3F5" stroke="#0369A1" strokeWidth="2" />
        <Ellipse cx="78" cy="48" rx="14" ry="7" fill="#F9A8D4" stroke="#BE185D" />
        <Ellipse cx="118" cy="72" rx="16" ry="7" fill="#4ADE80" stroke="#15803D" />
        <Line x1="134" y1="72" x2="146" y2="66" stroke="#15803D" strokeWidth="2" />
        <Circle cx="105" cy="42" r="6" fill="#FDE68A" stroke="#B45309" />
        <Circle cx="82" cy="78" r="8" fill="#DDD6FE" stroke="#6D28D9" />
        <Circle cx="130" cy="45" r="4" fill="#FDE68A" stroke="#B45309" />
      </>
    );
  } else if (kind === 'bacteria') {
    items = (
      <>
        <Rect x="30" y="25" width="36" height="12" rx="6" fill="#F59E0B" stroke="#92400E" />
        <Rect x="90" y="40" width="36" height="12" rx="6" fill="#F59E0B" stroke="#92400E" />
        <Rect x="140" y="20" width="36" height="12" rx="6" fill="#F59E0B" stroke="#92400E" />
        <Circle cx="45" cy="62" r="7" fill="#60A5FA" stroke="#1D4ED8" />
        <Circle cx="62" cy="70" r="7" fill="#60A5FA" stroke="#1D4ED8" />
        <Circle cx="150" cy="60" r="7" fill="#60A5FA" stroke="#1D4ED8" />
        <Path d="M30 98 q8 -14 16 0 t16 0 t16 0 t16 0 t16 0" stroke="#10B981" strokeWidth="3" fill="none" />
      </>
    );
  } else if (kind === 'plant') {
    items = [];
    for (let r = 0; r < 2; r++)
      for (let k = 0; k < 3; k++) {
        const x = 14 + k * 56, y = 10 + r * 52;
        items.push(
          <React.Fragment key={r + '-' + k}>
            <Rect x={x} y={y} width="52" height="46" rx="4" fill="#BBF7D0" stroke="#15803D" strokeWidth="2.5" />
            <Ellipse cx={x + 26} cy={y + 26} rx="14" ry="10" fill="#E0F2FE" />
            <Circle cx={x + 12} cy={y + 12} r="5" fill="#15803D" />
          </React.Fragment>
        );
      }
  } else if (kind === 'animal') {
    const cells = [[45, 40, 26], [110, 36, 22], [155, 78, 24], [80, 88, 20]];
    items = cells.map(([cx, cy, r], i) => (
      <React.Fragment key={i}>
        <Circle cx={cx} cy={cy} r={r} fill="#FBCFE8" stroke="#BE185D" strokeWidth="2" />
        <Circle cx={cx} cy={cy} r={r / 3} fill="#BE185D" />
      </React.Fragment>
    ));
  } else if (kind === 'division') {
    items = (
      <>
        <Circle cx="45" cy="60" r="30" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
        <Circle cx="45" cy="60" r="10" fill="#B45309" />
        <Line x1="85" y1="60" x2="112" y2="60" stroke={colors.sub} strokeWidth="3" />
        <Path d="M112 52 L124 60 L112 68 z" fill={colors.sub} />
        <Circle cx="158" cy="36" r="20" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
        <Circle cx="158" cy="36" r="7" fill="#B45309" />
        <Circle cx="158" cy="84" r="20" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
        <Circle cx="158" cy="84" r="7" fill="#B45309" />
      </>
    );
  } else if (kind === 'em') {
    items = (
      <>
        <Rect x="70" y="8" width="60" height="80" rx="8" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
        <Circle cx="100" cy="30" r="12" fill="#1E293B" />
        <Rect x="85" y="52" width="30" height="22" fill="#22D3EE" stroke="#0E7490" />
        <Rect x="50" y="92" width="100" height="14" rx="4" fill="#64748B" />
      </>
    );
  } else if (kind === 'rer') {
    items = [20, 52, 84].map((y, i) => (
      <React.Fragment key={i}>
        <Rect x="15" y={y} width="170" height="12" rx="6" fill="#34D399" stroke="#047857" />
        {[30, 55, 80, 105, 130, 155].map((x) => (
          <Circle key={x} cx={x} cy={y - 3} r="3" fill="#1E293B" />
        ))}
      </React.Fragment>
    ));
  }

  return (
    <View style={{ aspectRatio: 200 / 120, borderRadius: 10, overflow: 'hidden', backgroundColor: colors.accent }}>
      <Svg width="100%" height="100%" viewBox="0 0 200 120">{items}</Svg>
    </View>
  );
}

export default function TimelineExplorer({ spec }) {
  const { colors, settings } = useTheme();
  const fs = settings.fontScale;
  const [sci, setSci] = useState('all');
  const [disc, setDisc] = useState('all');
  const [per, setPer] = useState('all');
  const [selId, setSelId] = useState(null);

  const events = spec.events.filter(
    (e) => (sci === 'all' || e.sci === sci) && (disc === 'all' || e.disc === disc) && (per === 'all' || e.century === per)
  );
  const sel = events.find((e) => e.id === selId) || events[0];
  const profile = sel ? spec.profiles[sel.sci] : null;
  const filtered = sci !== 'all' || disc !== 'all' || per !== 'all';

  const Chip = ({ label, on, onPress }) => (
    <TouchableOpacity onPress={onPress}
      style={{ paddingVertical: 7, paddingHorizontal: 12, borderRadius: 18, marginRight: 8,
        backgroundColor: on ? colors.primary : colors.card, borderWidth: 1, borderColor: colors.border }}>
      <Text style={{ color: on ? '#fff' : colors.text, fontWeight: '600', fontSize: 13 * fs }}>{label}</Text>
    </TouchableOpacity>
  );

  const Row = ({ title, list, value, set }) => (
    <View style={{ marginBottom: 10 }}>
      <Text style={{ color: colors.sub, fontSize: 12 * fs, fontWeight: '700', marginBottom: 5 }}>{title}</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {list.map((o) => <Chip key={o.id} label={o.label} on={value === o.id} onPress={() => set(o.id)} />)}
      </ScrollView>
    </View>
  );

  return (
    <View>
      <Row title="SCIENTIST" list={SCIENTISTS} value={sci} set={setSci} />
      <Row title="DISCOVERY" list={DISCOVERIES} value={disc} set={setDisc} />
      <Row title="PERIOD" list={PERIODS} value={per} set={setPer} />

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <Text style={{ color: colors.sub, fontSize: 12 * fs }}>{events.length} event{events.length === 1 ? '' : 's'} shown</Text>
        {filtered && (
          <TouchableOpacity onPress={() => { setSci('all'); setDisc('all'); setPer('all'); }}>
            <Text style={{ color: colors.primary, fontWeight: '700', fontSize: 13 * fs }}>Clear filters</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Timeline */}
      <View style={{ borderLeftWidth: 2, borderLeftColor: colors.border, marginLeft: 8, paddingLeft: 14, marginBottom: 14 }}>
        {events.length === 0 && (
          <Text style={{ color: colors.sub, fontSize: 14 * fs, lineHeight: 20 * fs }}>
            No events match this combination. Try clearing a filter. Events of the 20th century (electron microscope, ribosomes) were made by later scientists, so they appear only when Scientist is set to All.
          </Text>
        )}
        {events.map((e) => {
          const on = sel && sel.id === e.id;
          return (
            <TouchableOpacity key={e.id} onPress={() => setSelId(e.id)}
              style={{ marginBottom: 10, padding: 10, borderRadius: 10,
                backgroundColor: on ? colors.accent : colors.card, borderWidth: 1, borderColor: on ? colors.primary : colors.border }}>
              <View style={{ position: 'absolute', left: -23, top: 14, width: 14, height: 14, borderRadius: 7,
                backgroundColor: on ? colors.primary : colors.border }} />
              <Text style={{ color: colors.primary, fontWeight: '800', fontSize: 14 * fs }}>{e.year}</Text>
              <Text style={{ color: colors.text, fontWeight: '700', fontSize: 15 * fs }}>{e.title}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Detail: illustration + discovery + profile */}
      {sel && (
        <View style={{ backgroundColor: colors.card, borderRadius: 14, padding: 12, borderWidth: 1, borderColor: colors.border }}>
          <Art kind={sel.art} />
          <Text style={{ color: colors.sub, fontSize: 12 * fs, marginTop: 10 }}>
            {sel.year} · {DISC_NAME[sel.disc]}
          </Text>
          <Text style={{ color: colors.text, fontWeight: '800', fontSize: 17 * fs, marginTop: 2 }}>{sel.title}</Text>
          <Text style={{ color: colors.text, fontSize: 14.5 * fs, lineHeight: 22 * fs, marginTop: 6 }}>{sel.text}</Text>
          <Text style={{ color: colors.primary, fontWeight: '700', fontSize: 13 * fs, marginTop: 10 }}>WHY IT MATTERED</Text>
          <Text style={{ color: colors.text, fontSize: 14.5 * fs, lineHeight: 22 * fs, marginTop: 2 }}>{sel.impact}</Text>

          {profile && (
            <View style={{ backgroundColor: colors.accent, borderRadius: 10, padding: 12, marginTop: 14 }}>
              <Text style={{ color: colors.sub, fontSize: 12 * fs, fontWeight: '700' }}>SCIENTIST PROFILE</Text>
              <Text style={{ color: colors.text, fontWeight: '800', fontSize: 16 * fs, marginTop: 2 }}>{profile.name}</Text>
              <Text style={{ color: colors.sub, fontSize: 13 * fs }}>{profile.years} · {profile.role}</Text>
              {profile.facts.map((f, i) => (
                <Text key={i} style={{ color: colors.text, fontSize: 14 * fs, lineHeight: 21 * fs, marginTop: 4 }}>• {f}</Text>
              ))}
            </View>
          )}
        </View>
      )}
    </View>
  );
}