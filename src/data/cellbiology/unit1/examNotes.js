// Short revision notes and a labelled drawing for each Unit 1 topic.
// labels: (x, y) is the numbered marker, (tx, ty) is the part it points to.
const el = (cx, cy, rx, ry, fill, stroke, sw = 2) => ({ type: 'ellipse', cx, cy, rx, ry, fill, stroke, sw });
const ci = (cx, cy, r, fill, stroke, sw = 2) => ({ type: 'circle', cx, cy, r, fill, stroke, sw });
const re = (x, y, w, h, rx, fill, stroke, sw = 2) => ({ type: 'rect', x, y, w, h, rx, fill, stroke, sw });
const pa = (d, stroke, sw = 2, fill = 'none') => ({ type: 'path', d, stroke, sw, fill });
const lb = (x, y, tx, ty, name, info) => ({ x, y, tx, ty, name, info });
const draw = (title, shapes, labels, height = 200) => ({ title, width: 320, height, shapes, labels });

export default {
  'cb-cell-theory': {
    notes: ['State the three points of cell theory in order.', 'Name Schleiden, Schwann and Virchow with years.', 'Mention exceptions: viruses, and multinucleate cells such as skeletal muscle.'],
    drawing: draw('Cells come from cells', [
      ci(55, 100, 38, '#DCFCE7', '#15803D'), ci(55, 100, 12, '#A78BFA', '#6D28D9'),
      pa('M100 100 h22 l-7 -6 m7 6 l-7 6', '#334155', 2.5),
      el(165, 100, 40, 34, '#DCFCE7', '#15803D'), pa('M165 68 v64', '#15803D', 2.5), ci(148, 100, 9, '#A78BFA', '#6D28D9'), ci(182, 100, 9, '#A78BFA', '#6D28D9'),
      pa('M212 100 h22 l-7 -6 m7 6 l-7 6', '#334155', 2.5),
      ci(270, 62, 28, '#DCFCE7', '#15803D'), ci(270, 62, 9, '#A78BFA', '#6D28D9'), ci(270, 138, 28, '#DCFCE7', '#15803D'), ci(270, 138, 9, '#A78BFA', '#6D28D9'),
    ], [
      lb(25, 35, 38, 70, 'Parent cell', 'An existing cell.'), lb(70, 175, 55, 108, 'Nucleus', 'Holds the hereditary material.'),
      lb(165, 35, 165, 72, 'Dividing cell', 'The contents are shared.'), lb(215, 175, 255, 150, 'Daughter cells', 'New cells from the old one.'),
    ]),
  },
  'cb-prok-euk': {
    notes: ['Answer as a table: nucleus, DNA, ribosomes, organelles, size, division, examples.', 'Draw a labelled bacterium for the prokaryote.', 'Mention plasmids.'],
    drawing: draw('A bacterium (prokaryotic cell)', [
      re(55, 55, 200, 90, 45, '#FDE68A', '#B45309', 6), re(64, 64, 182, 72, 36, '#FEFCE8', '#1D4ED8', 2),
      pa('M110 100 q15 -28 32 0 t32 0 q-10 26 -30 12 t-34 -12 Z', '#7C3AED', 2.5),
      ci(205, 88, 9, 'none', '#DC2626', 2.5),
      ...[[85, 85], [90, 118], [190, 118], [222, 108], [130, 78]].map(([x, y]) => ci(x, y, 3.5, '#1E293B', '#1E293B', 0)),
      pa('M255 100 q14 -18 26 0 t26 0', '#475569', 3),
      pa('M80 57 l-8 -16 M120 55 l-3 -18 M170 55 l3 -18', '#475569', 1.5),
    ], [
      lb(25, 30, 60, 76, 'Cell wall', 'Made of peptidoglycan.'), lb(25, 175, 100, 135, 'Plasma membrane', 'Just inside the wall.'),
      lb(150, 180, 140, 104, 'Nucleoid', 'DNA without a membrane.'), lb(250, 30, 210, 82, 'Plasmid', 'Small extra circle of DNA.'),
      lb(210, 180, 190, 119, 'Ribosome (70S)', 'Makes proteins.'), lb(300, 140, 290, 104, 'Flagellum', 'Used for movement.'),
      lb(120, 18, 117, 40, 'Pili', 'Used for attachment.'),
    ]),
  },
  'cb-plant-animal': {
    notes: ['Draw both cells side by side.', 'Plant only: wall, chloroplast, large vacuole. Animal only: centrioles.', 'Add storage food: starch and glycogen.'],
    drawing: draw('Plant cell (left) and animal cell (right)', [
      re(20, 40, 135, 130, 10, '#ECFCCB', '#16A34A', 7), el(95, 115, 42, 36, '#BAE6FD', '#0284C7'),
      ci(52, 72, 16, '#C4B5FD', '#6D28D9'), ...[[118, 65], [48, 148], [135, 150]].map(([x, y]) => el(x, y, 12, 7, '#22C55E', '#166534')),
      el(240, 105, 68, 62, '#FDF2F8', '#DB2777', 3), ci(228, 105, 20, '#C4B5FD', '#6D28D9'),
      re(263, 80, 16, 6, 2, '#F59E0B', '#B45309', 1), re(268, 88, 6, 16, 2, '#F59E0B', '#B45309', 1),
      ...[[265, 135], [205, 70]].map(([x, y]) => el(x, y, 11, 6, '#F9A8D4', '#BE185D')),
    ], [
      lb(15, 18, 30, 40, 'Cell wall', 'Cellulose; plant only.'), lb(100, 188, 100, 130, 'Large vacuole', 'Plant cells.'),
      lb(148, 18, 122, 64, 'Chloroplast', 'Photosynthesis.'), lb(40, 188, 52, 85, 'Nucleus', 'Present in both.'),
      lb(305, 30, 275, 84, 'Centriole', 'Animal cells.'), lb(180, 188, 210, 148, 'Plasma membrane', 'Outer boundary of the animal cell.'),
      lb(300, 185, 270, 138, 'Mitochondrion', 'Present in both.'),
    ]),
  },
  'cb-components': {
    notes: ['Give structure and function for each organelle.', 'Show the path: nucleus, rough ER, Golgi, membrane.'],
    drawing: draw('A generalised animal cell', [
      el(160, 105, 135, 88, '#F0FDFA', '#0F766E', 3), ci(125, 100, 34, '#BFDBFE', '#1D4ED8'), ci(125, 100, 10, '#1D4ED8', '#1D4ED8'),
      pa('M168 70 q14 14 0 30 t0 30 M180 70 q14 14 0 30 t0 30', '#10B981', 5),
      ...[0, 1, 2].map((i) => pa(`M${205 + i * 3} ${90 + i * 11} q22 -12 ${44 - i * 6} 0`, '#F59E0B', 5)),
      el(215, 150, 24, 12, '#FBCFE8', '#BE185D'), pa('M198 150 l6 -6 l6 12 l6 -12 l6 12 l6 -12', '#BE185D', 1.5),
      ci(80, 150, 11, '#FCA5A5', '#B91C1C'),
      ...[[75, 70], [90, 165], [240, 70], [150, 40]].map(([x, y]) => ci(x, y, 3.5, '#1E293B', '#1E293B', 0)),
    ], [
      lb(20, 20, 56, 55, 'Plasma membrane', 'Boundary.'), lb(20, 105, 100, 100, 'Nucleus', 'DNA store.'),
      lb(160, 12, 174, 72, 'Rough ER', 'Protein synthesis and folding.'), lb(300, 45, 235, 84, 'Golgi apparatus', 'Sorting and packaging.'),
      lb(300, 185, 232, 156, 'Mitochondrion', 'ATP.'), lb(25, 185, 72, 155, 'Lysosome', 'Digestion.'),
      lb(285, 15, 242, 68, 'Ribosome', 'Protein synthesis.'),
    ]),
  },
  'cb-size-shape': {
    notes: ['1 mm = 1000 um; 1 um = 1000 nm.', 'Surface area to volume ratio of a sphere = 3/r.', 'Match shape with function using two examples.'],
    drawing: draw('Surface area to volume ratio', [
      re(35, 110, 30, 30, 3, '#BFDBFE', '#1D4ED8'), re(105, 80, 60, 60, 4, '#BFDBFE', '#1D4ED8'), re(210, 50, 90, 90, 5, '#BFDBFE', '#1D4ED8'),
      pa('M20 140 H305', '#334155', 2),
    ], [
      lb(50, 60, 50, 110, 'Side 1: ratio 6:1', 'Area 6, volume 1.'), lb(135, 35, 135, 80, 'Side 2: ratio 3:1', 'Area 24, volume 8.'),
      lb(255, 20, 255, 50, 'Side 3: ratio 2:1', 'Area 54, volume 27.'), lb(160, 180, 160, 141, 'Bigger means less surface per volume', 'This limits how large a cell can be.'),
    ]),
  },
  'cb-history-scope': {
    notes: ['Write the timeline in order with names and years.', 'Define scope: structure, function, division, signalling and applications.'],
    drawing: draw('Milestones in cell biology', [
      pa('M20 100 H300 l-9 -6 m9 6 l-9 6', '#334155', 3),
      ...[40, 90, 160, 215, 270].map((x, i) => ci(x, 100, 9, ['#3B82F6', '#06B6D4', '#10B981', '#F59E0B', '#8B5CF6'][i], '#334155')),
    ], [
      lb(40, 45, 40, 91, '1665 Hooke', 'Names the cell.'), lb(90, 160, 90, 109, '1674 Leeuwenhoek', 'Sees living cells.'),
      lb(160, 45, 160, 91, '1838-39 Schleiden and Schwann', 'Cell theory.'), lb(215, 160, 215, 109, '1855 Virchow', 'Cells come from cells.'),
      lb(270, 45, 270, 91, '1931 Electron microscope', 'Ruska and Knoll.'),
    ]),
  },
};
