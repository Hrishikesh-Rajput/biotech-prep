// Short revision notes and a labelled drawing for each Unit 2 topic.
import { ci, el, re, pa, arrow, note, C } from '../../molbio/draw';

export default {
  'pt-micropropagation': note(['Draw the five stages as a row and write the hormone under each.'], 'Stages of micropropagation', [
    re(8, 70, 50, 60, 6, C.lgreen, C.green), pa('M33 125 V95 M33 105 q-12 -8 -14 -18 M33 100 q12 -8 14 -18', C.green, 3),
    re(70, 70, 50, 60, 6, C.lblue, C.blue), pa('M95 120 V100 M95 100 q-6 -8 -4 -14', C.green, 3),
    re(132, 70, 50, 60, 6, C.lblue, C.blue), pa('M145 120 V95 M157 120 V90 M169 120 V98', C.green, 3),
    re(194, 70, 50, 60, 6, C.lamber, C.amber), pa('M219 90 V112 M219 112 l-10 12 M219 112 l10 12 M219 118 V128', C.amber, 2),
    re(256, 90, 56, 40, 4, C.lamber, C.amber), pa('M284 90 V65 M284 78 q-12 -6 -14 -16 M284 74 q12 -6 14 -16', C.green, 3),
    arrow(59, 100, 69), arrow(121, 100, 131), arrow(183, 100, 193), arrow(245, 100, 255),
  ], [[33, 40, 33, 70, 'Stage 0', 'Healthy mother plant.'], [95, 40, 95, 70, 'Stage I', 'Establish sterile shoot tip.'], [157, 40, 157, 70, 'Stage II', 'Multiply with cytokinin: N = x^n.'],
    [219, 40, 219, 70, 'Stage III', 'Root with auxin.'], [284, 40, 284, 90, 'Stage IV', 'Acclimatise in soil.'], [160, 170, 157, 125, 'Many shoots', 'Axillary buds grow out.']]),
  'pt-haploid-culture': note(['Draw anther on agar, embryoid, haploid plant, colchicine to doubled haploid.'], 'Anther culture', [
    re(10, 120, 120, 14, 3, C.lamber, C.amber), el(40, 105, 14, 14, C.lgreen, C.green), el(80, 105, 14, 14, C.lgreen, C.green),
    ci(40, 105, 4, C.lred, C.red), ci(80, 105, 4, C.lred, C.red), ci(60, 85, 7, C.lviolet, C.violet),
    arrow(140, 105, 165), pa('M190 150 V105 M190 125 q-18 -8 -20 -22 M190 115 q18 -8 20 -22', C.green, 3),
    arrow(225, 105, 250), pa('M280 150 V90 M280 130 q-18 -8 -22 -24 M280 118 q18 -8 22 -24 M280 100 q-8 -6 -8 -16', C.blue, 4),
  ], [[40, 40, 40, 100, 'Anther', 'Placed on medium.'], [90, 40, 60, 83, 'Embryoid', 'Microspore forms embryoid.'], [20, 170, 60, 123, 'Agar medium', 'N6 or MS, high sucrose.'],
    [190, 40, 190, 100, 'Haploid plant (n)', 'Small and sterile.'], [237, 150, 237, 108, 'Colchicine', 'Doubles chromosomes.'], [300, 40, 280, 90, 'Doubled haploid (2n)', 'Fertile and homozygous.']]),
  'pt-protoplasts': note(['Draw two protoplasts, fusion, heterokaryon, callus.'], 'Protoplast fusion steps', [
    ci(45, 70, 28, C.lgreen, C.green), ci(45, 70, 8, C.green, C.green), ci(45, 140, 28, C.lamber, C.amber), ci(45, 140, 8, C.amber, C.amber),
    arrow(85, 105, 115), el(155, 105, 36, 24, C.cream, C.grey), ci(142, 105, 8, C.green, C.green), ci(168, 105, 8, C.amber, C.amber),
    arrow(200, 105, 225), ci(265, 105, 28, C.lviolet, C.violet), ci(265, 105, 12, C.violet, C.violet), pa('M265 140 V175 M255 160 h20', C.green, 3),
  ], [[20, 20, 45, 45, 'Protoplast A', 'Wall removed by enzymes.'], [20, 185, 45, 168, 'Protoplast B', 'From the other parent.'], [155, 40, 155, 85, 'PEG or electric pulse', 'Causes fusion.'],
    [155, 180, 155, 130, 'Heterokaryon', 'Two nuclei, one cell.'], [300, 40, 285, 80, 'Hybrid nucleus', 'Somatic hybrid cell.'], [300, 185, 270, 165, 'Callus to plant', 'New wall, division, regeneration.']]),
  'pt-suspension-metabolites': note(['Draw a shaken flask and a hairy root with labels.'], 'Suspension culture and hairy root', [
    pa('M30 70 H70 L90 150 H10 Z', C.blue, 3, C.lblue), ci(40, 130, 5, C.green, C.green), ci(60, 138, 5, C.green, C.green), ci(30, 142, 4, C.green, C.green), ci(70, 122, 4, C.green, C.green),
    pa('M20 165 H80', C.grey, 4), pa('M110 90 H140', C.grey, 2),
    re(160, 90, 90, 70, 6, C.lamber, C.amber), pa('M180 100 V150 M205 100 V150 M230 100 V150', C.grey, 2),
    pa('M290 30 V80 M290 50 q-20 15 -26 35 M290 60 q18 12 22 30 M290 80 q-10 20 -8 40 M290 90 q10 25 12 45', C.amber, 3),
  ], [[20, 40, 40, 80, 'Cell suspension', 'Friable callus cells in liquid on a shaker.'], [60, 185, 50, 165, 'Orbital shaker', 'About 100 to 120 rpm.'], [205, 60, 205, 90, 'Airlift bioreactor', 'Low shear, for scale-up.'],
    [205, 185, 205, 150, 'Product', 'Shikonin or taxol is harvested.'], [250, 20, 288, 40, 'Hairy root', 'From A. rhizogenes Ri plasmid.'], [255, 150, 290, 110, 'Hormone-free medium', 'Roots grow fast and stable.']]),
  'pt-germplasm': note(['Draw a liquid nitrogen tank with vials and mark the temperature.'], 'Cryopreservation tank', [
    re(70, 50, 100, 130, 14, C.lblue, C.blue, 4), re(60, 38, 120, 14, 4, '#E2E8F0', C.grey), re(85, 70, 14, 40, 3, C.lamber, C.amber), re(110, 70, 14, 40, 3, C.lamber, C.amber), re(135, 70, 14, 40, 3, C.lamber, C.amber),
    pa('M75 130 H165 M75 150 H165', C.blue, 2), re(210, 70, 40, 60, 6, C.cream, C.amber), pa('M222 90 V120 M236 85 V120', C.green, 3),
    re(265, 100, 40, 40, 4, C.lgreen, C.green), pa('M285 100 V80 M285 90 q-10 -6 -12 -14', C.green, 3),
  ], [[30, 30, 80, 55, 'Cryotank', 'Liquid nitrogen at minus 196 degrees C.'], [30, 160, 92, 100, 'Cryovials', 'Meristems with DMSO.'], [130, 190, 120, 140, 'Liquid nitrogen', 'Metabolism stops.'],
    [230, 40, 230, 72, 'Seed bank pack', 'Dry orthodox seed, cold.'], [290, 170, 285, 140, 'Slow-growth tube', 'Low temperature, mannitol or ABA.'], [200, 170, 235, 120, 'Gene bank', 'NBPGR, New Delhi.']]),
};
