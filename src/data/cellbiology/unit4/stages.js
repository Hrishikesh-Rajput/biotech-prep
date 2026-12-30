// Drawings for the mitosis and meiosis stage slider. The cell shown has two chromosome pairs (2n = 4).
// Red and blue are the two parents; long and short are the two pairs.
const RED = '#DC2626';
const BLUE = '#2563EB';
const path = (d, stroke, sw = 4) => ({ type: 'path', d, stroke, sw, fill: 'none' });
const cell = (cx, cy, rx, ry) => ({ type: 'ellipse', cx, cy, rx, ry, fill: '#FEFCE8', stroke: '#A16207', sw: 2 });
const nucleus = (cx, cy, r) => ({ type: 'ellipse', cx, cy, rx: r, ry: r, fill: '#EDE9FE', stroke: '#6D28D9', sw: 1.5 });
// Duplicated chromosome: two sister chromatids joined at the middle.
const x2 = (cx, cy, h, color) => path(`M${cx - 6} ${cy - h} L${cx + 6} ${cy + h} M${cx + 6} ${cy - h} L${cx - 6} ${cy + h}`, color);
// A duplicated chromosome after crossing over: one arm tip carries the other colour.
const crossed = (cx, cy, h, own, other) => [
  x2(cx, cy, h, own),
  path(`M${cx + 6} ${cy + h} l-2.5 ${-h / 2.5}`, other),
];
// Single chromosome.
const one = (cx, cy, h, color) => path(`M${cx} ${cy - h} q5 ${h} 0 ${2 * h}`, color);
// The swapped tip that one chromatid of each long pair keeps after crossing over.
const tip = (cx, cy, h, other) => path(`M${cx} ${cy + h} q2 -3 2.5 ${-h / 2.5}`, other);
const spindle = (lx, rx, cy, ys) => ys.map((y) => path(`M${lx} ${cy} Q${(lx + rx) / 2} ${2 * y - cy} ${rx} ${cy}`, '#94A3B8', 1));
const BIG = cell(160, 100, 140, 90);
const stage = (name, shapes, text) => ({ name, shapes, text });

export const mitosisStages = {
  type: 'stageSlider',
  title: 'Mitosis stage slider',
  stages: [
    stage('Interphase', [BIG, nucleus(160, 100, 55), path('M125 90 q20 -30 35 0 t35 0', RED, 2), path('M128 118 q18 -24 32 0 t32 0', BLUE, 2)],
      'DNA has been copied but is loose, so separate chromosomes cannot be seen.'),
    stage('Prophase', [BIG, nucleus(160, 100, 62), x2(135, 80, 22, RED), x2(180, 82, 22, BLUE), x2(140, 130, 13, RED), x2(188, 126, 13, BLUE)],
      'Chromosomes condense; each has two sister chromatids. The spindle starts to form.'),
    stage('Metaphase', [BIG, ...spindle(30, 290, 100, [40, 75, 125, 160]), x2(160, 45, 18, RED), x2(160, 88, 11, RED), x2(160, 120, 18, BLUE), x2(160, 160, 11, BLUE)],
      'All four chromosomes line up at the equator, attached to fibres from both poles.'),
    stage('Anaphase', [BIG, ...spindle(30, 290, 100, [40, 75, 125, 160]), ...[95, 225].flatMap((x) => [one(x, 52, 16, RED), one(x, 90, 10, RED), one(x, 122, 16, BLUE), one(x, 156, 10, BLUE)])],
      'Sister chromatids separate and move to opposite poles.'),
    stage('Telophase', [BIG, nucleus(85, 100, 45), nucleus(235, 100, 45), ...[85, 235].flatMap((x) => [one(x - 18, 90, 16, RED), one(x + 14, 85, 10, RED), one(x - 8, 115, 16, BLUE), one(x + 20, 115, 10, BLUE)])],
      'A nuclear envelope forms around each set of chromosomes.'),
    stage('Cytokinesis', [cell(85, 100, 72, 70), cell(235, 100, 72, 70), nucleus(85, 100, 36), nucleus(235, 100, 36)],
      'The cytoplasm divides, giving two identical cells with 2n = 4.'),
  ],
};

export const meiosisStages = {
  type: 'stageSlider',
  title: 'Meiosis stage slider',
  stages: [
    stage('Prophase I', [BIG, nucleus(160, 100, 66), ...crossed(142, 82, 22, RED, BLUE), ...crossed(158, 82, 22, BLUE, RED), x2(150, 130, 13, RED), x2(170, 130, 13, BLUE)],
      'Homologous chromosomes pair up and exchange segments (crossing over).'),
    stage('Metaphase I', [BIG, ...spindle(30, 290, 100, [60, 140]), ...crossed(146, 65, 20, RED, BLUE), ...crossed(174, 65, 20, BLUE, RED), x2(146, 140, 13, RED), x2(174, 140, 13, BLUE)],
      'Pairs of homologues line up at the equator, not single chromosomes.'),
    stage('Anaphase I', [BIG, ...spindle(30, 290, 100, [60, 140]), ...crossed(90, 65, 20, RED, BLUE), ...crossed(230, 65, 20, BLUE, RED), x2(90, 140, 13, RED), x2(230, 140, 13, BLUE)],
      'Homologues move apart. Sister chromatids stay joined.'),
    stage('Telophase I', [cell(85, 100, 72, 70), cell(235, 100, 72, 70), ...crossed(85, 85, 20, RED, BLUE), x2(85, 128, 13, RED), ...crossed(235, 85, 20, BLUE, RED), x2(235, 128, 13, BLUE)],
      'Two cells form, each with one chromosome of every pair. Each is now haploid.'),
    stage('Prophase II', [cell(85, 100, 72, 70), cell(235, 100, 72, 70), ...crossed(70, 90, 20, RED, BLUE), x2(105, 118, 13, RED), ...crossed(220, 90, 20, BLUE, RED), x2(255, 118, 13, BLUE)],
      'A new spindle forms in each cell. DNA is not copied again.'),
    stage('Metaphase II', [cell(85, 100, 72, 70), cell(235, 100, 72, 70), ...[85, 235].flatMap((x) => spindle(x - 62, x + 62, 100, [70, 130])), ...crossed(85, 76, 20, RED, BLUE), x2(85, 126, 13, RED), ...crossed(235, 76, 20, BLUE, RED), x2(235, 126, 13, BLUE)],
      'Chromosomes line up singly at the equator of each cell.'),
    stage('Anaphase II', [cell(85, 100, 72, 70), cell(235, 100, 72, 70), ...[85, 235].flatMap((x, i) => [one(x - 32, 76, 16, i ? BLUE : RED), one(x + 32, 76, 16, i ? BLUE : RED), one(x - 32, 126, 10, i ? BLUE : RED), one(x + 32, 126, 10, i ? BLUE : RED), tip(x + 32, 76, 16, i ? RED : BLUE)])],
      'Sister chromatids finally separate.'),
    stage('Telophase II', [45, 125, 195, 275].flatMap((x, i) => [cell(x, 100, 37, 48), one(x - 9, 100, 16, i < 2 ? RED : BLUE), one(x + 11, 100, 10, i < 2 ? RED : BLUE),
      ...(i === 1 || i === 2 ? [tip(x - 9, 100, 16, i < 2 ? BLUE : RED)] : [])]),
      'Four haploid cells, each with two chromosomes (n = 2).'),
  ],
};
