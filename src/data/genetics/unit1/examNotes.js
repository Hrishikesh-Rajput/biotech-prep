// Short revision notes and a labelled drawing for each Unit 1 topic.
import { ci, re, pa, note, C } from '../../molbio/draw';

const sq = (cells, tops, lefts) => [
  ...cells.map(([x, y, f, s]) => re(x, y, 58, 58, 6, f, s)),
  ...tops.map(([x, f, s]) => ci(x, 42, 11, f, s)),
  ...lefts.map(([y, f, s]) => ci(100, y, 11, f, s)),
];

export default {
  'ge-mendel': note(['Draw the Punnett square for Tt x Tt.', 'Give 3 tall : 1 dwarf and 1 : 2 : 1.'], 'Monohybrid F2 Punnett square', sq(
    [[120, 60, C.lgreen, C.green], [180, 60, C.lgreen, C.green], [120, 120, C.lgreen, C.green], [180, 120, C.lamber, C.amber]],
    [[150, C.lblue, C.blue], [210, C.lviolet, C.violet]], [[90, C.lblue, C.blue], [150, C.lviolet, C.violet]],
  ), [[30, 22, 150, 42, 'Gametes of parent 1', 'T and t in equal numbers.'], [30, 175, 100, 150, 'Gametes of parent 2', 'Also T and t.'],
    [30, 62, 135, 75, 'TT tall', 'Homozygous dominant, 1 of 4.'], [290, 110, 209, 89, 'Tt tall', 'Heterozygous, 2 of 4.'], [290, 175, 209, 149, 'tt dwarf', 'Recessive shows, 1 of 4.']]),
  'ge-testcross': note(['Draw Tt x tt.', 'Say the ratio is 1 : 1 and why a tester is used.'], 'Test cross Tt x tt', sq(
    [[120, 60, C.lgreen, C.green], [180, 60, C.lamber, C.amber], [120, 120, C.lgreen, C.green], [180, 120, C.lamber, C.amber]],
    [[150, C.lblue, C.blue], [210, C.lviolet, C.violet]], [[90, C.lviolet, C.violet], [150, C.lviolet, C.violet]],
  ), [[30, 22, 150, 42, 'Unknown parent gametes', 'T and t if it is Tt.'], [30, 100, 100, 90, 'Tester tt', 'Gives only t gametes.'],
    [30, 180, 135, 160, 'Tt tall', 'Half the offspring.'], [290, 40, 209, 89, 'tt dwarf', 'Shows the hidden t.'], [290, 175, 209, 149, 'Ratio 1 : 1', 'Proves the parent is Tt.']]),
  'ge-dominance-variants': note(['Draw red, pink and white flowers.', 'Show the 1 : 2 : 1 F2 bar.'], 'Incomplete dominance in snapdragon', [
    pa('M60 98 V150 M160 98 V150 M260 98 V150', C.green, 3),
    ci(60, 70, 28, '#FCA5A5', C.red), ci(60, 70, 9, C.lamber, C.amber),
    ci(160, 70, 28, '#FBCFE8', '#BE185D'), ci(160, 70, 9, C.lamber, C.amber),
    ci(260, 70, 28, '#FFFFFF', C.grey), ci(260, 70, 9, C.lamber, C.amber),
    re(30, 160, 60, 24, 3, '#FCA5A5', C.red), re(90, 160, 120, 24, 3, '#FBCFE8', '#BE185D'), re(210, 160, 60, 24, 3, '#FFFFFF', C.grey),
  ], [[20, 20, 45, 55, 'Red RR', 'Two R alleles, full pigment.'], [160, 20, 160, 42, 'Pink RW', 'Half the pigment: intermediate.'], [300, 20, 275, 55, 'White WW', 'No pigment.'],
    [300, 130, 240, 172, 'F2 bar 1 : 2 : 1', 'Red : pink : white.']]),
  'ge-epistasis': note(['Draw the 16-box grid.', 'Colour 9 boxes purple and 7 white for 9 : 7.'], 'Complementary genes (9 : 7)', [
    ...Array.from({ length: 16 }, (_, i) => { const r = Math.floor(i / 4), c = i % 4; const p = r < 3 && c < 3; return re(90 + c * 34, 25 + r * 34, 34, 34, 2, p ? C.lviolet : '#FFFFFF', p ? C.violet : C.grey, 1.5); }),
  ], [[20, 30, 125, 60, 'C_P_ purple', '9 of 16: both dominant alleles.'], [300, 30, 209, 60, 'C_pp white', 'Step 2 missing.'],
    [20, 175, 125, 144, 'ccP_ white', 'Step 1 missing.'], [300, 175, 209, 144, 'ccpp white', 'Both steps missing.'], [20, 105, 108, 110, '9 : 7', 'Purple : white ratio.']]),
  'ge-prob-chi-square': note(['Draw the chi-square curve.', 'Shade the 5 percent rejection tail.'], 'Chi-square distribution', [
    pa('M40 15 V175 H305', C.grey), pa('M210 163 C235 170 270 173 300 174 V175 H210 Z', C.red, 2, C.lred),
    pa('M42 172 C50 60 75 25 105 45 C140 70 160 140 200 160 C230 168 270 173 300 174', C.blue, 3), pa('M210 163 V70', C.red, 2),
  ], [[75, 20, 90, 38, 'Chi-square curve', 'Chance of each value.'], [120, 188, 130, 150, 'Acceptance region', 'Below table value: accept.'],
    [250, 50, 210, 100, 'Critical value', 'Table value at p = 0.05.'], [290, 130, 255, 170, 'Rejection region', '5 percent tail: reject.'], [300, 188, 285, 176, 'Chi-square axis', 'Increasing value.']]),
};
