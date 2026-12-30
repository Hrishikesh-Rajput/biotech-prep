// Short revision notes and a labelled drawing for each Unit 4 topic.
import { ci, re, pa, arrow, down, note, C } from '../../molbio/draw';

const up = (x, y1, y2) => pa(`M${x} ${y1} V${y2} l-5 6 m5 -6 l5 6`, '#334155', 2.5);

export default {
  'bc-carb-metabolism': note(['Draw the glycolysis chain with the three irreversible enzymes.', 'Write net 2 ATP and 2 NADH.'], 'Glycolysis outline', [
    ci(30, 95, 18, C.lblue, C.blue), ci(80, 95, 18, C.lblue, C.blue), ci(130, 95, 18, C.lblue, C.blue), ci(180, 95, 18, C.lamber, C.amber), ci(230, 95, 18, C.lamber, C.amber), ci(285, 95, 20, C.lgreen, C.green),
    arrow(50, 95, 60), arrow(100, 95, 110), arrow(150, 95, 160), arrow(200, 95, 210), arrow(250, 95, 263),
  ], [[30, 40, 30, 78, 'Glucose', '6 carbons.'], [55, 150, 55, 97, 'Hexokinase', 'Uses ATP; first irreversible step.'],
    [105, 40, 105, 97, 'PFK-1', 'Main control step; uses ATP.'], [205, 150, 205, 97, 'Aldolase split', 'Gives two 3-carbon sugars.'],
    [255, 40, 257, 97, 'Pyruvate kinase', 'Makes ATP; third irreversible step.'], [290, 150, 285, 116, 'Pyruvate', 'End product; net 2 ATP, 2 NADH.']]),
  'bc-oxidative-phosphorylation': note(['Draw complexes I to IV, Q, cyt c and ATP synthase.', 'Mark H+ pumped: 4, 4, 2.'], 'Electron transport chain', [
    re(8, 85, 304, 26, 4, C.lamber, C.amber),
    re(15, 68, 42, 60, 6, C.lblue, C.blue), re(70, 76, 34, 44, 6, C.lgreen, C.green), re(125, 68, 42, 60, 6, C.lblue, C.blue), re(190, 68, 42, 60, 6, C.lblue, C.blue),
    ci(113, 98, 6, C.lviolet, C.violet), ci(178, 56, 7, C.lred, C.red),
    re(266, 62, 16, 46, 3, C.cream, C.grey), ci(274, 50, 18, C.lred, C.red),
    pa('M60 98 H66', C.red, 2), up(36, 66, 28), up(146, 66, 28), up(211, 66, 28), down(274, 5, 30),
  ], [[36, 185, 36, 128, 'Complex I', 'NADH dehydrogenase; pumps 4 H+.'], [87, 185, 87, 120, 'Complex II', 'Succinate DH; no H+ pumped.'],
    [146, 185, 146, 128, 'Complex III', 'Cyt bc1; pumps 4 H+.'], [211, 185, 211, 128, 'Complex IV', 'Cyt c oxidase; pumps 2 H+, makes H2O.'],
    [250, 185, 270, 108, 'ATP synthase', 'H+ flow makes ATP.'], [113, 40, 113, 92, 'Q', 'Carries electrons from I and II to III.'], [190, 20, 178, 50, 'Cytochrome c', 'Carries electrons from III to IV.']]),
  'bc-lipid-metabolism': note(['Draw a zigzag fatty acid cut between the α and β carbons.', 'Show the four steps of one cycle.'], 'Beta oxidation cycle', [
    pa('M30 140 l18 -24 l18 24 l18 -24 l18 24 l18 -24 l18 24 l18 -24 l18 24', C.blue, 3),
    ci(22, 146, 10, C.lred, C.red), ci(66, 140, 6, C.amber, C.amber), pa('M57 105 V165', C.red, 2),
    ci(50, 60, 18, C.lamber, C.amber), up(52, 100, 80),
    re(215, 12, 85, 30, 6, C.lblue, C.blue), re(215, 56, 85, 30, 6, C.lgreen, C.green), re(215, 100, 85, 30, 6, C.lblue, C.blue), re(215, 144, 85, 30, 6, C.lamber, C.amber),
    down(257, 42, 56), down(257, 86, 100), down(257, 130, 144),
  ], [[10, 175, 22, 148, 'CoA end', 'Acyl-CoA carbonyl end.'], [95, 175, 66, 144, 'β-carbon', 'Carbon 3, oxidised.'],
    [100, 100, 58, 130, 'Cleavage', 'Thiolase cuts here.'], [90, 40, 66, 55, 'Acetyl-CoA', '2C unit released to TCA.'],
    [195, 27, 216, 27, 'Dehydrogenation', 'FAD gives FADH2.'], [195, 71, 216, 71, 'Hydration', 'Water added.'],
    [195, 115, 216, 115, 'Dehydrogenation', 'NAD+ gives NADH.'], [195, 159, 216, 159, 'Thiolysis', 'CoA releases acetyl-CoA.']]),
  'bc-amino-acid-metabolism': note(['Draw the urea cycle as a ring.', 'Mark mitochondrion and cytosol steps.'], 'Urea cycle', [
    re(75, 40, 170, 40, 12, C.lblue, C.blue, 1.5),
    ci(100, 60, 14, C.lamber, C.amber), ci(220, 60, 14, C.lamber, C.amber), ci(220, 140, 14, C.lgreen, C.green), ci(100, 140, 14, C.lgreen, C.green),
    arrow(116, 60, 204), down(220, 76, 124), arrow(204, 140, 116), up(100, 124, 76),
    pa('M86 140 H35', C.red, 2.5), ci(25, 140, 10, C.lred, C.red),
    ci(160, 18, 9, C.lviolet, C.violet), down(160, 28, 55), up(160, 172, 146), ci(160, 178, 8, C.lviolet, C.violet),
  ], [[100, 20, 100, 48, 'Ornithine', 'Takes carbamoyl group (OTC).'], [270, 30, 224, 50, 'Citrulline', 'Leaves mitochondrion.'],
    [275, 175, 232, 148, 'Argininosuccinate', 'Aspartate adds second N.'], [100, 185, 100, 154, 'Arginine', 'Released with fumarate.'],
    [40, 100, 26, 130, 'Urea', 'Made by arginase.'], [200, 12, 168, 18, 'Carbamoyl-P', 'From NH4+, CO2, 2 ATP (CPS-I).'],
    [200, 190, 160, 178, 'Aspartate', 'Enters the cytosol step.']]),
};
