// Short revision notes and a labelled drawing for each Unit 2 topic.
import { ci, el, re, pa, note, C } from '../../molbio/draw';

export default {
  'bc-carbohydrates': note(['Draw α-D-glucopyranose as a Haworth ring.'], 'Haworth ring of α-D-glucose', [
    pa('M95 100 L125 135 L190 135 L225 100 L195 68 L125 68 Z', C.blue, 4, C.lblue), pa('M125 135 L190 135', C.blue, 6),
    pa('M225 100 V132 M190 135 V165 M95 100 V130 M125 68 V38 M125 135 V112', C.grey, 3),
    ci(225, 138, 7, C.lred, C.red), ci(190, 172, 7, C.lred, C.red), ci(95, 137, 7, C.lred, C.red), ci(125, 30, 7, C.lgreen, C.green), ci(125, 108, 6, C.lred, C.red), ci(195, 68, 8, C.lamber, C.amber),
  ], [[285, 100, 232, 138, 'C-1 anomeric OH', 'Down in α, up in β.'], [30, 30, 120, 30, 'C-6 CH₂OH', 'Up in D-sugars.'], [290, 40, 200, 64, 'Ring oxygen', 'Six-membered pyranose ring.'],
    [20, 150, 90, 138, 'C-4 OH', 'Epimer of galactose.'], [290, 175, 196, 172, 'C-2 OH', 'Epimer of mannose.'], [60, 190, 122, 112, 'C-3 OH', 'Up in glucose.']]),
  'bc-amino-acids-proteins': note(['Draw an amino acid, then show the α-helix with hydrogen bonds.'], 'Amino acid and α-helix', [
    pa('M70 100 L32 100 M70 100 L108 100 M70 100 V66 M70 100 V138', C.grey, 3),
    ci(70, 100, 12, '#FFFFFF', C.grey), ci(26, 100, 10, C.lblue, C.blue), ci(114, 100, 10, C.lred, C.red), ci(70, 60, 6, '#FFFFFF', C.grey), ci(70, 145, 10, C.lgreen, C.green),
    el(230, 40, 45, 11, 'none', C.violet, 3), el(230, 70, 45, 11, 'none', C.violet, 3), el(230, 100, 45, 11, 'none', C.violet, 3), el(230, 130, 45, 11, 'none', C.violet, 3), el(230, 160, 45, 11, 'none', C.violet, 3),
    pa('M200 51 V59 M260 81 V89 M200 111 V119 M260 141 V149', C.amber, 3),
  ], [[20, 40, 26, 92, 'Amino group', 'NH₃⁺ at neutral pH.'], [120, 40, 114, 92, 'Carboxyl group', 'COO⁻ at neutral pH.'], [30, 185, 66, 143, 'R group', 'Decides the class.'],
    [100, 185, 72, 105, 'α-carbon', 'Chiral except in glycine.'], [290, 20, 262, 40, 'α-helix', '3.6 residues per turn.'], [290, 185, 262, 145, 'Hydrogen bond', 'C=O of n to N-H of n+4.']]),
  'bc-lipids-membranes': note(['Draw the bilayer with heads out and tails in, then add proteins.'], 'Fluid mosaic membrane', [
    ...[40, 68, 96, 182, 210, 238, 266, 294].flatMap((x) => [ci(x, 55, 8, C.lamber, C.amber), ci(x, 145, 8, C.lamber, C.amber), pa(`M${x} 63 V100 M${x} 137 V100`, C.grey, 3)]),
    re(125, 38, 34, 124, 8, C.lviolet, C.violet), el(224, 100, 7, 18, C.lgreen, C.green), ci(270, 30, 12, C.lblue, C.blue), pa('M142 38 V20 M142 28 l-9 -8 M142 28 l9 -8', C.green, 2),
  ], [[40, 20, 40, 47, 'Phospholipid head', 'Polar, faces water.'], [20, 185, 40, 105, 'Fatty acid tails', 'Non-polar, face inward.'], [110, 190, 142, 140, 'Integral protein', 'Spans the bilayer; channel or carrier.'],
    [200, 190, 224, 108, 'Cholesterol', 'Controls fluidity.'], [185, 20, 150, 22, 'Glycocalyx', 'Sugar chains on the outer face.'], [300, 30, 282, 30, 'Peripheral protein', 'On the surface only.']]),
  'bc-nucleotides': note(['Draw two antiparallel strands joined by 2 and 3 hydrogen bonds.'], 'DNA base pairs', [
    pa('M90 20 V180 M230 20 V180', C.blue, 5),
    ...[25, 62, 99, 136, 173].flatMap((y) => [ci(90, y, 7, C.lamber, C.amber), ci(230, y, 7, C.lamber, C.amber)]),
    pa('M97 44 H148', C.red, 6), pa('M172 44 H223', C.blue, 6), pa('M152 40 H168 M152 48 H168', C.grey, 2),
    pa('M97 81 H148', C.green, 6), pa('M172 81 H223', C.amber, 6), pa('M152 77 H168 M152 81 H168 M152 85 H168', C.grey, 2),
    pa('M97 118 H148', C.blue, 6), pa('M172 118 H223', C.red, 6), pa('M152 114 H168 M152 122 H168', C.grey, 2),
    pa('M97 155 H148', C.amber, 6), pa('M172 155 H223', C.green, 6), pa('M152 151 H168 M152 155 H168 M152 159 H168', C.grey, 2),
  ], [[40, 20, 90, 22, "5′ end", 'Free phosphate; this strand runs 5′ to 3′.'], [40, 185, 90, 175, "3′ end", 'Free 3′-OH.'], [285, 20, 230, 22, "3′ end", 'Other strand is antiparallel.'],
    [285, 185, 230, 175, "5′ end", 'Free phosphate.'], [20, 100, 92, 100, 'Sugar-phosphate backbone', 'Phosphodiester bonds 3′ to 5′.'], [160, 15, 160, 42, 'A=T pair', 'Two hydrogen bonds.'], [160, 188, 160, 158, 'G≡C pair', 'Three hydrogen bonds.']]),
};
