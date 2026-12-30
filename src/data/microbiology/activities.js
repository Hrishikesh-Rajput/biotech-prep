import { el, ci, re, pa, C } from '../molbio/draw';

const stage = (name, shapes, text) => ({ name, shapes, text });
const slider = (title, stages) => ({ type: 'stageSlider', title, stages });

// Left: Gram-positive coccus. Right: Gram-negative rod.
const gram = (pos, neg) => [ci(90, 100, 45, pos, C.grey, 8), re(180, 80, 100, 42, 21, neg, C.grey)];
export const gramStages = slider('Gram stain, step by step', [
  stage('Heat fixed smear', gram('#F1F5F9', '#F1F5F9'), 'The cells are stuck to the slide and still colourless. Left is Gram-positive, right is Gram-negative.'),
  stage('Crystal violet', gram(C.violet, C.violet), 'The primary stain colours both kinds of cell purple.'),
  stage('Iodine', gram('#4C1D95', '#4C1D95'), 'Iodine forms a large complex with the dye inside the cells.'),
  stage('Alcohol', gram('#4C1D95', '#F1F5F9'), 'The thin-walled Gram-negative cell loses the dye. The thick wall keeps it.'),
  stage('Safranin', gram('#4C1D95', '#F472B6'), 'The counterstain colours the Gram-negative cell pink.'),
]);

const axes = pa('M35 15 V175 H305', C.grey);
const curve = (d) => pa(d, C.blue, 5);
const LAG = 'M40 150 H90';
const LOG = 'M90 150 C105 150 115 135 125 122 L170 62';
const FLAT = 'M170 62 C180 50 190 48 205 48 H240';
const FALL = 'M240 48 C260 48 270 80 295 125';
export const growthStages = slider('Growth curve, phase by phase', [
  stage('Lag phase', [axes, curve(LAG)], 'Cells adapt and make the enzymes they need. Numbers barely change.'),
  stage('Log phase', [axes, pa(LAG, C.grey, 3), curve(LOG)], 'Cells divide at a constant rate, so the logarithm of the number rises in a straight line.'),
  stage('Stationary phase', [axes, pa(LAG, C.grey, 3), pa(LOG, C.grey, 3), curve(FLAT)], 'Food runs short or waste builds up. New cells balance dying ones.'),
  stage('Death phase', [axes, pa(LAG, C.grey, 3), pa(LOG, C.grey, 3), pa(FLAT, C.grey, 3), curve(FALL)], 'Viable cells fall in number.'),
]);

const cell = re(60, 55, 200, 100, 50, C.cream, C.amber, 4);
const chromosome = pa('M110 105 q25 -30 50 0 t50 0 q-25 30 -50 0 t-50 0', C.blue, 3);
const phage = (x, y) => [pa(`M${x} ${y - 14} l10 6 v12 l-10 6 l-10 -6 v-12 Z`, C.violet, 2, C.lviolet), pa(`M${x} ${y + 10} v14`, C.violet, 3)];
export const lyticStages = slider('Lytic cycle slider', [
  stage('Attachment', [cell, chromosome, ...phage(160, 22)], 'Tail fibres bind to receptors on the bacterium.'),
  stage('Penetration', [cell, chromosome, ...phage(160, 30), pa('M160 56 q10 12 -4 22', C.red, 3)], 'The phage injects its DNA. The protein coat stays outside.'),
  stage('Biosynthesis', [cell, pa('M95 90 q10 -10 20 0 M180 85 q10 -10 20 0 M120 125 q10 -10 20 0 M200 120 q10 -10 20 0', C.red, 3), ci(150, 100, 8, C.lviolet, C.violet), ci(230, 100, 8, C.lviolet, C.violet)],
    'Host DNA is broken down and the cell makes phage DNA and proteins.'),
  stage('Assembly', [cell, ...phage(105, 100), ...phage(160, 90), ...phage(215, 105)], 'The parts join into complete phage particles.'),
  stage('Lysis', [pa('M70 70 C90 45 140 55 150 60 M190 60 C230 45 270 90 255 120 M230 150 C180 165 110 160 75 140 M60 120 C55 100 60 90 65 80', C.amber, 4), ...phage(40, 40), ...phage(170, 30), ...phage(285, 70), ...phage(160, 110), ...phage(250, 170)],
    'The wall breaks and the new phages are released.'),
]);

const bath = (at) => [0, 1, 2, 3].map((i) => re(15 + i * 76, 80, 62, 60, 8, i === at ? C.lblue : '#F1F5F9', i === at ? C.blue : C.grey, i === at ? 4 : 2));
export const sewageStages = slider('Sewage treatment slider', [
  stage('Screening', [...bath(0), pa('M32 92 V128 M46 92 V128 M60 92 V128', C.grey, 4)], 'Screens and grit chambers remove large objects and sand.'),
  stage('Primary settling', [...bath(1), el(122, 130, 22, 6, C.lamber, C.amber)], 'Solids settle as primary sludge.'),
  stage('Aeration', [...bath(2), ci(185, 120, 4, '#FFFFFF', C.blue), ci(200, 100, 4, '#FFFFFF', C.blue), ci(215, 125, 4, '#FFFFFF', C.blue)], 'Aerobic microbes oxidise dissolved organic matter, lowering the BOD.'),
  stage('Disinfection', [...bath(3), pa('M274 92 v30 M262 98 l24 18 M286 98 l-24 18', C.amber, 3)], 'Chlorine or UV reduces pathogens before the water is released.'),
]);
