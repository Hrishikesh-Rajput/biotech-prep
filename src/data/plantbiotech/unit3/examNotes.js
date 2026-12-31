// Short revision notes and a labelled drawing for each Unit 3 topic.
import { el, ci, re, pa, arrow, wave, note, C } from '../../molbio/draw';

export default {
  'pt-agrobacterium': note(['Draw the bacterium, the T-strand and the plant nucleus.'], 'T-DNA transfer', [
    re(140, 20, 165, 160, 14, C.lgreen, C.green), ci(255, 100, 32, C.lviolet, C.violet),
    el(65, 100, 48, 26, C.lamber, C.amber), ci(55, 100, 13, '#FFFFFF', C.red, 3),
    re(110, 85, 24, 30, 4, C.lblue, C.blue), wave(135, 100, 3, C.red, 3), arrow(195, 100, 222),
  ], [[20, 30, 55, 90, 'Ti plasmid', 'Carries T-DNA and vir genes.'], [25, 175, 50, 120, 'Agrobacterium', 'Soil bacterium at the wound.'],
    [105, 35, 120, 88, 'VirB channel', 'Type IV pore through the walls.'], [185, 50, 170, 96, 'T-strand', 'Single-stranded T-DNA coated by VirE2.'],
    [300, 40, 265, 80, 'Nucleus', 'T-DNA integrates here.'], [295, 175, 280, 150, 'Plant cell', 'Wounded cell releases acetosyringone.']]),
  'pt-binary-vectors': note(['Draw the binary plasmid with LB and RB, and the vir helper.'], 'Binary vector system', [
    ci(90, 100, 55, '#FFFFFF', C.grey, 3),
    pa('M42.4 72.5 A55 55 0 0 1 90 45', C.green, 7), pa('M90 45 A55 55 0 0 1 137.6 72.5', C.blue, 7),
    pa('M48.4 76 L34.6 68', C.red, 4), pa('M131.6 76 L145.4 68', C.red, 4),
    ci(250, 100, 38, '#FFFFFF', C.violet, 3), pa('M217.1 81 A38 38 0 0 1 282.9 81', C.amber, 7),
  ], [[12, 50, 34, 68, 'Left border', '25 bp repeat starts T-DNA.'], [55, 12, 62, 52, 'Gene of interest', 'Between the borders.'],
    [125, 12, 117, 52, 'nptII marker', 'Kanamycin selection in plants.'], [168, 50, 146, 68, 'Right border', 'Ends the T-DNA.'],
    [90, 188, 90, 155, 'Origin', 'Works in E. coli and Agrobacterium.'], [250, 188, 250, 138, 'Helper Ti plasmid', 'Has vir genes but no T-DNA.'],
    [292, 40, 250, 62, 'vir genes', 'Act in trans on the binary T-DNA.']]),
  'pt-direct-transfer': note(['Draw the gene gun layers and the electroporation cuvette.'], 'Direct gene transfer', [
    re(35, 12, 90, 22, 4, C.lblue, C.blue), pa('M35 44 H125', C.red, 4), re(55, 55, 50, 7, 2, C.lamber, C.amber),
    ci(62, 85, 3, C.amber, C.amber), ci(80, 90, 3, C.amber, C.amber), ci(98, 85, 3, C.amber, C.amber),
    pa('M40 110 H120', C.grey, 4), ci(70, 128, 3, C.amber, C.amber), ci(92, 135, 3, C.amber, C.amber), re(40, 150, 80, 25, 6, C.lgreen, C.green),
    re(185, 45, 50, 95, 6, C.lblue, C.blue), pa('M185 45 V140 M235 45 V140', C.red, 4), ci(210, 100, 16, C.lgreen, C.green),
    pa('M312 100 L268 148', C.grey, 3), ci(255, 165, 20, C.lgreen, C.green),
  ], [[12, 48, 40, 44, 'Rupture disk', 'Breaks at set helium pressure.'], [142, 60, 108, 58, 'Macrocarrier', 'Carries DNA-coated particles.'],
    [142, 112, 120, 110, 'Stopping screen', 'Stops carrier, lets particles pass.'], [142, 163, 120, 163, 'Target tissue', 'Callus or embryos.'],
    [255, 22, 212, 88, 'Protoplast', 'Takes DNA by electroporation or PEG.'], [160, 100, 186, 100, 'Electrodes', 'High-voltage pulse opens pores.'],
    [298, 125, 282, 118, 'Needle', 'Microinjection into one cell.']]),
  'pt-marker-genes': note(['Show survivors on selection medium and the two reporter tests.'], 'Selection scheme', [
    ci(90, 100, 75, C.cream, C.grey, 3), ci(90, 100, 66, C.lamber, C.amber),
    ci(65, 85, 12, C.lgreen, C.green), ci(70, 135, 12, C.lgreen, C.green), pa('M65 73 V55', C.green, 3), ci(65, 50, 6, C.green, C.green),
    ci(120, 70, 12, '#FFFFFF', C.grey), ci(125, 125, 12, '#FFFFFF', C.grey),
    el(235, 65, 50, 20, '#93C5FD', C.blue), pa('M185 65 H285', C.blue, 2), el(235, 140, 50, 20, '#86EFAC', C.green), pa('M185 140 H285', C.green, 2),
  ], [[15, 20, 40, 45, 'Selection medium', 'Contains kanamycin or hygromycin.'], [12, 110, 55, 90, 'Survivor', 'Has nptII or hpt and forms shoots.'],
    [165, 35, 128, 66, 'Bleached tissue', 'Not transformed, dies.'], [300, 28, 270, 58, 'GUS blue', 'X-Gluc turns blue; tissue is killed.'],
    [300, 185, 270, 150, 'GFP glow', 'Living leaf glows green in blue light.']]),
  'pt-chloroplast-editing': note(['Draw the plastome with the insertion and the Cas9 target.'], 'Plastid insertion and CRISPR', [
    el(90, 100, 80, 55, C.lgreen, C.green, 3), ci(90, 100, 32, '#FFFFFF', C.grey, 3), pa('M106 72.3 A32 32 0 0 1 122 100', C.amber, 7),
    pa('M185 105 H310', C.grey, 3), pa('M185 120 H310', C.grey, 3), el(250, 68, 28, 20, C.lviolet, C.violet),
    pa('M220 96 q5 -6 10 0 t10 0 t10 0 t10 0', C.red, 3), re(266, 100, 20, 22, 3, C.lamber, C.amber), pa('M258 88 L262 134', C.red, 3),
  ], [[20, 25, 45, 70, 'Chloroplast', 'Organelle with many plastome copies.'], [40, 185, 80, 132, 'Plastome', 'Circular genome, target of homologous recombination.'],
    [150, 25, 110, 80, 'Transgene', 'Inserted between flanking sequences.'], [300, 30, 268, 62, 'Cas9', 'Nuclease that cuts the DNA.'],
    [200, 170, 235, 97, 'Guide RNA', '20 nt guide pairs with the target.'], [300, 168, 280, 124, 'PAM NGG', 'Needed next to the target.']]),
};
