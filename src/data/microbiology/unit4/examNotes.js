// Short revision notes and a labelled drawing for each Unit 4 topic.
import { el, ci, re, pa, arrow, note, C } from '../../molbio/draw';

export default {
  'mc-energy': note(['Show ATP made at each stage.'], 'Electron transport in a membrane', [
    re(15, 85, 290, 35, 0, C.lamber, C.amber), ci(60, 102, 22, C.lblue, C.blue), ci(125, 102, 22, C.lgreen, C.green), ci(190, 102, 22, C.lviolet, C.violet),
    re(245, 70, 22, 60, 4, C.lred, C.red), ci(256, 145, 20, C.lred, C.red), pa('M60 75 V45 l-5 6 m5 -6 l5 6 M125 75 V45 l-5 6 m5 -6 l5 6 M290 45 V140 l-5 -6 m5 6 l5 -6', C.grey, 2.5),
  ], [[25, 150, 48, 115, 'Electron donor side', 'NADH gives electrons.'], [125, 170, 125, 122, 'Carriers', 'Pass electrons.'], [190, 170, 190, 122, 'Terminal oxidase', 'Gives electrons to oxygen.'],
    [160, 20, 125, 48, 'Protons out', 'Builds a gradient.'], [225, 190, 250, 160, 'ATP synthase', 'Makes ATP.']]),
  'mc-fermentation': note(['Show NAD+ being regenerated.'], 'Fermentation routes', [
    ci(50, 100, 25, C.lamber, C.amber), arrow(80, 100, 125), ci(155, 100, 25, C.lblue, C.blue), pa('M178 88 L235 50 M178 112 L235 150', C.grey, 2.5),
    re(240, 30, 55, 35, 8, C.lgreen, C.green), re(240, 135, 55, 35, 8, C.lred, C.red), pa('M145 72 C120 35 80 35 60 70', C.violet, 2.5),
  ], [[30, 170, 45, 122, 'Glucose', 'Starting sugar.'], [155, 170, 155, 125, 'Pyruvate', 'Branch point.'], [305, 90, 280, 60, 'Ethanol and CO2', 'Yeast.'],
    [305, 190, 280, 165, 'Lactate', 'Lactobacillus.'], [105, 15, 105, 44, 'NAD+ cycle', 'Keeps glycolysis going.']]),
  'mc-nitrogen': note(['Draw root hair curling and nodule.'], 'Root nodules', [
    pa('M150 10 C155 60 140 120 160 190', C.amber, 14), pa('M148 60 C110 60 80 80 75 110 q-2 18 15 15', C.amber, 5), ci(185, 105, 28, C.lred, C.red), ci(125, 150, 20, C.lred, C.red),
    ci(178, 98, 4, C.violet, C.violet), ci(194, 110, 4, C.violet, C.violet), ci(180, 118, 4, C.violet, C.violet), ci(60, 140, 4, C.violet, C.violet), ci(48, 125, 4, C.violet, C.violet),
  ], [[230, 30, 155, 35, 'Root', 'Legume.'], [40, 50, 100, 75, 'Curled root hair', 'Entry point.'], [20, 180, 55, 142, 'Rhizobium', 'Attracted to roots.'],
    [285, 80, 210, 100, 'Nodule', 'Pink with leghaemoglobin.'], [270, 170, 182, 118, 'Bacteroids', 'Fix nitrogen.']]),
  'mc-conjugation': note(['Show F-plus and F-minus before and after.'], 'Conjugation', [
    re(20, 70, 110, 70, 35, C.lblue, C.blue), re(190, 70, 110, 70, 35, C.cream, C.amber), pa('M130 105 H190', C.grey, 10), ci(65, 105, 18, 'none', C.red, 3),
    pa('M80 95 C110 80 130 108 160 105 S195 90 215 105', C.red, 2.5), pa('M245 85 q25 5 20 25 t-30 15', C.violet, 3),
  ], [[40, 30, 45, 75, 'Donor F-plus', 'Has the F plasmid.'], [280, 30, 270, 75, 'Recipient F-minus', 'Lacks it.'], [160, 40, 160, 100, 'Pilus bridge', 'Connects cells.'],
    [50, 180, 62, 123, 'F plasmid', 'Copied while moving.'], [190, 180, 195, 100, 'Single strand', 'Transferred.']]),
  'mc-transformation': note(['Draw naked DNA and phage routes.'], 'Two routes into a cell', [
    re(90, 60, 140, 90, 45, C.cream, C.amber), pa('M135 100 q20 -20 40 0 t30 0', C.blue, 3), pa('M20 60 q10 -15 20 0 t20 0', C.red, 3), arrow(62, 80, 92),
    pa('M270 30 L285 40 V55 L270 65 L255 55 V40 Z', C.violet, 2, C.lviolet), pa('M270 65 L235 90', C.violet, 4),
  ], [[25, 20, 35, 52, 'Free DNA', 'Transformation.'], [305, 100, 282, 55, 'Phage', 'Transduction.'], [160, 180, 160, 105, 'Chromosome', 'New DNA joins it.'],
    [50, 160, 100, 135, 'Competent cell', 'Able to take up DNA.']]),
  'mc-antimicrobials': note(['Mark five targets on one cell.'], 'Drug targets', [
    re(50, 40, 220, 125, 50, C.lgreen, C.green, 6), re(60, 50, 200, 105, 42, C.cream, C.blue), pa('M110 100 q20 -25 40 0 t40 0', C.violet, 3), ci(210, 120, 10, C.lamber, C.amber), ci(100, 130, 10, C.lamber, C.amber), ci(215, 80, 9, C.lred, C.red),
  ], [[30, 20, 75, 47, 'Cell wall', 'Penicillins.'], [160, 15, 170, 50, 'Membrane', 'Polymyxins.'], [30, 185, 98, 134, 'Ribosome', 'Tetracyclines.'],
    [170, 190, 150, 100, 'DNA', 'Quinolones.'], [300, 60, 220, 80, 'Folate pathway', 'Sulfonamides.']]),
  'mc-resistance': note(['Show four mechanisms on one cell.'], 'Ways a cell resists', [
    re(70, 45, 180, 115, 45, C.cream, C.amber, 5), re(225, 90, 40, 20, 4, C.lred, C.red), arrow(268, 100, 300), ci(120, 80, 10, C.lviolet, C.violet), pa('M110 70 l20 20 M130 70 l-20 20', C.red),
    el(150, 125, 22, 14, C.lblue, C.blue), re(60, 75, 22, 30, 3, C.grey, C.grey), ci(30, 90, 8, C.lgreen, C.green),
  ], [[120, 20, 120, 72, 'Drug destroyed', 'By an enzyme.'], [280, 50, 245, 92, 'Efflux pump', 'Throws drug out.'], [150, 185, 150, 138, 'Altered target', 'Drug cannot bind.'],
    [30, 30, 65, 78, 'Closed porin', 'Less entry.'], [30, 150, 30, 98, 'Antibiotic', 'Outside the cell.']]),
};
