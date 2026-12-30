// Short revision notes and a labelled drawing for each Unit 5 topic.
import { el, ci, re, pa, arrow, down, note, C } from '../draw';

export default {
  'mb-lac-operon': note(['Draw both states: lactose absent and present.', 'Add CAP-cAMP for glucose absent.'], 'Lac operon', [
    pa('M10 130 H310', C.grey, 4), re(20, 117, 40, 26, 3, C.lviolet, C.violet), re(80, 117, 35, 26, 3, C.lamber, C.amber), re(118, 117, 30, 26, 3, C.lred, C.red),
    re(152, 117, 55, 26, 3, C.lblue, C.blue), re(210, 117, 45, 26, 3, C.lgreen, C.green), re(258, 117, 40, 26, 3, C.lblue, C.blue), el(133, 65, 24, 18, C.lred, C.red),
  ], [[40, 180, 40, 143, 'lacI', 'Makes the repressor.'], [80, 75, 95, 118, 'Promoter', 'Polymerase binds.'], [125, 180, 133, 143, 'Operator', 'Repressor binds.'],
    [190, 40, 150, 58, 'Repressor', 'Blocks when no lactose.'], [180, 180, 180, 143, 'lacZ', 'Beta-galactosidase.'], [235, 80, 232, 118, 'lacY', 'Permease.'], [295, 180, 278, 143, 'lacA', 'Transacetylase.']]),
  'mb-trp-operon': note(['Draw terminator and antiterminator hairpins.', 'State that trp is repressible.'], 'Attenuator hairpins', [
    pa('M20 160 H70 V90 q10 -18 20 0 V160 H120 V60 q10 -18 20 0 V160 H175', C.red, 4), pa('M195 160 H215 V60 q10 -18 20 0 V160 H250 q8 0 16 0 H305', C.blue, 4),
  ], [[30, 120, 40, 160, 'Leader RNA', 'Has two Trp codons.'], [80, 35, 80, 80, 'Pause hairpin', 'Regions 1 and 2.'], [150, 30, 132, 55, 'Terminator', 'Regions 3 and 4.'],
    [265, 35, 228, 55, 'Antiterminator', 'Regions 2 and 3.'], [290, 185, 270, 160, 'Structural genes', 'Follow if not terminated.']]),
  'mb-euk-regulation': note(['List control levels in order.', 'Contrast open and closed chromatin.'], 'Closed and open chromatin', [
    pa('M15 55 H305', C.blue, 3), ci(60, 55, 18, C.lviolet, C.violet), ci(98, 55, 18, C.lviolet, C.violet), ci(136, 55, 18, C.lviolet, C.violet),
    pa('M15 145 H305', C.blue, 3), ci(60, 145, 18, C.lviolet, C.violet), ci(245, 145, 18, C.lviolet, C.violet), el(150, 130, 30, 16, C.lgreen, C.green),
    pa('M60 127 l8 -16', C.amber, 3), ci(70, 108, 6, C.lamber, C.amber), ci(98, 30, 6, C.lred, C.red),
  ], [[220, 25, 136, 45, 'Closed chromatin', 'Silent.'], [40, 20, 93, 30, 'Methyl mark', 'Often silencing.'], [30, 95, 66, 108, 'Acetyl mark', 'Opens chromatin.'],
    [150, 185, 150, 140, 'Transcription factor', 'Binds open DNA.'], [290, 185, 250, 160, 'Nucleosome', 'DNA on histones.']]),
  'mb-rnai': note(['Order: dsRNA, Dicer, RISC, target.', 'Contrast cleavage with repression.'], 'RNA interference pathway', [
    pa('M15 35 H95 M15 47 H95', C.red, 4), down(55, 58, 88), el(55, 110, 35, 20, C.lamber, C.amber), arrow(95, 110, 125),
    pa('M135 104 H175 M135 116 H175', C.red, 4), arrow(185, 110, 215), el(255, 105, 40, 30, C.lviolet, C.violet), pa('M230 108 H280', C.red, 4), pa('M190 150 H305', C.blue, 4), pa('M250 140 l10 20', C.grey, 3),
  ], [[130, 25, 95, 38, 'Double-stranded RNA', 'The trigger.'], [30, 165, 45, 128, 'Dicer', 'Cuts it.'], [155, 60, 155, 102, 'siRNA', 'About 22 nt.'],
    [285, 50, 270, 80, 'RISC', 'Holds the guide strand.'], [180, 185, 200, 150, 'Target mRNA', 'Matched by the guide.'], [285, 185, 258, 156, 'Cut site', 'Message destroyed.']]),
  pcr: note(['Draw three temperature steps.', 'Give the 2 to the power n formula.', 'List every ingredient.'], 'PCR temperature cycle', [
    pa('M40 20 V175 H305', C.grey), pa('M45 150 L75 45 H115 L145 135 H190 L215 85 H260 L290 45', C.red, 4),
  ], [[20, 45, 40, 35, 'Temperature', 'Changes each step.'], [95, 20, 95, 45, 'Denaturation', 'About 95 °C.'], [165, 170, 165, 135, 'Annealing', '50 to 65 °C.'],
    [240, 130, 237, 85, 'Extension', 'About 72 °C.'], [295, 90, 285, 52, 'Next cycle', 'Repeat 25 to 35 times.']]),
  'mb-gel-blotting': note(['Mark the electrodes correctly.', 'Draw the transfer stack.'], 'DNA gel', [
    re(60, 30, 200, 145, 6, C.lblue, C.blue), re(80, 40, 30, 8, 1, C.grey, C.grey), re(145, 40, 30, 8, 1, C.grey, C.grey), re(210, 40, 30, 8, 1, C.grey, C.grey),
    pa('M80 75 h30 M80 105 h30 M80 130 h30 M80 155 h30', C.grey, 4), pa('M145 105 h30', C.red, 5), pa('M210 75 h30 M210 155 h30', C.red, 5),
  ], [[30, 25, 80, 44, 'Well', 'Sample is loaded.'], [30, 130, 80, 130, 'Size ladder', 'Known sizes.'], [290, 30, 260, 35, 'Negative end', 'Cathode near the wells.'],
    [290, 175, 260, 170, 'Positive end', 'DNA moves towards it.'], [290, 75, 240, 75, 'Large fragment', 'Moves slowly.'], [185, 190, 225, 155, 'Small fragment', 'Moves farthest.']]),
  'mb-sequencing': note(['Explain ddNTP termination.', 'Read the gel from the smallest fragment.'], 'Sanger fragments', [
    pa('M30 40 H70', C.blue, 5), ci(76, 40, 6, C.lred, C.red), pa('M30 70 H105', C.blue, 5), ci(111, 70, 6, C.lgreen, C.green), pa('M30 100 H140', C.blue, 5), ci(146, 100, 6, C.lamber, C.amber),
    arrow(165, 70, 195), pa('M200 160 q10 0 15 -90 q5 90 15 90 q10 0 15 -90 q5 90 15 90 q10 0 15 -90 q5 90 15 90', C.violet, 3),
  ], [[40, 15, 40, 40, 'Primer extension', 'Copying starts here.'], [130, 25, 82, 40, 'ddNTP', 'Ends the chain.'], [60, 145, 90, 100, 'Fragments', 'Different lengths.'],
    [265, 30, 245, 72, 'Peaks', 'One per base.'], [230, 190, 215, 160, 'Trace', 'Read in order.']]),
  'mb-recombinant': note(['Draw cut, ligate, transform, select.', 'Label ori, marker and cloning site.'], 'Cloning into a plasmid', [
    ci(70, 70, 45, 'none', C.blue, 6), pa('M45 33 A45 45 0 0 1 95 33', C.cream, 8), pa('M30 140 H110', C.red, 6), arrow(130, 90, 170),
    ci(220, 80, 45, 'none', C.blue, 6), pa('M195 43 A45 45 0 0 1 245 43', C.red, 8), el(230, 160, 70, 30, C.cream, C.amber), ci(230, 160, 12, 'none', C.blue, 3),
  ], [[20, 15, 62, 27, 'Cut site', 'Opened by the enzyme.'], [20, 180, 40, 140, 'Gene insert', 'Same sticky ends.'], [150, 40, 150, 88, 'Ligase step', 'Joins them.'],
    [290, 30, 245, 45, 'Recombinant plasmid', 'Vector plus gene.'], [140, 180, 165, 165, 'Host cell', 'Copies the plasmid.']]),
};
