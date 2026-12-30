// Small helpers for the exam drawings and stage drawings.
// labels: (x, y) is the numbered marker, (tx, ty) is the part it points to.
export const el = (cx, cy, rx, ry, fill, stroke, sw = 2) => ({ type: 'ellipse', cx, cy, rx, ry, fill, stroke, sw });
export const ci = (cx, cy, r, fill, stroke, sw = 2) => ({ type: 'circle', cx, cy, r, fill, stroke, sw });
export const re = (x, y, w, h, rx, fill, stroke, sw = 2) => ({ type: 'rect', x, y, w, h, rx, fill, stroke, sw });
export const pa = (d, stroke, sw = 2, fill = 'none') => ({ type: 'path', d, stroke, sw, fill });
export const arrow = (x1, y, x2) => pa(`M${x1} ${y} H${x2} l-6 -5 m6 5 l-6 5`, '#334155', 2.5);
export const down = (x, y1, y2) => pa(`M${x} ${y1} V${y2} l-5 -6 m5 6 l5 -6`, '#334155', 2.5);
// A wavy strand from x with n waves.
export const wave = (x, y, n, color, sw = 3) => pa(`M${x} ${y} q10 -12 20 0${' t20 0'.repeat(n - 1)}`, color, sw);
// Vertical rungs between two strands.
export const rungs = (x, y1, y2, n, gap, color = '#94A3B8') =>
  pa(Array.from({ length: n }, (_, i) => `M${x + i * gap} ${y1} V${y2}`).join(' '), color, 2);
export const note = (notes, title, shapes, labels) => ({
  notes,
  drawing: { title, width: 320, height: 200, shapes, labels: labels.map(([x, y, tx, ty, name, info]) => ({ x, y, tx, ty, name, info })) },
});
export const C = {
  red: '#B91C1C', blue: '#1D4ED8', green: '#15803D', amber: '#B45309', violet: '#6D28D9', grey: '#334155',
  lred: '#FEE2E2', lblue: '#DBEAFE', lgreen: '#DCFCE7', lamber: '#FEF3C7', lviolet: '#EDE9FE', cream: '#FEFCE8',
};
