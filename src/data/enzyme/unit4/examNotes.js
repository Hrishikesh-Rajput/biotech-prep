// Short revision notes and a labelled drawing for each Unit 4 topic.
import { ci, el, re, pa, arrow, note, C } from '../../molbio/draw';

export default {
  'en-carbohydrases': note(['Draw the starch to HFCS flow with the enzyme on each arrow.'], 'Starch to HFCS', [
    ci(35, 100, 24, C.lamber, C.amber), ci(115, 100, 20, C.lgreen, C.green), ci(195, 100, 20, C.lblue, C.blue), ci(275, 100, 24, C.lred, C.red),
    arrow(62, 100, 90), arrow(138, 100, 170), arrow(218, 100, 247),
  ], [[35, 30, 35, 78, 'Starch', 'Long chain of glucose.'], [115, 30, 115, 82, 'Dextrins', 'Short chains from liquefaction.'],
    [195, 30, 195, 82, 'Glucose', 'Syrup after saccharification.'], [275, 30, 275, 78, 'Fructose', 'About 42 percent after isomerization.'],
    [76, 170, 76, 105, 'Alpha-amylase', 'Cuts inside, about 105 °C.'], [156, 170, 154, 105, 'Glucoamylase', 'Releases glucose, pH 4 to 4.5.'],
    [236, 170, 233, 105, 'Glucose isomerase', 'Immobilized in a column.']]),
  'en-proteases-lipases': note(['Show a protease cutting a peptide bond.'], 'Protease cutting a protein', [
    el(160, 55, 60, 32, C.lblue, C.blue), pa('M145 80 L160 62 L175 80 Z', '#FFFFFF', 2, '#FFFFFF'),
    ci(40, 130, 14, C.lamber, C.amber), ci(80, 130, 14, C.lamber, C.amber), ci(120, 130, 14, C.lamber, C.amber), ci(160, 130, 14, C.lred, C.red),
    ci(215, 140, 14, C.lgreen, C.green), ci(255, 140, 14, C.lgreen, C.green), ci(295, 140, 14, C.lgreen, C.green),
    pa('M54 130 H66 M94 130 H106 M134 130 H146 M229 140 H241 M269 140 H281', C.grey, 3), pa('M174 132 L201 138', C.red, 3),
  ], [[30, 25, 105, 50, 'Protease', 'Enzyme with a cleft.'], [290, 25, 162, 70, 'Active site', 'Binds the peptide bond.'],
    [185, 185, 187, 135, 'Bond cut', 'Water splits the peptide bond.'], [60, 185, 80, 145, 'N-terminal piece', 'Peptide fragment.'],
    [275, 185, 255, 155, 'C-terminal piece', 'Soluble peptide.']]),
  'en-clinical-enzymes': note(['Draw the serum enzyme curves after a heart attack.'], 'Diagnostic pattern', [
    pa('M45 15 V175 H305', C.grey), pa('M50 170 C70 170 80 50 110 50 C140 50 150 170 190 170', C.red, 4),
    pa('M50 170 C90 170 120 110 170 90 C220 75 250 120 300 160', C.blue, 4),
  ], [[20, 30, 45, 30, 'Serum activity', 'Vertical axis.'], [110, 20, 110, 50, 'CK-MB peak', 'Rises in 3 to 6 h, peaks at 12 to 24 h.'],
    [230, 40, 215, 85, 'LDH', 'Peaks later and stays high longer.'], [290, 190, 290, 175, 'Time', 'Hours to days after the attack.'],
    [60, 130, 80, 150, 'Normal range', 'Baseline before injury.']]),
  'en-biosensors': note(['Draw the four parts of a biosensor in order.'], 'Enzyme biosensor parts', [
    ci(42, 45, 10, C.lamber, C.amber), re(15, 70, 55, 60, 6, C.lgreen, C.green), re(95, 70, 55, 60, 6, C.lblue, C.blue),
    re(175, 70, 55, 60, 6, C.lamber, C.amber), re(255, 70, 55, 60, 6, C.cream, C.grey),
    arrow(72, 100, 93), arrow(152, 100, 173), arrow(232, 100, 253), pa('M265 115 L275 100 L285 108 L300 85', C.red, 2),
  ], [[42, 20, 42, 38, 'Analyte', 'Glucose in the sample.'], [42, 170, 42, 132, 'Bioreceptor', 'Glucose oxidase layer.'],
    [122, 170, 122, 132, 'Transducer', 'Electrode gives current.'], [202, 170, 202, 132, 'Signal processor', 'Amplifies the signal.'],
    [282, 170, 282, 132, 'Display', 'Shows the concentration.']]),
  'en-non-aqueous-green': note(['Draw an enzyme with its water layer in an organic solvent.'], 'Reaction in organic solvent', [
    re(20, 25, 170, 150, 10, C.lamber, C.amber), ci(105, 100, 34, C.lblue, C.blue), ci(105, 100, 22, C.lviolet, C.violet),
    ci(45, 55, 7, C.lred, C.red), ci(160, 60, 7, C.lgreen, C.green), ci(50, 150, 7, C.lgreen, C.green), ci(160, 145, 7, C.lred, C.red),
    arrow(200, 100, 235), re(240, 80, 65, 40, 8, C.lgreen, C.green),
  ], [[45, 10, 105, 30, 'Organic solvent', 'High log P, such as hexane.'], [190, 190, 135, 120, 'Water layer', 'Essential thin layer.'],
    [105, 190, 105, 105, 'Enzyme', 'Lipase powder or immobilized.'], [25, 190, 47, 145, 'Substrates', 'Acid and alcohol.'],
    [272, 170, 272, 122, 'Ester', 'Synthesis, not hydrolysis.']]),
};
