// Short revision notes and a labelled drawing for each Unit 2 topic.
// labels: (x, y) is the numbered marker, (tx, ty) is the part it points to.
const el = (cx, cy, rx, ry, fill, stroke, sw = 2) => ({ type: 'ellipse', cx, cy, rx, ry, fill, stroke, sw });
const ci = (cx, cy, r, fill, stroke, sw = 2) => ({ type: 'circle', cx, cy, r, fill, stroke, sw });
const re = (x, y, w, h, rx, fill, stroke, sw = 2) => ({ type: 'rect', x, y, w, h, rx, fill, stroke, sw });
const pa = (d, stroke, sw = 2, fill = 'none') => ({ type: 'path', d, stroke, sw, fill });
const lb = (x, y, tx, ty, name, info) => ({ x, y, tx, ty, name, info });
const many = (n, f) => Array.from({ length: n }, (_, i) => f(i));

export default {
  'cb-membrane': {
    notes: [
      'Definition: a selectively permeable phospholipid bilayer with proteins that surrounds the cell.',
      'Model to write: fluid mosaic model (Singer and Nicolson, 1972).',
      'Components: phospholipids, cholesterol (animals), integral and peripheral proteins, glycoproteins and glycolipids.',
      'Functions: barrier, transport, signal reception, cell recognition and adhesion.',
    ],
    drawing: {
      title: 'Fluid mosaic model',
      width: 320, height: 200,
      shapes: [
        ...many(13, (i) => pa(`M${20 + i * 22} 72 v28 M${28 + i * 22} 72 v28`, '#B45309', 1.5)),
        ...many(13, (i) => pa(`M${20 + i * 22} 128 v-28 M${28 + i * 22} 128 v-28`, '#B45309', 1.5)),
        ...many(13, (i) => ci(24 + i * 22, 66, 8, '#7DD3FC', '#0369A1')),
        ...many(13, (i) => ci(24 + i * 22, 134, 8, '#7DD3FC', '#0369A1')),
        re(112, 52, 46, 96, 18, '#F9A8D4', '#BE185D'),
        el(230, 147, 30, 11, '#6EE7B7', '#047857'),
        pa('M135 52 l0 -14 l-12 -12 M135 38 l12 -12', '#7C3AED', 3),
        re(70, 88, 14, 24, 7, '#FDE68A', '#B45309'),
      ],
      labels: [
        lb(30, 30, 46, 62, 'Hydrophilic head', 'Phosphate end, faces water on both sides.'),
        lb(30, 180, 46, 110, 'Hydrophobic tails', 'Fatty acid chains, turned inwards.'),
        lb(205, 30, 158, 70, 'Integral protein', 'Spans the bilayer; works as channel, carrier or receptor.'),
        lb(285, 180, 252, 148, 'Peripheral protein', 'Loosely attached to one surface.'),
        lb(90, 22, 123, 30, 'Carbohydrate chain', 'Found only on the outer face.'),
        lb(90, 180, 77, 110, 'Cholesterol', 'Sits between the tails and buffers fluidity.'),
      ],
    },
  },
  'cb-wall-ecm': {
    notes: [
      'Plant wall order from outside to inside: middle lamella, primary wall, secondary wall, then plasma membrane.',
      'Composition: plant cellulose, hemicellulose, pectin and lignin; bacteria peptidoglycan; fungi chitin.',
      'ECM: collagen, elastin, proteoglycans, fibronectin and laminin, linked to the cell by integrins.',
      'Functions: shape, strength, protection, adhesion and signalling.',
    ],
    drawing: {
      title: 'Layers of the plant cell wall',
      width: 320, height: 200,
      shapes: [
        re(20, 12, 280, 176, 8, '#D9F99D', '#4D7C0F'),
        re(34, 26, 252, 148, 8, '#86EFAC', '#15803D'),
        re(56, 48, 208, 104, 8, '#4ADE80', '#166534'),
        re(78, 70, 164, 60, 8, '#F0FDFA', '#7C3AED', 3),
      ],
      labels: [
        lb(10, 20, 27, 40, 'Middle lamella', 'Pectin-rich outermost layer shared with the next cell.'),
        lb(310, 45, 276, 60, 'Primary wall', 'Cellulose, hemicellulose and pectin.'),
        lb(10, 120, 67, 110, 'Secondary wall', 'Inside the primary wall; often has lignin.'),
        lb(160, 100, 205, 70, 'Plasma membrane', 'Lies just inside the wall.'),
      ],
    },
  },
  'cb-nucleus': {
    notes: [
      'Parts: nuclear envelope, pores, nucleoplasm, chromatin and nucleolus.',
      'Euchromatin is loose and active; heterochromatin is dense and mostly inactive.',
      'Nucleolus: no membrane; makes rRNA and assembles ribosomal subunits.',
      'Functions: stores DNA, controls gene expression, site of replication and transcription.',
    ],
    drawing: {
      title: 'Nucleus',
      width: 320, height: 210,
      shapes: [
        ci(150, 105, 88, '#DBEAFE', '#1D4ED8', 3),
        ci(150, 105, 80, 'none', '#1D4ED8'),
        ...[[150, 17], [228, 66], [214, 172], [72, 148], [78, 58]].map(([x, y]) => ci(x, y, 7, '#FFFFFF', '#0E7490', 3)),
        pa('M95 90 q18 -30 36 0 t36 0 M110 150 q16 -24 32 0 t32 0 t20 -8', '#6D28D9', 2.5),
        ci(175, 118, 22, '#FBBF24', '#B45309'),
        ...[[98, 115], [190, 68], [120, 62]].map(([x, y]) => el(x, y, 12, 8, '#7C3AED', '#4C1D95')),
      ],
      labels: [
        lb(28, 24, 87, 44, 'Nuclear envelope', 'Double membrane.'),
        lb(285, 30, 231, 63, 'Nuclear pore', 'Gate for RNA and proteins.'),
        lb(285, 108, 192, 118, 'Nucleolus', 'Site of rRNA synthesis.'),
        lb(28, 190, 118, 150, 'Euchromatin', 'Loose, active chromatin.'),
        lb(28, 105, 92, 114, 'Heterochromatin', 'Dense, mostly inactive chromatin.'),
      ],
    },
  },
  'cb-mito-chloro': {
    notes: [
      'Both: double membrane, circular DNA, 70S-type ribosomes, self-dividing.',
      'Mitochondrion: cristae hold the electron transport chain; matrix holds the Krebs cycle.',
      'Chloroplast: grana carry out light reactions; stroma carries out the Calvin cycle.',
      'Evidence for endosymbiosis: own DNA, bacteria-like ribosomes, double membrane, division like fission.',
    ],
    drawing: {
      title: 'Mitochondrion (top) and chloroplast (bottom)',
      width: 320, height: 240,
      shapes: [
        el(160, 60, 110, 46, '#FCE7F3', '#BE185D', 3),
        pa('M70 60 Q75 30 100 30 L108 72 L120 30 L136 28 L144 80 L156 26 L174 26 L182 80 L194 30 L210 32 L218 72 L228 38 Q250 44 250 60 Q245 90 160 92 Q75 90 70 60 Z', '#9D174D', 2, '#FBCFE8'),
        el(160, 175, 118, 52, '#DCFCE7', '#15803D', 3),
        el(160, 175, 109, 44, 'none', '#15803D', 1.5),
        ...[95, 150, 205].flatMap((x) => many(4, (i) => re(x, 156 + i * 10, 34, 8, 4, '#22C55E', '#166534', 1))),
        pa('M129 170 h21 M184 180 h21', '#166534', 2),
      ],
      labels: [
        lb(25, 22, 56, 46, 'Outer membrane', 'Smooth outer boundary of the mitochondrion.'),
        lb(295, 22, 214, 48, 'Cristae', 'Folds of the inner membrane.'),
        lb(295, 92, 160, 70, 'Matrix', 'Site of the Krebs cycle.'),
        lb(25, 128, 95, 160, 'Granum', 'A stack of thylakoids.'),
        lb(25, 225, 80, 185, 'Stroma', 'Fluid where the Calvin cycle occurs.'),
        lb(295, 225, 194, 182, 'Stroma lamella', 'Membrane joining two grana.'),
      ],
    },
  },
  'cb-er': {
    notes: [
      'ER: a continuous network of tubules and flat sacs (cisternae), joined to the outer nuclear membrane.',
      'Rough ER: ribosomes on the surface; makes, folds and glycosylates proteins.',
      'Smooth ER: no ribosomes; lipid and steroid synthesis, detoxification, calcium storage.',
    ],
    drawing: {
      title: 'Rough and smooth ER',
      width: 320, height: 200,
      shapes: [
        pa('M0 20 Q40 100 0 180', '#1D4ED8', 6),
        ...[50, 90, 130].map((y) => re(30, y, 140, 22, 11, '#A7F3D0', '#047857')),
        ...[50, 90, 130].flatMap((y) => many(8, (i) => ci(44 + i * 16, y - 3, 3.5, '#1E293B', '#1E293B', 0))),
        pa('M170 101 C210 101 200 50 250 60 S300 100 250 110 S190 150 240 165 S300 150 295 130', '#10B981', 12),
      ],
      labels: [
        lb(55, 15, 18, 60, 'Nuclear membrane', 'The ER is continuous with it.'),
        lb(130, 15, 108, 47, 'Ribosome', 'Attached to rough ER only.'),
        lb(90, 180, 90, 145, 'Rough ER cisterna', 'Flattened sac.'),
        lb(290, 25, 255, 60, 'Smooth ER tubule', 'Tubular, without ribosomes.'),
        lb(180, 180, 100, 101, 'Lumen', 'Space inside the ER where proteins fold.'),
      ],
    },
  },
  'cb-golgi': {
    notes: [
      'Structure: stack of cisternae with cis (receiving) and trans (shipping) faces.',
      'Functions: modification (glycosylation, phosphorylation), sorting and packaging.',
      'Also forms lysosomes, and in plants makes wall polysaccharides.',
    ],
    drawing: {
      title: 'Golgi apparatus',
      width: 320, height: 218,
      shapes: [
        ...many(5, (i) => pa(`M70 ${68 + i * 26} Q160 ${43 + i * 26} 250 ${68 + i * 26}`, '#D97706', 13)),
        ...[[120, 25], [160, 18], [198, 28]].map(([x, y]) => ci(x, y, 10, '#A7F3D0', '#047857')),
        ...[[110, 196], [165, 202], [222, 190]].map(([x, y]) => ci(x, y, 10, '#FDE68A', '#B45309')),
      ],
      labels: [
        lb(40, 20, 120, 25, 'Vesicle from ER', 'Brings newly made proteins.'),
        lb(290, 40, 238, 65, 'cis face', 'Receiving side, towards the ER.'),
        lb(290, 115, 205, 110, 'Cisterna', 'One flattened sac of the stack.'),
        lb(40, 135, 85, 167, 'trans face', 'Shipping side.'),
        lb(290, 190, 232, 190, 'Secretory vesicle', 'Carries finished products.'),
      ],
    },
  },
  'cb-lyso-perox': {
    notes: [
      'Lysosome: single membrane, acid hydrolases, pH about 4.5 to 5, proton pump.',
      'Peroxisome: single membrane, oxidases and catalase.',
      'Key equation: 2 H2O2 gives 2 H2O + O2.',
      'Disorders: Tay-Sachs and Gaucher (lysosomal); Zellweger syndrome (peroxisomal).',
    ],
    drawing: {
      title: 'Lysosome (left) and peroxisome (right)',
      width: 320, height: 190,
      shapes: [
        ci(85, 95, 58, '#FEE2E2', '#B91C1C', 3),
        ...[[65, 75], [105, 82], [78, 112], [108, 115], [85, 60], [55, 100]].map(([x, y]) => ci(x, y, 6, '#F87171', '#B91C1C')),
        re(136, 84, 12, 22, 3, '#FBBF24', '#B45309'),
        ci(235, 95, 52, '#CFFAFE', '#0E7490', 3),
        re(218, 80, 34, 30, 3, '#0E7490', '#155E75'),
        pa('M218 90 h34 M218 100 h34 M229 80 v30 M241 80 v30', '#CFFAFE', 1),
      ],
      labels: [
        lb(20, 25, 45, 53, 'Single membrane', 'Protects the cell from the enzymes.'),
        lb(20, 170, 78, 115, 'Hydrolytic enzymes', 'Digest all major biomolecules.'),
        lb(155, 25, 142, 86, 'Proton pump', 'Keeps the inside acidic.'),
        lb(300, 170, 245, 108, 'Crystalline core', 'Dense enzyme crystal seen in some peroxisomes.'),
        lb(300, 25, 265, 55, 'Matrix with catalase', 'Breaks down hydrogen peroxide.'),
      ],
    },
  },
  'cb-ribosomes': {
    notes: [
      '70S = 50S + 30S (bacteria); 80S = 60S + 40S (eukaryotic cytoplasm).',
      'Sites: A (aminoacyl), P (peptidyl), E (exit).',
      'Peptidyl transferase activity is in the rRNA of the large subunit.',
      'Polysome: several ribosomes translating one mRNA.',
    ],
    drawing: {
      title: 'Ribosome during translation',
      width: 320, height: 220,
      shapes: [
        el(160, 85, 95, 66, '#BFDBFE', '#1D4ED8'),
        el(160, 165, 85, 30, '#93C5FD', '#1D4ED8'),
        pa('M20 148 H300', '#047857', 4),
        ...[105, 143, 181].map((x) => re(x, 95, 34, 48, 6, '#FFFFFF', '#1D4ED8')),
        pa('M160 95 q-12 -22 6 -34 t0 -32 t14 -20', '#B45309', 4),
      ],
      labels: [
        lb(35, 40, 80, 60, 'Large subunit', '50S in bacteria, 60S in eukaryotes.'),
        lb(35, 195, 90, 172, 'Small subunit', '30S in bacteria, 40S in eukaryotes.'),
        lb(290, 190, 275, 148, 'mRNA', 'Read from the 5 prime to the 3 prime end.'),
        lb(285, 75, 198, 110, 'A site', 'New aminoacyl-tRNA enters.'),
        lb(285, 25, 160, 120, 'P site', 'Holds the tRNA carrying the growing chain.'),
        lb(35, 100, 122, 120, 'E site', 'Empty tRNA leaves.'),
        lb(110, 12, 178, 17, 'Polypeptide', 'The growing protein chain.'),
      ],
    },
  },
  'cb-cytoskeleton': {
    notes: [
      'Three fibres: microfilaments (actin, 7 nm), intermediate filaments (10 nm), microtubules (tubulin, 25 nm).',
      'Motor proteins: myosin on actin; kinesin and dynein on microtubules.',
      'Motile cilia and flagella: 9 + 2 arrangement.',
    ],
    drawing: {
      title: 'The three filaments',
      width: 320, height: 200,
      shapes: [
        ...many(12, (i) => ci(40 + i * 17, i % 2 ? 40 : 30, 9, '#FCA5A5', '#B91C1C')),
        ...[90, 98, 106].map((y, i) => pa(`M30 ${y} q20 ${i % 2 ? 8 : -8} 40 0 t40 0 t40 0 t40 0 t40 0 t20 0`, '#7C3AED', 4)),
        ...many(12, (i) => ci(40 + i * 17, 145, 9, '#93C5FD', '#1D4ED8')),
        ...many(12, (i) => ci(40 + i * 17, 175, 9, '#93C5FD', '#1D4ED8')),
        ...many(12, (i) => ci(48 + i * 17, 160, 9, '#DBEAFE', '#1D4ED8')),
      ],
      labels: [
        lb(285, 20, 227, 40, 'Microfilament', 'Two twisted strands of actin.'),
        lb(285, 72, 230, 98, 'Intermediate filament', 'Rope-like bundle of protein strands.'),
        lb(285, 125, 227, 145, 'Microtubule', 'Hollow tube, usually 13 protofilaments.'),
        lb(20, 60, 40, 36, 'Actin subunit', 'G-actin joins to form F-actin.'),
        lb(20, 125, 40, 145, 'Tubulin subunit', 'Built from alpha and beta tubulin dimers.'),
      ],
    },
  },
};
