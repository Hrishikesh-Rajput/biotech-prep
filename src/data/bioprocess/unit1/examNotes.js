// Short revision notes and a labelled drawing for each Unit 1 topic.
import { ci, re, pa, arrow, down, note, C } from '../../molbio/draw';

export default {
  'bp-introduction': note(['Draw the block flow from raw material to product.'], 'Bioprocess block flow', [
    re(8, 80, 52, 40, 6, C.lamber, C.amber), arrow(62, 100, 80), re(82, 80, 52, 40, 6, C.lblue, C.blue), arrow(136, 100, 154),
    re(156, 70, 56, 60, 8, C.lgreen, C.green), arrow(214, 100, 232), re(234, 80, 76, 40, 6, C.lviolet, C.violet),
    pa('M8 150 H134 M156 150 H310', C.grey, 3),
  ], [[34, 30, 34, 78, 'Raw materials', 'Molasses, starch, salts.'], [108, 30, 108, 78, 'Sterilise', 'Medium and air.'], [184, 30, 184, 68, 'Bioreactor', 'Cells make the product.'],
    [272, 30, 272, 78, 'Recovery', 'Separate and purify.'], [70, 180, 70, 152, 'Upstream', 'Before the reactor end.'], [260, 180, 260, 152, 'Downstream', 'After the reactor.']]),
  'bp-balances': note(['Draw the box, mark in and out, write the balance.'], 'System with streams', [
    re(100, 50, 120, 100, 8, C.lblue, C.blue, 3), arrow(30, 80, 98), arrow(222, 80, 295), arrow(30, 125, 98), down(160, 10, 48), down(160, 152, 190),
  ], [[20, 20, 60, 78, 'Input stream 1', 'F1 with concentration C1.'], [20, 175, 60, 123, 'Input stream 2', 'F2 with concentration C2.'], [250, 30, 260, 78, 'Output', 'F out, the mixed stream.'],
    [160, 100, 160, 100, 'System', 'Boundary of the balance.'], [220, 20, 162, 25, 'Heat or air in', 'Energy input.'], [220, 180, 162, 175, 'Heat out', 'Cooling water.']]),
  'bp-growth-stoichiometry': note(['Write the growth equation and balance C, H, O, N.'], 'Growth equation', [
    re(15, 70, 70, 30, 6, C.lamber, C.amber), re(95, 70, 40, 30, 6, C.lblue, C.blue), re(145, 70, 40, 30, 6, C.lblue, C.blue),
    arrow(190, 85, 208), re(210, 50, 100, 30, 6, C.lgreen, C.green), re(210, 90, 100, 30, 6, C.lred, C.red), re(210, 130, 100, 30, 6, C.lviolet, C.violet),
  ], [[40, 30, 50, 68, 'Substrate', 'Glucose, gamma = 4.'], [115, 30, 115, 68, 'Oxygen', 'a mol; gives Yx/O2.'], [165, 120, 165, 100, 'Ammonia', 'Nitrogen source, b mol.'],
    [290, 20, 262, 52, 'Biomass', 'CH1.8O0.5N0.2, c mol.'], [195, 185, 240, 122, 'CO2', 'd mol; RQ = d / a.'], [290, 185, 270, 160, 'Water', 'e mol.']]),
  'bp-sterilization-design': note(['Plot ln N against time; slope is -kd.'], 'Thermal death plot', [
    pa('M45 15 V175 H305', C.grey), pa('M50 30 L270 160', C.red, 4), pa('M50 30 H300', C.blue, 2), pa('M270 160 V175', C.grey, 2),
    ci(50, 30, 5, C.blue, C.blue), ci(270, 160, 5, C.red, C.red),
  ], [[20, 20, 45, 20, 'ln N', 'Vertical axis.'], [120, 15, 120, 30, 'N0', 'Starting spores.'], [160, 60, 160, 95, 'Straight line', 'First order; slope -kd.'],
    [290, 130, 270, 158, 'N', 'Survivors at time t.'], [160, 190, 160, 176, 'Time', 'Holding time t.']]),
};
