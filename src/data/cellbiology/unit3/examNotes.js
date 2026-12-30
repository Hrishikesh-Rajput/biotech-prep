// Short revision notes and a labelled drawing for each Unit 3 topic.
// labels: (x, y) is the numbered marker, (tx, ty) is the part it points to.
const el = (cx, cy, rx, ry, fill, stroke, sw = 2) => ({ type: 'ellipse', cx, cy, rx, ry, fill, stroke, sw });
const ci = (cx, cy, r, fill, stroke, sw = 2) => ({ type: 'circle', cx, cy, r, fill, stroke, sw });
const re = (x, y, w, h, rx, fill, stroke, sw = 2) => ({ type: 'rect', x, y, w, h, rx, fill, stroke, sw });
const pa = (d, stroke, sw = 2, fill = 'none') => ({ type: 'path', d, stroke, sw, fill });
const lb = (x, y, tx, ty, name, info) => ({ x, y, tx, ty, name, info });
const many = (n, f) => Array.from({ length: n }, (_, i) => f(i));
// A strip of membrane (two rows of lipid heads with tails) centred on y.
const membrane = (y) => [
  ...many(14, (i) => pa(`M${17 + i * 22} ${y - 18} v36`, '#B45309', 2)),
  ...many(14, (i) => ci(17 + i * 22, y - 20, 7, '#7DD3FC', '#0369A1')),
  ...many(14, (i) => ci(17 + i * 22, y + 20, 7, '#7DD3FC', '#0369A1')),
];
const dots = (pts, fill, stroke) => pts.map(([x, y]) => ci(x, y, 6, fill, stroke));

export default {
  'cb-fluid-mosaic': {
    notes: [
      'Write: proposed by Singer and Nicolson (1972); proteins float in a fluid lipid bilayer.',
      'Evidence: Frye and Edidin cell fusion experiment, and freeze-fracture electron microscopy.',
      'Factors affecting fluidity: temperature, saturation, chain length and cholesterol.',
      'Asymmetry: sugars outside; phosphatidylserine inside.',
    ],
    drawing: {
      title: 'Frye and Edidin experiment',
      width: 320, height: 200,
      shapes: [
        ci(50, 45, 30, '#DCFCE7', '#15803D'), ci(130, 45, 30, '#FEE2E2', '#B91C1C'),
        ...dots([[50, 15], [22, 55], [78, 55]], '#22C55E', '#166534'),
        ...dots([[130, 15], [102, 55], [158, 55]], '#EF4444', '#991B1B'),
        pa('M170 45 h40 l-8 -7 m8 7 l-8 7', '#334155', 3),
        ci(260, 50, 38, '#FEF9C3', '#A16207'),
        ...dots([[260, 12], [229, 28], [222, 62]], '#22C55E', '#166534'),
        ...dots([[291, 28], [298, 62], [272, 86]], '#EF4444', '#991B1B'),
        pa('M260 96 v24 l-7 -8 m7 8 l7 -8', '#334155', 3),
        ci(260, 160, 34, '#FEF9C3', '#A16207'),
        ...dots([[260, 126], [228, 148], [260, 194]], '#22C55E', '#166534'),
        ...dots([[292, 148], [282, 188], [238, 134]], '#EF4444', '#991B1B'),
      ],
      labels: [
        lb(20, 100, 40, 72, 'Mouse cell', 'Its membrane proteins are marked with one colour.'),
        lb(130, 100, 132, 73, 'Human cell', 'Its proteins are marked with another colour.'),
        lb(190, 90, 232, 70, 'Fused cell', 'At first each colour stays in its own half.'),
        lb(180, 165, 226, 162, 'Mixed proteins', 'After about 40 minutes the colours are intermixed, so proteins move.'),
      ],
    },
  },
  'cb-passive': {
    notes: [
      'Simple diffusion: no protein, no ATP, rate proportional to gradient.',
      'Facilitated diffusion: protein needed, specific, saturable, no ATP.',
      'Channel examples: aquaporin, ion channels. Carrier example: GLUT.',
      'Draw the rate graph: straight line for simple, curve reaching a maximum for facilitated.',
    ],
    drawing: {
      title: 'Three ways down the gradient',
      width: 320, height: 210,
      shapes: [
        ...membrane(105),
        re(130, 78, 22, 54, 6, '#93C5FD', '#1D4ED8'), re(168, 78, 22, 54, 6, '#93C5FD', '#1D4ED8'),
        re(236, 76, 52, 58, 24, '#C4B5FD', '#6D28D9'),
        ...dots([[40, 40], [62, 25], [82, 48], [55, 62]], '#FCA5A5', '#B91C1C'),
        ...dots([[145, 40], [175, 30], [160, 55], [160, 105]], '#FDE68A', '#B45309'),
        ...dots([[250, 40], [278, 30], [262, 58], [262, 105]], '#86EFAC', '#15803D'),
        ...dots([[55, 165], [160, 170], [262, 175]], '#E2E8F0', '#475569'),
        pa('M55 72 v68 l-6 -9 m6 9 l6 -9', '#334155', 2.5),
      ],
      labels: [
        lb(105, 15, 68, 27, 'High concentration', 'Outside has more solute here.'),
        lb(100, 190, 63, 167, 'Low concentration', 'Net movement is towards this side.'),
        lb(20, 190, 55, 130, 'Simple diffusion', 'Straight through the lipids.'),
        lb(210, 190, 170, 130, 'Channel protein', 'A pore that lets specific ions or water through.'),
        lb(300, 190, 275, 128, 'Carrier protein', 'Binds and changes shape.'),
      ],
    },
  },
  'cb-active': {
    notes: [
      'Definition: transport against the gradient with energy and a carrier.',
      'Na+/K+ ATPase: 3 Na+ out, 2 K+ in, 1 ATP; electrogenic.',
      'Primary uses ATP directly; secondary uses an ion gradient.',
      'Symport: same direction. Antiport: opposite directions.',
    ],
    drawing: {
      title: 'Sodium-potassium pump',
      width: 320, height: 210,
      shapes: [
        ...membrane(105),
        re(120, 70, 80, 70, 22, '#F9A8D4', '#BE185D'),
        pa('M140 150 v-105 l-7 9 m7 -9 l7 9', '#1D4ED8', 4),
        pa('M180 45 v105 l-7 -9 m7 9 l7 -9', '#15803D', 4),
        ...dots([[118, 25], [140, 22], [162, 25]], '#93C5FD', '#1D4ED8'),
        ...dots([[170, 175], [194, 175]], '#86EFAC', '#15803D'),
        re(204, 140, 34, 18, 8, '#FDE68A', '#B45309'),
      ],
      labels: [
        lb(60, 25, 112, 25, '3 Na+ out', 'Moved to the side where sodium is already high.'),
        lb(255, 185, 200, 175, '2 K+ in', 'Moved to the side where potassium is already high.'),
        lb(290, 40, 198, 80, 'Pump protein', 'Changes shape each cycle.'),
        lb(290, 130, 238, 149, 'ATP', 'Used on the cytoplasmic side.'),
        lb(30, 60, 40, 85, 'Outside the cell', 'High Na+, low K+.'),
        lb(30, 180, 45, 130, 'Cytoplasm', 'Low Na+, high K+.'),
      ],
    },
  },
  'cb-osmosis': {
    notes: [
      'Define osmosis with "selectively permeable membrane" and "water".',
      'Tonicity: hypotonic swells, isotonic unchanged, hypertonic shrinks.',
      'Water potential = solute potential + pressure potential.',
      'Osmotic pressure: pressure needed to stop osmosis.',
    ],
    drawing: {
      title: 'Red blood cell in three solutions',
      width: 320, height: 180,
      shapes: [
        ci(55, 80, 45, '#FCA5A5', '#B91C1C', 3),
        el(160, 80, 36, 30, '#FCA5A5', '#B91C1C', 3), el(160, 80, 14, 11, '#FECACA', '#B91C1C', 1),
        pa('M265 55 l8 12 14 -6 -4 16 13 8 -13 8 4 16 -14 -6 -8 12 -8 -12 -14 6 4 -16 -13 -8 13 -8 -4 -16 14 6 Z', '#B91C1C', 2.5, '#FCA5A5'),
      ],
      labels: [
        lb(20, 20, 33, 47, 'Hypotonic: swollen', 'Water enters; the cell may burst.'),
        lb(130, 20, 145, 55, 'Isotonic: normal disc', 'No net water movement.'),
        lb(300, 20, 275, 62, 'Hypertonic: crenated', 'Water leaves; the cell shrivels.'),
        lb(55, 160, 55, 123, 'Water moving in', 'Towards the higher solute level inside.'),
        lb(265, 160, 265, 118, 'Water moving out', 'Towards the higher solute level outside.'),
      ],
    },
  },
  'cb-endo-exo': {
    notes: [
      'Types of endocytosis: phagocytosis, pinocytosis, receptor-mediated.',
      'Clathrin coats pits; dynamin pinches vesicles off.',
      'Exocytosis: docking, fusion (SNAREs) and release.',
      'Both are active, energy-using processes.',
    ],
    drawing: {
      title: 'Receptor-mediated endocytosis and exocytosis',
      width: 320, height: 210,
      shapes: [
        pa('M10 60 H40 C50 60 45 100 75 100 S100 60 110 60 H215 C225 60 228 72 232 80 M268 80 C272 72 275 60 285 60 H310', '#0369A1', 6),
        pa('M45 80 q30 45 60 0', '#7C3AED', 4),
        ...dots([[64, 86], [75, 90], [86, 86]], '#FDE68A', '#B45309'),
        ci(75, 160, 26, 'none', '#0369A1', 5), ci(75, 160, 32, 'none', '#7C3AED', 2),
        ...dots([[66, 156], [84, 166]], '#FDE68A', '#B45309'),
        pa('M232 80 a26 26 0 1 0 36 0', '#0369A1', 6),
        ...dots([[244, 105], [258, 96], [250, 62], [240, 38], [266, 30]], '#86EFAC', '#15803D'),
      ],
      labels: [
        lb(20, 20, 66, 84, 'Ligand on receptor', 'Specific molecules are collected.'),
        lb(130, 110, 98, 94, 'Clathrin-coated pit', 'The coat helps the membrane curve inward.'),
        lb(20, 190, 50, 172, 'Coated vesicle', 'Carries the cargo into the cell.'),
        lb(290, 150, 262, 118, 'Secretory vesicle', 'Fuses with the plasma membrane.'),
        lb(190, 20, 236, 37, 'Released contents', 'Leave the cell by exocytosis.'),
        lb(160, 180, 160, 62, 'Plasma membrane', 'Gains membrane in exocytosis and loses it in endocytosis.'),
      ],
    },
  },
  'cb-signalling': {
    notes: [
      'Stages: reception, transduction, response, termination.',
      'Classify by distance: autocrine, paracrine, endocrine, synaptic, contact.',
      'Give one example each, such as insulin for endocrine and acetylcholine for synaptic.',
    ],
    drawing: {
      title: 'Autocrine, paracrine and endocrine signals',
      width: 320, height: 200,
      shapes: [
        ci(60, 60, 32, '#DBEAFE', '#1D4ED8'), ci(160, 60, 32, '#DCFCE7', '#15803D'),
        pa('M40 34 q-30 -30 20 -26 t18 22', '#B45309', 2.5),
        ...dots([[104, 55], [116, 68]], '#FDE68A', '#B45309'),
        re(10, 130, 300, 34, 16, '#FEE2E2', '#B91C1C'),
        ...dots([[100, 147], [140, 147], [185, 147], [230, 147]], '#FDE68A', '#B45309'),
        pa('M60 92 v34 M270 130 v-30', '#334155', 2),
        ci(270, 68, 32, '#F3E8FF', '#6D28D9'),
      ],
      labels: [
        lb(20, 108, 40, 80, 'Signalling cell', 'Makes and releases the ligand.'),
        lb(100, 12, 70, 9, 'Autocrine loop', 'The signal returns to the same cell.'),
        lb(120, 108, 110, 66, 'Paracrine signal', 'Diffuses to a neighbour.'),
        lb(190, 185, 185, 150, 'Hormone in blood', 'The endocrine route.'),
        lb(300, 20, 285, 40, 'Distant target cell', 'Has the matching receptor.'),
      ],
    },
  },
  'cb-receptors': {
    notes: [
      'Receptor classes: GPCR (7 membrane-spanning helices), enzyme-linked, ion channel, intracellular.',
      'cAMP pathway order: ligand, receptor, G protein, adenylyl cyclase, cAMP, PKA.',
      'IP3 releases Ca2+ from the ER; DAG activates protein kinase C.',
      'Termination: GTP hydrolysis, phosphodiesterase and phosphatases.',
    ],
    drawing: {
      title: 'G-protein-coupled receptor pathway',
      width: 320, height: 210,
      shapes: [
        ...membrane(80),
        ...many(7, (i) => re(40 + i * 11, 55, 8, 50, 4, '#C4B5FD', '#6D28D9', 1)),
        ci(73, 38, 10, '#FDE68A', '#B45309'),
        el(148, 118, 24, 14, '#86EFAC', '#15803D'),
        re(195, 56, 36, 62, 12, '#FDBA74', '#C2410C'),
        ...dots([[225, 140], [242, 155], [215, 158]], '#FCA5A5', '#B91C1C'),
        re(240, 170, 60, 26, 12, '#93C5FD', '#1D4ED8'),
      ],
      labels: [
        lb(30, 20, 66, 36, 'Ligand', 'The first messenger.'),
        lb(30, 150, 46, 103, 'GPCR', 'Seven helices cross the membrane.'),
        lb(130, 170, 145, 128, 'G protein', 'Active when it holds GTP.'),
        lb(270, 30, 228, 65, 'Adenylyl cyclase', 'Converts ATP to cAMP.'),
        lb(180, 180, 217, 160, 'cAMP', 'Second messenger.'),
        lb(300, 135, 280, 172, 'Protein kinase A', 'Activated by cAMP.'),
      ],
    },
  },
  'cb-junctions': {
    notes: [
      'Order in an intestinal cell from top: tight junction, adherens junction, desmosome.',
      'Name the protein: claudin (tight), cadherin (adherens and desmosome), connexin (gap), integrin (hemidesmosome).',
      'Name the filament: actin (adherens), intermediate (desmosome and hemidesmosome).',
    ],
    drawing: {
      title: 'Junctions between epithelial cells',
      width: 320, height: 230,
      shapes: [
        re(50, 20, 100, 180, 8, '#FEF3C7', '#A16207'), re(170, 20, 100, 180, 8, '#FEF3C7', '#A16207'),
        ...[34, 44, 54].map((y) => pa(`M150 ${y} h20`, '#1D4ED8', 5)),
        pa('M150 78 h20 M150 86 h20', '#15803D', 3), pa('M100 82 H150 M170 82 H220', '#15803D', 1.5),
        re(143, 108, 7, 22, 2, '#B45309', '#B45309'), re(170, 108, 7, 22, 2, '#B45309', '#B45309'),
        pa('M150 114 h20 M150 124 h20 M143 119 q-30 -14 -60 6 M177 119 q30 -14 60 6', '#B45309', 2),
        re(149, 150, 22, 10, 2, '#C4B5FD', '#6D28D9'), re(149, 166, 22, 10, 2, '#C4B5FD', '#6D28D9'),
        pa('M30 210 H290', '#475569', 5),
        re(70, 196, 18, 10, 2, '#B91C1C', '#B91C1C'), re(232, 196, 18, 10, 2, '#B91C1C', '#B91C1C'),
      ],
      labels: [
        lb(300, 44, 162, 44, 'Tight junction', 'Seals the gap.'),
        lb(300, 82, 205, 82, 'Adherens junction', 'Cadherins joined to actin.'),
        lb(20, 112, 105, 119, 'Desmosome', 'Joined to intermediate filaments.'),
        lb(20, 165, 152, 156, 'Gap junction', 'Connexin channels.'),
        lb(20, 190, 72, 200, 'Hemidesmosome', 'Fixes the cell to the base.'),
        lb(300, 185, 270, 210, 'Basal lamina', 'Sheet of matrix under the cells.'),
      ],
    },
  },
};
