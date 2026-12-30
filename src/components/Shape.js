import React from 'react';
import { Circle, Ellipse, Rect, Path } from 'react-native-svg';

// Draws one shape described as data, for exam drawings and the stage slider.
export default function Shape({ s }) {
  const paint = { fill: s.fill, stroke: s.stroke, strokeWidth: s.sw };
  if (s.type === 'ellipse') return <Ellipse cx={s.cx} cy={s.cy} rx={s.rx} ry={s.ry} {...paint} />;
  if (s.type === 'circle') return <Circle cx={s.cx} cy={s.cy} r={s.r} {...paint} />;
  if (s.type === 'rect') return <Rect x={s.x} y={s.y} width={s.w} height={s.h} rx={s.rx} {...paint} />;
  return <Path d={s.d} strokeLinecap="round" {...paint} />;
}
