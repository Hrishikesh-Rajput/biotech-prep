// Short revision notes and a labelled drawing for each Unit 4 topic.
// labels: (x, y) is the numbered marker, (tx, ty) is the part it points to.
import { mitosisStages, meiosisStages } from './stages';

const ci = (cx, cy, r, fill, stroke, sw = 2) => ({ type: 'circle', cx, cy, r, fill, stroke, sw });
const re = (x, y, w, h, rx, fill, stroke, sw = 2) => ({ type: 'rect', x, y, w, h, rx, fill, stroke, sw });
const pa = (d, stroke, sw = 2, fill = 'none') => ({ type: 'path', d, stroke, sw, fill });
const lb = (x, y, tx, ty, name, info) => ({ x, y, tx, ty, name, info });
const draw = (title, shapes, labels, height = 200) => ({ title, width: 320, height, shapes, labels });
const stageShapes = (spec, name) => spec.stages.find((s) => s.name === name).shapes;

export default {
  'cb-cycle': {
    notes: ['Draw the cycle as a circle with G1, S, G2 and M, and G0 branching from G1.', 'Interphase = G1 + S + G2.', 'M phase = mitosis + cytokinesis.'],
    drawing: draw('The cell cycle', [
      pa('M160 30 A70 70 0 0 1 229 112', '#1D4ED8', 24), pa('M229 112 A70 70 0 0 1 125 161', '#047857', 24),
      pa('M125 161 A70 70 0 0 1 99 65', '#B45309', 24), pa('M99 65 A70 70 0 0 1 160 30', '#B91C1C', 24),
      pa('M205 46 q40 -26 62 -6', '#475569', 3), ci(280, 42, 14, '#E2E8F0', '#475569'),
    ], [
      lb(295, 110, 225, 75, 'G1', 'Growth.'), lb(250, 185, 188, 164, 'S', 'DNA synthesis.'),
      lb(30, 140, 93, 120, 'G2', 'Preparation for division.'), lb(60, 25, 122, 42, 'M', 'Mitosis and cytokinesis.'),
      lb(285, 80, 280, 50, 'G0', 'Resting cells that have left the cycle.'),
    ]),
  },
  'cb-phases': {
    notes: ['Graph DNA content against time: flat at 2C in G1, rising in S, flat at 4C in G2 and M, then back to 2C.', 'In S phase chromatids double; chromosome number does not.', 'Durations vary between cell types.'],
    drawing: draw('DNA content during one cycle', [
      pa('M40 20 V170 H305', '#334155', 2.5),
      pa('M40 130 H120 L185 60 H265 V130 H305', '#7C3AED', 4),
      pa('M120 170 v-6 M185 170 v-6 M235 170 v-6 M265 170 v-6', '#334155', 2),
    ], [
      lb(18, 130, 40, 130, '2C level', 'DNA content of a diploid G1 cell.'), lb(18, 60, 40, 60, '4C level', 'After replication.'),
      lb(80, 188, 80, 133, 'G1', 'DNA stays at 2C.'), lb(152, 188, 152, 96, 'S', 'DNA content rises.'),
      lb(210, 188, 210, 63, 'G2', 'Stays at 4C.'), lb(250, 188, 250, 63, 'M', 'Still 4C until the cell divides.'),
    ]),
  },
  'cb-checkpoints': {
    notes: ['Name three checkpoints and what each checks.', 'Write the cyclin-CDK pair for each stage.', 'Explain p53 and p21 in DNA damage.'],
    drawing: draw('Cyclin levels through the cycle', [
      pa('M30 20 V165 H305', '#334155', 2.5),
      pa('M32 130 C50 80 75 75 105 90 S200 110 300 100', '#1D4ED8', 4),
      pa('M75 160 C100 150 110 50 128 55 S150 160 170 160', '#047857', 4),
      pa('M105 160 C150 140 180 70 215 70 S245 160 260 160', '#B45309', 4),
      pa('M150 160 C200 155 230 30 260 35 S270 160 280 162', '#B91C1C', 4),
    ], [
      lb(55, 45, 60, 87, 'Cyclin D', 'Rises with growth signals and stays fairly steady.'), lb(130, 25, 127, 55, 'Cyclin E', 'Peaks at the G1 to S change.'),
      lb(195, 40, 205, 71, 'Cyclin A', 'Needed in S and G2.'), lb(300, 40, 265, 40, 'Cyclin B', 'Peaks at mitosis, then is destroyed.'),
      lb(160, 188, 160, 165, 'Time', 'One cell cycle from left to right.'),
    ]),
  },
  'cb-mitosis': {
    notes: ['Draw all four stages; metaphase and anaphase are the most asked.', 'Label spindle fibres, centromere, chromatids and poles.', 'State the significance: growth, repair, constant chromosome number.'],
    drawing: draw('Metaphase (2n = 4)', stageShapes(mitosisStages, 'Metaphase'), [
      lb(40, 30, 85, 62, 'Spindle fibre', 'Microtubules from a pole.'), lb(285, 30, 166, 30, 'Sister chromatid', 'One of two identical copies.'),
      lb(285, 180, 160, 120, 'Centromere', 'Where the chromatids are joined.'), lb(15, 140, 30, 100, 'Spindle pole', 'Has the centrosome in animal cells.'),
      lb(105, 190, 160, 175, 'Equator', 'The metaphase plate.'),
    ]),
  },
  'cb-meiosis': {
    notes: ['Order of prophase I: leptotene, zygotene, pachytene, diplotene, diakinesis.', 'Crossing over: between non-sister chromatids in pachytene.', 'Significance: constant chromosome number across generations and variation.'],
    drawing: draw('Prophase I with crossing over', stageShapes(meiosisStages, 'Prophase I'), [
      lb(40, 40, 139, 67, 'Homologous pair', 'One chromosome from each parent, side by side.'), lb(285, 40, 165, 96, 'Exchanged segment', 'Result of crossing over.'),
      lb(285, 160, 176, 134, 'Sister chromatids', 'Identical copies before exchange.'), lb(35, 165, 108, 140, 'Nuclear envelope', 'Breaks down at the end of prophase I.'),
    ]),
  },
  'cb-mit-mei': {
    notes: ['Answer as a two-column table: site, divisions, products, chromosome number, pairing, crossing over, significance.', 'Always end with the significance of each.'],
    drawing: draw('Products compared', [
      ci(75, 35, 22, '#DBEAFE', '#1D4ED8'), pa('M62 58 L45 88 M88 58 L105 88', '#334155'),
      ci(45, 110, 18, '#DBEAFE', '#1D4ED8'), ci(105, 110, 18, '#DBEAFE', '#1D4ED8'),
      ci(240, 35, 22, '#EDE9FE', '#6D28D9'), pa('M227 58 L210 88 M253 58 L270 88', '#334155'),
      ci(210, 105, 15, '#EDE9FE', '#6D28D9'), ci(270, 105, 15, '#EDE9FE', '#6D28D9'),
      pa('M205 122 L190 152 M215 122 L225 152 M265 122 L255 152 M275 122 L292 152', '#334155'),
      ...[188, 226, 254, 294].map((x) => ci(x, 168, 12, '#EDE9FE', '#6D28D9')),
    ], [
      lb(20, 30, 53, 35, 'Parent (2n)', 'Starts mitosis.'), lb(75, 160, 75, 115, 'Two 2n cells', 'Products of mitosis.'),
      lb(305, 30, 262, 35, 'Parent (2n)', 'Starts meiosis.'), lb(155, 105, 195, 105, 'After meiosis I', 'Two haploid cells with duplicated chromosomes.'),
      lb(150, 168, 176, 168, 'Four n cells', 'Products of meiosis II.'),
    ]),
  },
  'cb-apoptosis': {
    notes: ['Compare with necrosis: shrinkage against swelling, intact against ruptured membrane, no inflammation against inflammation.', 'Name both pathways and their initiator caspases.', 'Give two examples from development or immunity.'],
    drawing: draw('Stages of apoptosis', [
      ci(50, 90, 38, '#DCFCE7', '#15803D'), ci(50, 90, 14, '#A78BFA', '#6D28D9'),
      pa('M135 62 q18 -10 24 8 q22 2 12 22 q10 22 -16 24 q-12 18 -28 2 q-24 2 -16 -20 q-12 -20 12 -22 q-2 -18 12 -14 Z', '#B45309', 2.5, '#FEF3C7'),
      ci(132, 84, 7, '#6D28D9', '#4C1D95'), ci(152, 98, 6, '#6D28D9', '#4C1D95'),
      ...[[235, 62], [262, 88], [232, 108], [268, 128]].map(([x, y]) => ci(x, y, 13, '#FEE2E2', '#B91C1C')),
      ...[[235, 62], [232, 108]].map(([x, y]) => ci(x, y, 5, '#6D28D9', '#4C1D95')),
      pa('M95 90 h18 l-6 -5 m6 5 l-6 5 M190 90 h18 l-6 -5 m6 5 l-6 5', '#334155'),
    ], [
      lb(30, 25, 38, 55, 'Healthy cell', 'Intact nucleus.'), lb(50, 170, 46, 98, 'Nucleus', 'Condenses when apoptosis starts.'),
      lb(150, 25, 148, 62, 'Blebbing', 'The membrane bulges as the cell shrinks.'), lb(150, 170, 152, 100, 'Condensed chromatin', 'Dense fragments.'),
      lb(295, 170, 270, 132, 'Apoptotic body', 'Membrane-wrapped piece for phagocytes.'),
    ]),
  },
  'cb-cancer': {
    notes: ['Define benign, malignant and metastasis.', 'Explain oncogenes and tumour suppressor genes with one example each.', 'List hallmarks: growth without signals, escaping apoptosis, unlimited division, angiogenesis, invasion.'],
    drawing: draw('From normal tissue to spread', [
      ...[20, 52, 84].map((x) => re(x, 60, 30, 36, 6, '#DCFCE7', '#15803D')),
      ...[[140, 74], [162, 66], [183, 80], [150, 96], [172, 100], [196, 62], [190, 104]].map(([x, y]) => ci(x, y, 14, '#FECACA', '#B91C1C')),
      pa('M10 100 H215', '#475569', 4), ci(178, 122, 9, '#FECACA', '#B91C1C'), ci(205, 140, 9, '#FECACA', '#B91C1C'),
      re(130, 148, 180, 26, 12, '#FEE2E2', '#DC2626'), ci(245, 161, 8, '#FECACA', '#B91C1C'),
      pa('M255 148 q10 -40 -36 -62', '#DC2626', 4),
    ], [
      lb(30, 25, 50, 60, 'Normal cells', 'One orderly layer.'), lb(150, 25, 162, 56, 'Tumour', 'Piled-up dividing cells.'),
      lb(60, 140, 90, 100, 'Basement membrane', 'Crossing it marks invasion.'), lb(295, 70, 248, 110, 'New blood vessel', 'Angiogenesis feeds the tumour.'),
      lb(295, 190, 252, 164, 'Travelling cell', 'Metastasis through the blood.'),
    ]),
  },
};
