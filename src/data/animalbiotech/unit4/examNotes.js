// Short revision notes and a labelled drawing for each Unit 4 topic.
import { ci, re, pa, arrow, down, note, C } from '../../molbio/draw';

export default {
  'ab-vaccines-viral': note(['Draw cells on beads in a bioreactor, then harvest, inactivate and fill.'], 'Viral vaccine production flow', [
    re(20, 40, 80, 110, 14, C.lblue, C.blue, 3), ci(45, 80, 8, C.lamber, C.amber), ci(70, 100, 8, C.lamber, C.amber), ci(50, 125, 8, C.lamber, C.amber), ci(78, 70, 3, C.red, C.red), ci(60, 90, 3, C.red, C.red),
    arrow(105, 95, 135), re(140, 60, 40, 70, 6, C.lgreen, C.green), pa('M148 80 H172 M148 95 H172 M148 110 H172', C.green),
    arrow(185, 95, 215), re(220, 70, 28, 50, 6, C.lviolet, C.violet), re(255, 70, 28, 50, 6, C.lred, C.red), re(224, 62, 20, 8, 2, C.grey, C.grey), re(259, 62, 20, 8, 2, C.grey, C.grey),
  ], [[30, 20, 60, 50, 'Bioreactor', 'Cells on microcarriers are infected.'], [75, 175, 70, 125, 'Infected cells', 'Virus multiplies inside.'], [160, 30, 160, 62, 'Purification', 'Filtration and chromatography.'],
    [235, 30, 234, 70, 'Inactivation', 'Formalin or BEI kills the virus.'], [270, 175, 270, 122, 'Vaccine vials', 'Adjuvant added; QC before release.']]),
  'ab-monoclonal-therapeutics': note(['Draw the tank, Protein A column and the antibody Y.'], 'CHO antibody process', [
    re(25, 50, 70, 110, 12, C.lblue, C.blue, 3), ci(45, 90, 7, C.lamber, C.amber), ci(70, 115, 7, C.lamber, C.amber), ci(55, 140, 7, C.lamber, C.amber), pa('M60 25 V50 M30 25 H90', C.grey, 3),
    arrow(100, 105, 135), re(140, 50, 36, 100, 8, C.lgreen, C.green, 3), pa('M145 70 H171 M145 100 H171 M145 130 H171', C.green),
    arrow(182, 105, 212), pa('M255 80 V110 M255 110 L240 135 M255 110 L270 135', C.violet, 5), re(228, 150, 54, 30, 6, C.cream, C.grey),
  ], [[30, 25, 45, 55, 'Fed-batch tank', 'CHO cells secrete the antibody.'], [60, 185, 60, 148, 'CHO cells', 'Suspension, serum-free.'], [165, 25, 158, 52, 'Protein A column', 'Captures the antibody.'],
    [290, 70, 262, 88, 'Antibody', 'Y-shaped, human-like sugars.'], [190, 175, 230, 170, 'Final vial', 'Formulated drug.']]),
  'ab-tissue-engineering': note(['Draw scaffold with pores, seeded cells and bioreactor.'], 'Scaffold, seed, culture', [
    re(20, 60, 80, 80, 6, C.cream, C.amber, 3), ci(40, 85, 7, '#FFFFFF', C.amber), ci(70, 80, 7, '#FFFFFF', C.amber), ci(50, 115, 7, '#FFFFFF', C.amber), ci(82, 118, 7, '#FFFFFF', C.amber), ci(60, 100, 3, C.red, C.red), ci(35, 125, 3, C.red, C.red),
    down(160, 25, 55), arrow(108, 100, 132), re(138, 70, 80, 70, 14, C.lblue, C.blue, 3), re(160, 95, 36, 20, 4, C.lred, C.red),
    arrow(222, 105, 248), pa('M255 140 C255 70 295 70 295 140 Z', C.lgreen, 3, C.lgreen), pa('M255 140 C255 70 295 70 295 140 Z', C.green, 3),
  ], [[40, 30, 45, 62, 'Scaffold', 'Porous and biodegradable.'], [20, 175, 38, 124, 'Seeded cells', 'Attach inside the pores.'], [160, 30, 160, 68, 'Medium in', 'Nutrients and growth factors.'],
    [185, 175, 178, 107, 'Bioreactor', 'Maturation under flow or stress.'], [290, 60, 275, 100, 'Engineered tissue', 'Ready to implant.']]),
  'ab-toxicity-screening': note(['Draw a 96-well plate, fading colour with dose, and the dose-response curve.'], 'Assay plate and IC50 curve', [
    re(15, 40, 150, 100, 10, C.cream, C.grey, 3),
    ci(35, 65, 9, '#7C3AED', C.violet), ci(60, 65, 9, '#7C3AED', C.violet), ci(85, 65, 9, '#A78BFA', C.violet), ci(110, 65, 9, '#C4B5FD', C.violet), ci(135, 65, 9, '#EDE9FE', C.violet),
    ci(35, 95, 9, '#7C3AED', C.violet), ci(60, 95, 9, '#7C3AED', C.violet), ci(85, 95, 9, '#A78BFA', C.violet), ci(110, 95, 9, '#C4B5FD', C.violet), ci(135, 95, 9, '#EDE9FE', C.violet),
    pa('M190 30 V150 H305', C.grey), pa('M195 45 C230 45 235 60 245 90 C255 125 270 135 300 138', C.blue, 3), pa('M195 95 H245 V150', C.red, 1.5),
  ], [[30, 175, 35, 120, 'Control wells', 'Dark purple means 100 per cent viable.'], [120, 175, 135, 120, 'Highest dose', 'Pale: few living cells.'], [180, 20, 195, 40, 'Viability', 'Per cent of control.'],
    [255, 30, 245, 92, 'IC50', 'Dose giving 50 per cent viability.'], [300, 175, 285, 135, 'Dose', 'Plotted on log scale.']]),
  'ab-ethics-regulation': note(['Draw the approval chain with biosafety and patent branches.'], 'Regulatory chart', [
    re(15, 20, 90, 34, 6, C.lblue, C.blue), down(60, 56, 70), re(15, 74, 90, 34, 6, C.lgreen, C.green), down(60, 110, 124), re(15, 128, 90, 34, 6, C.lamber, C.amber),
    arrow(110, 91, 150), re(155, 70, 70, 42, 6, C.lviolet, C.violet), arrow(110, 145, 150), re(155, 125, 70, 36, 6, C.lred, C.red), pa('M230 91 H290 M230 143 H290', C.grey, 2),
  ], [[125, 15, 95, 32, 'Protocol', 'Aim, species, number, pain level.'], [125, 62, 95, 88, 'IAEC', 'Approves each experiment.'], [125, 180, 95, 150, 'CPCSEA', 'Registers and inspects (1964).'],
    [255, 40, 190, 85, 'IBSC, RCGM, GEAC', 'Biosafety for GM work.'], [290, 190, 190, 145, 'Patent Act 3(j)', 'No animal patents in India.']]),
};
