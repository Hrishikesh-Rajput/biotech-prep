import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Svg, { Rect, Circle, Line, G, Defs, Marker, Path, Text as SvgText, TSpan } from 'react-native-svg';
import { useTheme } from '../theme';

const box = (n) =>
  n.type === 'circle'
    ? { cx: n.x, cy: n.y, hw: n.r, hh: n.r }
    : { cx: n.x + n.w / 2, cy: n.y + n.h / 2, hw: n.w / 2, hh: n.h / 2 };

const clip = (b, dx, dy) => {
  const t = Math.min(b.hw / Math.abs(dx || 1e-6), b.hh / Math.abs(dy || 1e-6));
  return { x: b.cx + dx * t, y: b.cy + dy * t };
};

const Btn = ({ label, onPress, colors }) => (
  <TouchableOpacity onPress={onPress} style={{ paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8, backgroundColor: colors.accent }}>
    <Text style={{ color: colors.primary, fontWeight: '700', fontSize: 16 }}>{label}</Text>
  </TouchableOpacity>
);

export default function DynamicDiagram({ spec }) {
  const { colors, settings } = useTheme();
  const fs = settings.fontScale;
  const [step, setStep] = useState(null);
  const [picked, setPicked] = useState(null);
  const [playing, setPlaying] = useState(false);
  const steps = spec.steps || [];
  const byId = Object.fromEntries(spec.nodes.map((n) => [n.id, n]));

  useEffect(() => {
    if (!playing || !steps.length) return;
    const t = setInterval(() => setStep((s) => (s === null ? 0 : (s + 1) % steps.length)), 2500);
    return () => clearInterval(t);
  }, [playing, steps.length]);

  const active = step !== null ? new Set(steps[step].highlight) : picked ? new Set([picked]) : null;
  const dim = (id) => (active && !active.has(id) ? 0.25 : 1);

  const go = (d) => {
    setPlaying(false);
    setPicked(null);
    setStep((s) => {
      if (s === null) return d > 0 ? 0 : steps.length - 1;
      return Math.max(0, Math.min(steps.length - 1, s + d));
    });
  };

  let cardTitle = 'Tap any box, or press ▶ to play the steps';
  let cardText = '';
  if (step !== null) { cardTitle = steps[step].title; cardText = steps[step].text; }
  else if (picked) { cardTitle = byId[picked].label.replace('\n', ' '); cardText = byId[picked].info || ''; }

  return (
    <View style={{ backgroundColor: colors.card, borderRadius: 14, padding: 12, borderWidth: 1, borderColor: colors.border }}>
      <View style={{ aspectRatio: spec.width / spec.height }}>
        <Svg width="100%" height="100%" viewBox={`0 0 ${spec.width} ${spec.height}`}>
          <Defs>
            <Marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <Path d="M0,0 L8,4 L0,8 z" fill={colors.sub} />
            </Marker>
          </Defs>

          {(spec.edges || []).map((e, i) => {
            const a = box(byId[e.from]);
            const b = box(byId[e.to]);
            const dx = b.cx - a.cx;
            const dy = b.cy - a.cy;
            const p1 = clip(a, dx, dy);
            const p2 = clip(b, -dx, -dy);
            return (
              <Line key={i} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y}
                stroke={colors.sub} strokeWidth="2" markerEnd="url(#arrow)" opacity={dim(e.to)} />
            );
          })}

          {spec.nodes.map((n) => {
            const b = box(n);
            const lines = n.label.split('\n');
            return (
              <G key={n.id} opacity={dim(n.id)}
                onPress={() => { setPlaying(false); setStep(null); setPicked(n.id); }}>
                {n.type === 'circle' ? (
                  <Circle cx={n.x} cy={n.y} r={n.r} fill={n.color || '#3B82F6'} />
                ) : (
                  <Rect x={n.x} y={n.y} width={n.w} height={n.h} rx="10" fill={n.color || '#3B82F6'} />
                )}
                <SvgText x={b.cx} y={b.cy - (lines.length - 1) * 7 + 4} fill="#fff"
                  fontSize="11" fontWeight="bold" textAnchor="middle">
                  {lines.map((l, i) => (
                    <TSpan key={i} x={b.cx} dy={i === 0 ? 0 : 14}>{l}</TSpan>
                  ))}
                </SvgText>
              </G>
            );
          })}
        </Svg>
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 10, marginVertical: 10 }}>
        <Btn colors={colors} label="◀" onPress={() => go(-1)} />
        <Btn colors={colors} label={playing ? '⏸' : '▶'} onPress={() => { setPicked(null); setPlaying((p) => !p); }} />
        <Btn colors={colors} label="▶|" onPress={() => go(1)} />
        <Btn colors={colors} label="↺" onPress={() => { setPlaying(false); setStep(null); setPicked(null); }} />
      </View>

      <View style={{ backgroundColor: colors.accent, borderRadius: 10, padding: 10 }}>
        <Text style={{ color: colors.text, fontWeight: '700', fontSize: 15 * fs }}>{cardTitle}</Text>
        {!!cardText && cardText.split('\n').map((line, i) => {
          const head = line.match(/^(What it is|What happens|How|Example|Exam line): /);
          return (
            <Text key={i} style={{ color: colors.text, marginTop: 4, fontSize: 14 * fs, lineHeight: 20 * fs }}>
              {head && <Text style={{ fontWeight: '700' }}>{head[0]}</Text>}
              {head ? line.slice(head[0].length) : line}
            </Text>
          );
        })}
      </View>
    </View>
  );
}