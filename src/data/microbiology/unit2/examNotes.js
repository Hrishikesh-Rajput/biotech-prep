// Short revision notes and a labelled drawing for each Unit 2 topic.
import { ci, re, pa, arrow, down, note, C } from '../../molbio/draw';

export default {
  'mc-nutrition': note(['Make the two by two table.'], 'Energy and carbon sources', [
    re(40, 30, 110, 65, 8, C.lgreen, C.green), re(170, 30, 110, 65, 8, C.lamber, C.amber), re(40, 115, 110, 65, 8, C.lblue, C.blue), re(170, 115, 110, 65, 8, C.lred, C.red),
  ], [[20, 20, 70, 55, 'Photoautotroph', 'Light and CO2.'], [300, 20, 250, 55, 'Photoheterotroph', 'Light and organic carbon.'],
    [20, 190, 70, 150, 'Chemoautotroph', 'Chemicals and CO2.'], [300, 190, 250, 150, 'Chemoheterotroph', 'Organic food.']]),
  'mc-media': note(['Show what each plate looks like.'], 'Petri plate with colonies', [
    ci(160, 100, 85, C.cream, C.grey, 4), ci(160, 100, 75, C.lamber, C.amber), ci(130, 75, 9, '#FFFFFF', C.grey), ci(190, 90, 12, C.lred, C.red), ci(145, 130, 7, '#FFFFFF', C.grey), ci(185, 135, 9, C.lred, C.red),
  ], [[40, 30, 85, 70, 'Petri dish', 'Sterile container.'], [40, 160, 110, 125, 'Agar medium', 'Solid food.'], [290, 40, 198, 85, 'Coloured colony', 'Ferments lactose.'],
    [280, 170, 150, 133, 'Pale colony', 'Does not ferment.']]),
  'mc-sterilization': note(['Give 121 °C, 15 psi, 15 minutes.'], 'Autoclave', [
    re(60, 50, 180, 120, 20, C.lblue, C.blue, 4), re(90, 90, 40, 50, 4, C.lamber, C.amber), re(160, 90, 40, 50, 4, C.lamber, C.amber), pa('M75 145 H225', C.grey, 4),
    ci(150, 32, 16, '#FFFFFF', C.grey), pa('M150 32 l8 -8', C.red), pa('M90 70 q8 -10 16 0 t16 0 M170 70 q8 -10 16 0 t16 0', C.grey), re(240, 80, 14, 50, 3, C.grey, C.grey),
  ], [[95, 25, 140, 30, 'Pressure gauge', '15 psi.'], [30, 80, 90, 68, 'Steam', '121 °C.'], [30, 165, 80, 145, 'Tray', 'Holds items.'],
    [220, 190, 180, 130, 'Load', 'Media or instruments.'], [295, 60, 252, 90, 'Lid lock', 'Sealed during the cycle.']]),
  'mc-pure-culture': note(['Draw four streak sectors.'], 'Quadrant streak', [
    ci(160, 100, 85, C.cream, C.grey, 3), pa('M110 40 l70 5 l-65 8 l75 6 l-70 8', C.blue), pa('M200 55 l25 25 l-30 -10 l35 40 l-30 -15', C.green),
    pa('M215 130 l-30 30 l10 -35 l-35 45 l5 -35', C.amber), ci(110, 135, 5, C.lred, C.red), ci(95, 110, 5, C.lred, C.red), ci(125, 160, 5, C.lred, C.red),
  ], [[40, 30, 120, 45, 'First streak', 'Heavy growth.'], [290, 45, 222, 85, 'Second streak', 'Fewer cells.'], [290, 170, 205, 145, 'Third streak', 'Thinner still.'],
    [30, 160, 108, 137, 'Single colonies', 'Pick one.']]),
  'mc-growth-curve': note(['Label axes: log number against time.'], 'Growth curve', [
    pa('M45 15 V175 H305', C.grey), pa('M50 150 H90 C110 150 115 140 125 125 L170 65 C180 52 190 50 205 50 H240 C260 50 270 80 295 120', C.blue, 4),
  ], [[20, 30, 45, 30, 'Log of cell number', 'Vertical axis.'], [70, 110, 70, 150, 'Lag', 'Adaptation.'], [110, 70, 148, 95, 'Log', 'Fast growth.'],
    [220, 20, 220, 50, 'Stationary', 'Plateau.'], [300, 70, 275, 85, 'Death', 'Decline.']]),
  'mc-measure-growth': note(['Show dilution tubes and one calculation.'], 'Serial dilution and plating', [
    re(30, 40, 30, 80, 8, C.lamber, C.amber), re(100, 40, 30, 80, 8, C.cream, C.amber), re(170, 40, 30, 80, 8, '#FFFFFF', C.amber),
    arrow(65, 60, 95), arrow(135, 60, 165), down(185, 125, 145), ci(185, 170, 24, C.cream, C.grey), ci(176, 165, 4, C.blue, C.blue), ci(192, 178, 4, C.blue, C.blue), ci(195, 162, 4, C.blue, C.blue),
  ], [[20, 170, 45, 115, 'Sample', 'Undiluted.'], [85, 170, 115, 115, '10^-1', 'Ten times dilution.'], [260, 40, 200, 60, '10^-2', 'Hundred times.'],
    [280, 130, 206, 160, 'Plate', 'Spread a known volume.'], [260, 190, 195, 178, 'Colonies', 'Count them.']]),
  'mc-growth-factors': note(['Draw three bell curves.'], 'Temperature ranges', [
    pa('M25 15 V170 H305', C.grey), pa('M40 170 C65 40 90 40 115 170', C.blue, 3), pa('M105 170 C140 20 175 20 200 170', C.green, 3), pa('M195 170 C230 40 260 40 290 170', C.red, 3),
  ], [[60, 35, 75, 75, 'Psychrophile', 'Cold loving.'], [160, 25, 155, 60, 'Mesophile', 'Moderate.'], [270, 35, 248, 75, 'Thermophile', 'Heat loving.'],
    [45, 190, 40, 170, 'Temperature', 'Increases to the right.']]),
};
