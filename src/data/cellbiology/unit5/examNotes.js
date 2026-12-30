// Short revision notes and a labelled drawing for each Unit 5 topic.
// labels: (x, y) is the numbered marker, (tx, ty) is the part it points to.
const el = (cx, cy, rx, ry, fill, stroke, sw = 2) => ({ type: 'ellipse', cx, cy, rx, ry, fill, stroke, sw });
const ci = (cx, cy, r, fill, stroke, sw = 2) => ({ type: 'circle', cx, cy, r, fill, stroke, sw });
const re = (x, y, w, h, rx, fill, stroke, sw = 2) => ({ type: 'rect', x, y, w, h, rx, fill, stroke, sw });
const pa = (d, stroke, sw = 2, fill = 'none') => ({ type: 'path', d, stroke, sw, fill });
const lb = (x, y, tx, ty, name, info) => ({ x, y, tx, ty, name, info });
const draw = (title, shapes, labels, height = 200) => ({ title, width: 320, height, shapes, labels });
const arrow = (x1, y1, x2) => pa(`M${x1} ${y1} H${x2} l-6 -5 m6 5 l-6 5`, '#334155', 2.5);
// A row of four boxes joined by arrows, for process sketches.
const chain = (colors) => colors.flatMap(([fill, stroke], i) => [re(12 + i * 80, 80, 56, 44, 8, fill, stroke), ...(i < 3 ? [arrow(70 + i * 80, 102, 90 + i * 80)] : [])]);
const FOUR = [['#FEE2E2', '#B91C1C'], ['#FEF3C7', '#B45309'], ['#DCFCE7', '#15803D'], ['#DBEAFE', '#1D4ED8']];
const chainLabels = (items) => items.map(([name, info], i) => lb(40 + i * 80, i % 2 ? 165 : 40, 40 + i * 80, i % 2 ? 124 : 80, name, info));

export default {
  'cb-replication': {
    notes: ['Draw the fork and mark 5\' and 3\' ends on every strand.', 'Name enzymes in order: helicase, primase, polymerase, ligase.', 'Explain semi-conservative replication with Meselson and Stahl.'],
    drawing: draw('Replication fork', [
      pa('M20 100 H120 L290 40', '#1D4ED8', 5), pa('M20 108 H120 L290 168', '#1D4ED8', 5),
      pa('M150 100 L285 52', '#DC2626', 4), pa('M160 127 L195 140 M215 147 L250 159 M268 165 L285 170', '#DC2626', 4),
      ci(122, 104, 18, '#FDE68A', '#B45309'),
    ], [
      lb(40, 40, 122, 90, 'Helicase', 'Unwinds the double helix.'), lb(30, 165, 60, 108, 'Parental DNA', 'The original double strand.'),
      lb(185, 30, 215, 77, 'Leading strand', 'Made continuously.'), lb(150, 180, 232, 153, 'Okazaki fragment', 'A piece of the lagging strand.'),
      lb(305, 110, 260, 57, 'New DNA', 'Built 5\' to 3\'.'),
    ]),
  },
  'cb-expression': {
    notes: ['Write the central dogma first.', 'Show where each step happens in a eukaryote.', 'Give start and stop codons.'],
    drawing: draw('Central dogma in a eukaryotic cell', [
      el(160, 100, 150, 88, '#FEFCE8', '#A16207'), ci(95, 100, 58, '#EDE9FE', '#6D28D9'),
      pa('M60 78 q12 -16 24 0 t24 0 t24 0 M60 86 q12 16 24 0 t24 0 t24 0', '#1D4ED8', 2.5),
      pa('M70 122 q12 -10 24 0 t24 0', '#DC2626', 3), pa('M160 122 H185 l-6 -5 m6 5 l-6 5', '#334155'),
      pa('M195 125 q14 -10 28 0 t28 0 t28 0', '#DC2626', 3), el(230, 112, 20, 13, '#BFDBFE', '#1D4ED8'), el(230, 133, 17, 7, '#93C5FD', '#1D4ED8'),
      pa('M230 99 q-12 -18 8 -26 t10 -20', '#15803D', 3.5),
    ], [
      lb(20, 25, 62, 80, 'DNA', 'In the nucleus.'), lb(30, 180, 80, 122, 'mRNA', 'Made by transcription.'),
      lb(170, 180, 172, 123, 'Export', 'Through a nuclear pore.'), lb(300, 160, 245, 115, 'Ribosome', 'Site of translation.'),
      lb(295, 25, 248, 55, 'Polypeptide', 'The new protein.'),
    ]),
  },
  'cb-sorting': {
    notes: ['Split the answer into co-translational and post-translational routes.', 'Name one signal for each destination.'],
    drawing: draw('Sorting routes from the ribosome', [
      el(40, 100, 24, 18, '#BFDBFE', '#1D4ED8'), pa('M62 90 L110 55 M62 110 L110 150', '#334155'),
      re(112, 35, 60, 36, 16, '#A7F3D0', '#047857'), arrow(176, 53, 196), ...[0, 1, 2].map((i) => pa(`M200 ${42 + i * 11} q25 12 50 0`, '#F59E0B', 5)), arrow(256, 53, 276), ci(294, 53, 14, '#FEE2E2', '#B91C1C'),
      ci(145, 150, 26, '#EDE9FE', '#6D28D9'), el(230, 150, 32, 18, '#FBCFE8', '#BE185D'),
    ], [
      lb(30, 45, 40, 84, 'Ribosome', 'Synthesis starts here.'), lb(100, 14, 135, 36, 'Rough ER', 'Entry during synthesis.'),
      lb(225, 14, 225, 42, 'Golgi', 'Modifies and sorts.'), lb(295, 100, 294, 66, 'Lysosome or outside', 'Final destinations.'),
      lb(100, 190, 130, 168, 'Nucleus', 'Uses a nuclear localisation signal.'), lb(290, 185, 252, 160, 'Mitochondrion', 'Uses an N-terminal signal.'),
    ]),
  },
  'cb-trafficking': {
    notes: ['Write the four steps: budding, movement, tethering, fusion.', 'Match coats and motors to directions.'],
    drawing: draw('A vesicle on a microtubule', [
      pa('M15 135 H305', '#1D4ED8', 10), ci(150, 65, 30, '#FEF3C7', '#B45309', 3), ...[[140, 58], [160, 72], [150, 80]].map(([x, y]) => ci(x, y, 4, '#15803D', '#15803D', 0)),
      pa('M150 96 L150 112 L135 130 M150 112 L167 130', '#B91C1C', 4), pa('M150 35 l-6 -10 m6 10 l6 -10', '#6D28D9', 3),
      pa('M290 20 Q265 70 290 120', '#047857', 7), arrow(195, 65, 250),
    ], [
      lb(40, 40, 125, 55, 'Vesicle', 'Carries cargo.'), lb(60, 95, 145, 80, 'Cargo', 'Proteins or lipids.'),
      lb(200, 175, 165, 128, 'Motor protein', 'Walks using ATP.'), lb(60, 175, 60, 137, 'Microtubule', 'The track.'),
      lb(105, 14, 146, 29, 'SNARE', 'Needed for fusion.'), lb(245, 20, 281, 50, 'Target membrane', 'Where the cargo is delivered.'),
    ]),
  },
  'cb-respiration': {
    notes: ['Give location, inputs and outputs for each stage.', 'State the ATP total your textbook uses.'],
    drawing: draw('Where respiration happens', [
      re(10, 20, 300, 160, 24, '#FEFCE8', '#A16207'), el(215, 100, 82, 62, '#FCE7F3', '#BE185D', 3), el(215, 100, 62, 44, '#FBCFE8', '#9D174D'),
      ci(45, 75, 16, '#DBEAFE', '#1D4ED8'), arrow(64, 92, 90), ci(108, 92, 11, '#EDE9FE', '#6D28D9'), arrow(122, 92, 180),
      ci(210, 100, 20, 'none', '#B45309', 4),
    ], [
      lb(30, 40, 45, 60, 'Glucose', 'Six carbons.'), lb(75, 160, 75, 93, 'Glycolysis', 'In the cytosol.'),
      lb(120, 45, 108, 81, 'Pyruvate', 'Three carbons.'), lb(150, 160, 210, 120, 'Krebs cycle', 'In the matrix.'),
      lb(295, 30, 262, 72, 'Electron transport chain', 'On the inner membrane.'),
    ]),
  },
  'cb-photosynthesis': {
    notes: ['Write the balanced equation.', 'Show the two stages side by side with their products.'],
    drawing: draw('Two stages in a chloroplast', [
      el(160, 100, 145, 82, '#DCFCE7', '#15803D', 3), ...[0, 1, 2, 3].map((i) => re(65, 72 + i * 15, 56, 11, 5, '#22C55E', '#166534', 1)),
      ci(220, 100, 34, 'none', '#B45309', 5), pa('M20 20 L60 62 l-1 -10 m1 10 l-10 -1', '#F59E0B', 3.5),
      arrow(128, 90, 180), pa('M182 118 H132 l7 -5 m-7 5 l7 5', '#334155', 2.5),
    ], [
      lb(70, 14, 42, 42, 'Light', 'Energy source.'), lb(50, 165, 80, 128, 'Thylakoids', 'Light reactions; O2 released.'),
      lb(155, 45, 152, 90, 'ATP and NADPH', 'Carry energy to the stroma.'), lb(285, 40, 244, 76, 'Calvin cycle', 'Fixes CO2 in the stroma.'),
      lb(280, 175, 240, 148, 'Stroma', 'Fluid around the thylakoids.'),
    ]),
  },
  'cb-stem': {
    notes: ['Arrange potency from highest to lowest with an example of each.', 'Define self-renewal.'],
    drawing: draw('Self-renewal and differentiation', [
      ci(70, 100, 30, '#DCFCE7', '#15803D'), ci(70, 100, 11, '#A78BFA', '#6D28D9'), pa('M52 74 q-26 -40 22 -36 t8 30 l8 -8 m-8 8 l-6 -10', '#B45309', 2.5),
      pa('M104 90 L190 45 M106 100 H190 M104 110 L190 160', '#334155'),
      ci(220, 40, 22, '#FEE2E2', '#B91C1C'), pa('M200 100 h50 M212 100 l-10 -18 m24 18 l10 -18 m-20 18 l-6 20 m20 -20 l14 14', '#1D4ED8', 3), ci(225, 100, 9, '#DBEAFE', '#1D4ED8'), el(230, 163, 40, 13, '#FBCFE8', '#BE185D'),
    ], [
      lb(25, 160, 58, 124, 'Stem cell', 'Unspecialised.'), lb(30, 25, 55, 45, 'Self-renewal', 'Makes more stem cells.'),
      lb(285, 25, 242, 38, 'Red blood cell', 'Carries oxygen.'), lb(295, 100, 250, 100, 'Nerve cell', 'Sends signals.'),
      lb(295, 185, 268, 166, 'Muscle cell', 'Contracts.'),
    ]),
  },
  'cb-applications': {
    notes: ['Draw the flow from gene to product.', 'Separate upstream and downstream steps.'],
    drawing: draw('From gene to product', chain(FOUR), chainLabels([
      ['Gene and host', 'Chosen for the product.'], ['Bioreactor', 'Cells grow and produce.'], ['Purification', 'Product is separated.'], ['Product', 'Tested before use.'],
    ])),
  },
  'cb-culture': {
    notes: ['List the growth conditions: temperature, CO2, pH and medium.', 'Define primary culture, passage and continuous cell line.'],
    drawing: draw('Steps of animal cell culture', chain(FOUR), chainLabels([
      ['Tissue', 'Source of cells.'], ['Primary culture', 'First growth.'], ['Passage', 'Split into fresh medium.'], ['Frozen bank', 'Stored in liquid nitrogen.'],
    ])),
  },
};
