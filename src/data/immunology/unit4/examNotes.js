// Short revision notes and a labelled drawing for each Unit 4 topic.
import { el, ci, re, pa, arrow, down, note, C } from '../../molbio/draw';

export default {
  'im-immunoassays': note(['Draw a well with capture antibody, antigen, enzyme antibody and colour.', 'This is a sandwich ELISA.'], 'Sandwich ELISA', [
    re(180, 112, 95, 36, 4, '#FDE68A', C.amber), pa('M40 100 V150 H280 V100', C.grey, 3),
    pa('M90 150 V128 L80 112 M90 128 L100 112', C.blue, 3), ci(90, 106, 7, C.lred, C.red), pa('M90 98 V80 L80 64 M90 80 L100 64', C.green, 3), ci(90, 84, 6, C.amber, C.amber),
    pa('M140 150 V128 L130 112 M140 128 L150 112', C.blue, 3), ci(140, 106, 7, C.lred, C.red), pa('M140 98 V80 L130 64 M140 80 L150 64', C.green, 3), ci(140, 84, 6, C.amber, C.amber),
    arrow(155, 130, 176),
  ], [[20, 185, 60, 150, 'Plate well', 'Polystyrene; blocked after coating.'], [20, 135, 83, 135, 'Capture antibody', 'Coated on the plate to catch antigen.'],
    [20, 80, 83, 106, 'Antigen', 'Needs two different epitopes.'], [20, 30, 82, 66, 'Detection antibody', 'Labelled with an enzyme such as HRP.'],
    [155, 40, 145, 84, 'Enzyme', 'Turns substrate into a coloured product.'], [295, 90, 228, 130, 'Colour (OD)', 'Read at 450 nm for TMB; compare with cut-off.']]),
  'im-vaccines': note(['Draw antibody titre against time.', 'Show a small primary curve and a taller, faster booster curve.'], 'Primary and secondary response', [
    pa('M45 15 V170 H305', C.grey), pa('M62 170 H85 C100 168 108 148 125 140 C140 134 150 152 172 170', C.blue, 3),
    pa('M180 170 C188 160 198 110 218 48 C238 36 262 40 300 52', C.red, 3), down(62, 6, 30), down(180, 6, 30),
  ], [[22, 60, 45, 60, 'Antibody titre', 'Vertical axis.'], [95, 20, 62, 20, 'First dose', 'Primary response starts after a lag.'],
    [95, 100, 125, 140, 'Primary', 'Low, slow, IgM first then IgG.'], [210, 20, 180, 20, 'Booster', 'Second dose meets memory cells.'],
    [290, 105, 255, 40, 'Secondary', 'Faster, 10-100 times higher, IgG, higher affinity.'], [290, 188, 270, 170, 'Time', 'Horizontal axis.']]),
  'im-hypersensitivity': note(['Draw a mast cell with IgE and granules.', 'Show allergen cross-linking IgE and mediators released.'], 'Type I hypersensitivity', [
    el(160, 122, 76, 50, C.lamber, C.amber), ci(160, 116, 14, C.lviolet, C.violet),
    ci(124, 128, 7, C.lred, C.red), ci(198, 130, 7, C.lred, C.red), ci(140, 152, 6, C.lred, C.red), ci(180, 154, 6, C.lred, C.red),
    pa('M120 80 V60 L110 44 M120 60 L130 44', C.blue, 3), pa('M200 80 V60 L190 44 M200 60 L210 44', C.blue, 3),
    ci(160, 40, 8, C.lred, C.red), pa('M130 44 L152 42 M190 44 L168 42', C.red, 2),
    ci(272, 108, 4, C.red, C.red), ci(282, 128, 4, C.red, C.red), ci(270, 148, 4, C.red, C.red), arrow(240, 128, 262),
  ], [[30, 40, 112, 50, 'IgE', 'Bound to FcepsilonRI on the mast cell.'], [160, 14, 160, 34, 'Allergen', 'Cross-links two IgE molecules.'],
    [30, 150, 90, 130, 'Mast cell', 'Tissue cell full of granules.'], [60, 188, 138, 154, 'Granules', 'Hold histamine and tryptase.'],
    [292, 70, 278, 104, 'Mediators', 'Histamine, leukotrienes, PAF: vasodilation, bronchospasm.']]),
  'im-immune-disorders': note(['Draw CD4 count falling and viral load rising over years.', 'Label acute infection, latency and AIDS.'], 'Course of HIV infection', [
    pa('M45 15 V175 H305', C.grey), pa('M45 140 H305', C.grey, 1),
    pa('M50 40 C60 60 70 70 80 55 C110 55 160 65 220 90 C250 110 265 140 300 162', C.blue, 3),
    pa('M50 170 C55 60 60 25 70 60 C80 130 90 142 150 140 C220 132 250 80 270 50 C285 30 295 25 300 25', C.red, 3),
  ], [[130, 22, 130, 58, 'CD4 T cells', 'Fall slowly over years.'], [240, 20, 268, 52, 'Viral load', 'Rises again as immunity fails.'],
    [25, 100, 62, 60, 'Acute phase', 'High viraemia, flu-like illness, CD4 dips.'], [150, 188, 150, 142, 'Latency', 'Years with few symptoms.'],
    [292, 112, 285, 148, 'AIDS', 'CD4 below 200 per microlitre; opportunistic infections.']]),
};
