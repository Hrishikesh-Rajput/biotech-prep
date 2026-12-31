// Short revision notes and a labelled drawing for each Unit 2 topic.
import { ci, re, pa, arrow, down, note, C } from '../../molbio/draw';

export default {
  'ib-alcohols-solvents': note(['Draw glucose to ethanol with CO2 and the glycerol side branch.'], 'Ethanol, glycerol and ABE flow', [
    re(10, 20, 60, 36, 6, C.lamber, C.amber), re(130, 20, 70, 36, 6, C.lblue, C.blue), re(250, 20, 60, 36, 6, C.lgreen, C.green),
    arrow(72, 38, 126), arrow(202, 38, 246), down(165, 58, 95), re(130, 98, 70, 34, 6, C.lviolet, C.violet),
    pa('M45 58 V150 H125', C.red, 2.5), re(130, 140, 70, 34, 6, C.lred, C.red), arrow(202, 157, 246), re(250, 140, 60, 34, 6, C.cream, C.amber),
  ], [[40, 8, 40, 22, 'Glucose', 'Sugar feed.'], [165, 8, 165, 22, 'Pyruvate', 'End of glycolysis.'], [280, 8, 280, 22, 'Ethanol + CO2', '0.511 g per g.'],
    [235, 110, 202, 115, 'Acetaldehyde', 'Trapped by sulphite in the glycerol process.'], [165, 190, 165, 174, 'Glycerol', 'From DHAP.'], [290, 190, 285, 174, 'Butanol', 'ABE 3:6:1 phase.']]),
  'ib-organic-acids': note(['Show the TCA cycle with citrate leaving.'], 'TCA cycle overflow for citric acid', [
    ci(160, 105, 55, C.lamber, C.amber, 4), ci(160, 105, 34, '#FFFFFF', C.amber), arrow(10, 105, 100), down(160, 12, 48), re(255, 85, 55, 40, 6, C.lgreen, C.green), arrow(218, 105, 252),
    pa('M130 85 l8 -4 m-8 4 l4 8', C.grey, 2), pa('M185 125 l-8 4 m8 -4 l-4 -8', C.grey, 2),
  ], [[30, 70, 55, 105, 'Pyruvate to acetyl-CoA', 'Carbon from glucose enters.'], [240, 20, 168, 45, 'Citrate synthase', 'Makes citrate.'], [290, 160, 280, 125, 'Citric acid', 'Excreted at pH below 2.'],
    [60, 175, 130, 150, 'Block', 'Low Mn and Fe limit later steps.'], [215, 185, 185, 130, 'OAA', 'Refilled by carboxylation.']]),
  'ib-amino-acids-vitamins': note(['Draw the aspartate branch with two feedback arrows.'], 'Lysine branch point', [
    re(10, 80, 60, 36, 6, C.lblue, C.blue), arrow(72, 98, 108), re(110, 80, 60, 36, 6, C.lamber, C.amber), pa('M170 90 L225 40 h30', C.green, 3), pa('M170 106 L225 156 h30', C.red, 3),
    re(255, 25, 60, 30, 6, C.lgreen, C.green), re(255, 141, 60, 30, 6, C.lred, C.red), pa('M262 60 Q200 70 150 78', C.violet, 2.5), pa('M235 156 Q190 130 150 118', C.violet, 2.5),
    pa('M200 70 l10 10 m0 -10 l-10 10', C.red, 3),
  ], [[40, 60, 40, 80, 'Aspartate', 'Start of the family.'], [140, 60, 140, 80, 'Aspartate kinase', 'Control enzyme.'], [285, 10, 285, 25, 'Lysine', 'Wanted product.'],
    [285, 185, 285, 171, 'Threonine', 'Branch to be limited.'], [210, 100, 200, 70, 'Feedback', 'Lysine + threonine inhibit together.'], [150, 185, 235, 156, 'Block', 'Homoserine auxotroph.']]),
  'ib-antibiotics': note(['Plot growth and antibiotic against time; mark the phases.'], 'Trophophase and idiophase', [
    pa('M45 15 V175 H305', C.grey), pa('M50 160 C90 150 110 80 150 60 C180 50 220 50 300 55', C.blue, 4), pa('M110 168 C150 160 170 140 200 100 C230 60 260 40 300 30', C.red, 4),
    pa('M150 15 V175', C.grey, 1.5),
  ], [[20, 30, 45, 30, 'Amount', 'Cell mass and drug.'], [90, 105, 95, 120, 'Trophophase', 'Growth phase.'], [215, 175, 215, 80, 'Idiophase', 'Antibiotic is made.'],
    [270, 100, 255, 52, 'Biomass', 'Plateaus.'], [270, 15, 275, 35, 'Antibiotic', 'Rises after growth slows.']]),
  'ib-steroids-bioconversion': note(['Draw the four steroid rings and mark C11 and the side chain.'], 'Steroid skeleton and conversion sites', [
    pa('M40 120 l20 -12 l20 12 v24 l-20 12 l-20 -12 z', C.violet, 3, C.lviolet), pa('M80 120 l20 -12 l20 12 v24 l-20 12 l-20 -12 z', C.violet, 3, C.lviolet),
    pa('M120 120 l20 -12 l20 12 v24 l-20 12 l-20 -12 z', C.violet, 3, C.lviolet), pa('M160 120 l20 -8 l15 15 l-12 20 l-23 -3 z', C.violet, 3, C.lviolet),
    pa('M195 127 l25 -20 l20 -5', C.grey, 3), pa('M125 108 V70 h25', C.red, 3), arrow(165, 50, 215), re(220, 36, 90, 30, 6, C.lred, C.red),
  ], [[30, 70, 60, 128, 'Ring A', 'Delta-1 double bond added here.'], [160, 60, 130, 72, 'C11-OH', 'Hydroxylation by Rhizopus or Curvularia.'], [300, 100, 238, 105, 'Side chain', 'Cut by Mycobacterium to AD.'],
    [270, 185, 265, 66, 'Product', 'Cortisone or hydrocortisone.'], [40, 185, 55, 150, 'Progesterone', 'Model precursor.']]),
};
