import React from 'react';
import Svg, { Path, Circle } from 'react-native-svg';

const PATHS = {
  search: ['M15.5 15.5 L21 21'],
  book: ['M12 6 C9 4 6 4 3 5 V19 C6 18 9 18 12 20 C15 18 18 18 21 19 V5 C18 4 15 4 12 6 Z', 'M12 6 V20'],
  bookmark: ['M6 3 H18 V21 L12 16.5 L6 21 Z'],
  settings: ['M4 7 H11 M17 7 H20 M4 17 H7 M13 17 H20'],
  star: ['M12 3 L14.7 8.8 L21 9.6 L16.4 14 L17.6 20.3 L12 17.2 L6.4 20.3 L7.6 14 L3 9.6 L9.3 8.8 Z'],
  check: ['M5 12.5 L10 17.5 L19 7'],
  user: ['M4 21 C4 16 8 14 12 14 C16 14 20 16 20 21'],
};
const DOTS = { user: [[12, 7.5, 4]], search: [[10.5, 10.5, 6.5]], settings: [[14, 7, 3], [10, 17, 3]] };

export default function Icon({ name, size = 24, color, filled }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {PATHS[name].map((d) => (
        <Path key={d} d={d} stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill={filled ? color : 'none'} />
      ))}
      {(DOTS[name] || []).map(([cx, cy, r]) => <Circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} stroke={color} strokeWidth="2" fill="none" />)}
    </Svg>
  );
}
