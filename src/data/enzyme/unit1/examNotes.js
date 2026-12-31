// Short revision notes and a labelled drawing for each Unit 1 topic.
import { ci, el, re, pa, arrow, note, C } from '../../molbio/draw';

export default {
  'en-classification-units': note(['Draw six boxes numbered 1 to 6 and name the class and the reaction type.'], 'Six enzyme classes', [
    re(30, 25, 80, 60, 8, C.lred, C.red), re(120, 25, 80, 60, 8, C.lamber, C.amber), re(210, 25, 80, 60, 8, C.lblue, C.blue),
    re(30, 110, 80, 60, 8, C.lgreen, C.green), re(120, 110, 80, 60, 8, C.lviolet, C.violet), re(210, 110, 80, 60, 8, C.cream, C.grey),
    pa('M45 55 h50 M45 55 l8 -6 m-8 6 l8 6', C.red), pa('M135 55 h20 M165 55 h20 M135 45 v20', C.amber), pa('M225 45 l30 20 M225 65 l30 -20', C.blue),
    pa('M45 140 l50 0 M70 125 l0 30', C.green), pa('M140 140 q20 -25 40 0 q-20 25 -40 0', C.violet), pa('M225 140 h20 M255 140 h20', C.grey),
  ], [[18, 15, 40, 30, '1 Oxidoreductase', 'Electron or hydrogen transfer.'], [215, 12, 150, 30, '2 Transferase', 'Moves a group.'],
    [300, 12, 250, 30, '3 Hydrolase', 'Cleaves with water.'], [18, 185, 40, 150, '4 Lyase', 'Splits without water.'],
    [160, 188, 150, 150, '5 Isomerase', 'Rearranges one molecule.'], [300, 188, 250, 150, '6 Ligase', 'Joins using ATP.']]),
  'en-sources': note(['Compare plant, animal and microbe; show enzymes inside and outside the cell.'], 'Enzyme sources and secretion', [
    el(50, 55, 30, 18, C.lgreen, C.green), pa('M20 75 L50 55', C.green), ci(50, 140, 28, C.lred, C.red),
    el(210, 100, 70, 45, C.lblue, C.blue, 3), ci(190, 95, 5, C.amber, C.amber), ci(215, 110, 5, C.amber, C.amber), ci(235, 90, 5, C.amber, C.amber),
    ci(290, 60, 5, C.violet, C.violet), ci(300, 100, 5, C.violet, C.violet), ci(290, 140, 5, C.violet, C.violet),
    pa('M280 100 H300', C.grey, 2), arrow(90, 100, 135),
  ], [[20, 15, 50, 55, 'Plant tissue', 'Papain, bromelain.'], [20, 185, 50, 140, 'Animal organ', 'Trypsin, chymosin.'],
    [130, 20, 190, 80, 'Intracellular enzyme', 'Inside the cell.'], [160, 180, 210, 135, 'Microbial cell', 'Fast growth, cheap media.'],
    [300, 25, 290, 58, 'Extracellular enzyme', 'Secreted into broth.']]),
  'en-extraction': note(['Draw the five-step flow from cells to concentrated extract.'], 'Extraction flowchart', [
    re(8, 70, 48, 60, 6, C.lgreen, C.green), re(68, 70, 48, 60, 6, C.lamber, C.amber), re(128, 70, 48, 60, 6, C.lblue, C.blue),
    re(188, 70, 48, 60, 6, C.lviolet, C.violet), re(248, 70, 48, 60, 6, C.lred, C.red),
    ci(32, 100, 14, '#FFFFFF', C.green), pa('M80 85 l12 15 l-12 15 M104 85 l-12 15 l12 15', C.amber), pa('M140 80 V115 H164 V80', C.blue, 3), re(141, 108, 22, 7, 0, C.grey, C.grey),
    pa('M205 85 h14 M205 100 h20 M205 115 h12', C.violet), pa('M262 90 H282 V120 H262 Z', C.red, 3),
    arrow(58, 100, 66), arrow(118, 100, 126), arrow(178, 100, 186), arrow(238, 100, 246),
  ], [[32, 30, 32, 85, 'Harvest cells', 'Centrifuge or filter.'], [92, 165, 92, 120, 'Disrupt cells', 'Beads, homogeniser, lysozyme.'],
    [152, 30, 152, 80, 'Remove debris', 'Pellet; keep supernatant.'], [212, 165, 212, 118, 'Remove nucleic acids', 'Streptomycin, DNase.'],
    [272, 30, 272, 90, 'Concentrate', 'Ultrafiltration.']]),
  'en-purification': note(['Plot specific activity rising and yield falling across the steps.'], 'Purification train', [
    pa('M40 15 V170 H305', C.grey), re(60, 150, 30, 20, 0, C.lblue, C.blue), re(115, 120, 30, 50, 0, C.lblue, C.blue),
    re(170, 80, 30, 90, 0, C.lblue, C.blue), re(225, 25, 30, 145, 0, C.lblue, C.blue),
    pa('M75 30 L130 50 L185 95 L240 125', C.red, 3), ci(75, 30, 4, C.red, C.red), ci(130, 50, 4, C.red, C.red), ci(185, 95, 4, C.red, C.red), ci(240, 125, 4, C.red, C.red),
  ], [[20, 20, 40, 20, 'Axis', 'Specific activity and percent yield.'], [75, 190, 75, 160, 'Crude extract', 'Fold 1, yield 100 percent.'],
    [130, 190, 130, 150, 'Ion exchange', 'Separates by charge.'], [185, 190, 185, 130, 'Affinity or HIC', 'Selective binding.'],
    [240, 190, 240, 100, 'Gel filtration', 'Polishing by size.'], [290, 65, 205, 108, 'Yield line', 'Falls at each step.']]),
  'en-assays-stability': note(['Draw product against time, mark the straight initial part and the plateau.'], 'Progress curve', [
    pa('M45 15 V170 H305', C.grey), pa('M50 165 C80 120 110 85 150 65 C200 45 240 40 295 38', C.blue, 4), pa('M50 165 L120 62', C.red, 3),
    pa('M240 40 V170', C.grey, 1), ci(120, 62, 4, C.red, C.red),
  ], [[20, 25, 45, 25, 'Product', 'Absorbance or concentration.'], [175, 190, 175, 170, 'Time', 'Minutes.'], [70, 85, 85, 118, 'Initial slope', 'Gives the rate in U.'],
    [210, 90, 190, 55, 'Curve flattens', 'Substrate used or inhibition.'], [290, 100, 245, 40, 'Plateau', 'Not used for activity.']]),
};
