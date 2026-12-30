// Short revision notes and a labelled drawing for each Unit 2 topic.
import { ci, re, pa, arrow, down, note, C } from '../../molbio/draw';

export default {
  'bp-growth-kinetics': note(['Draw the Monod curve with axes, μmax and Ks.'], 'Monod curve', [
    pa('M45 15 V175 H305', C.grey), pa('M45 35 H300', C.grey, 1.5), pa('M45 105 H130 V175', C.amber, 1.5),
    pa('M45 175 C60 125 95 112 130 105 S215 80 300 65', C.blue, 4),
  ], [[20, 20, 45, 35, 'μmax', 'Maximum growth rate.'], [20, 105, 45, 105, 'μmax/2', 'Half of the maximum.'], [130, 192, 130, 175, 'Ks', 'S at half μmax.'],
    [200, 125, 215, 82, 'μ = μmax S/(Ks+S)', 'Saturating curve.'], [290, 192, 290, 175, 'S', 'Limiting substrate g/L.'], [20, 150, 45, 150, 'μ', 'Per hour.']]),
  'bp-product-kinetics': note(['Draw qp against μ as a straight line.'], 'Luedeking-Piret plot', [
    pa('M45 15 V175 H305', C.grey), pa('M45 130 L280 40', C.blue, 4), pa('M45 130 H280', C.grey, 1.5), pa('M45 175 L200 100', C.green, 2),
  ], [[20, 20, 45, 20, 'qp', 'Specific production rate.'], [290, 192, 290, 175, 'μ', 'Specific growth rate.'], [20, 130, 45, 130, 'β', 'Intercept: non-growth part.'],
    [200, 40, 200, 70, 'Slope α', 'Growth-associated part.'], [120, 185, 140, 94, 'Mixed', 'qp = αμ + β.'], [230, 140, 190, 105, 'Growth only', 'Line through origin.']]),
  'bp-enzyme-reactors': note(['Draw a CSTR and a PFR with inlet and outlet.'], 'CSTR and packed bed', [
    re(25, 55, 90, 90, 14, C.lblue, C.blue), pa('M70 40 V120 M50 120 H90', C.grey, 3), down(70, 15, 55), arrow(115, 130, 150),
    re(190, 60, 100, 70, 4, C.lamber, C.amber), ci(210, 80, 7, C.lred, C.red), ci(235, 100, 7, C.lred, C.red), ci(260, 80, 7, C.lred, C.red), ci(215, 115, 7, C.lred, C.red), ci(265, 112, 7, C.lred, C.red),
    arrow(160, 95, 188), arrow(292, 95, 315),
  ], [[20, 20, 70, 30, 'Feed S0', 'Substrate enters.'], [20, 175, 70, 120, 'Stirrer', 'CSTR is well mixed.'], [135, 170, 90, 145, 'CSTR', 'Outlet S everywhere.'],
    [200, 170, 235, 128, 'Packed bed', 'Immobilized enzyme beads.'], [230, 30, 240, 80, 'Bead', 'Substrate diffuses in.'], [300, 30, 300, 90, 'Product', 'PFR gives lower S out.']]),
  'bp-culture-modes': note(['Draw X, S and D crit for the chemostat.'], 'Chemostat steady state', [
    pa('M45 15 V175 H305', C.grey), pa('M45 60 H200 C230 60 250 100 262 175', C.green, 4), pa('M45 175 H150 C200 172 240 110 262 20', C.red, 4), pa('M262 15 V175', C.grey, 2),
  ], [[20, 20, 45, 20, 'g/L', 'Concentration.'], [290, 192, 290, 175, 'D', 'Dilution rate per hour.'], [100, 30, 120, 60, 'X', 'Biomass, X = Y(S0 - S).'],
    [100, 150, 100, 174, 'S', 'Low until near Dcrit.'], [262, 192, 262, 175, 'Dcrit', 'Washout begins.'], [290, 100, 262, 100, 'Washout', 'X falls to zero.']]),
};
