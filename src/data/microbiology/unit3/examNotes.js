// Short revision notes and a labelled drawing for each Unit 3 topic.
import { el, ci, re, pa, arrow, note, C } from '../../molbio/draw';

export default {
  'mc-virus-structure': note(['Draw one phage and one enveloped virus.'], 'Phage and enveloped virus', [
    pa('M75 25 L105 42 V76 L75 93 L45 76 V42 Z', C.blue, 3, C.lblue), pa('M62 50 q13 -12 26 0 t-13 18', C.red, 3), re(68, 95, 14, 50, 2, C.grey, C.grey), pa('M75 145 L45 170 L35 188 M75 145 L105 170 L115 188 M75 145 V175', C.grey, 3),
    ci(230, 100, 55, C.lamber, C.amber), pa('M230 70 L256 85 V115 L230 130 L204 115 V85 Z', C.blue, 2, C.lblue), pa('M230 45 V30 M285 100 H300 M230 155 V170 M175 100 H160 M269 61 l11 -11 M191 61 l-11 -11 M269 139 l11 11 M191 139 l-11 11', C.green, 4),
  ], [[20, 25, 60, 42, 'Head capsid', 'Holds DNA.'], [130, 40, 85, 55, 'Genome', 'DNA or RNA.'], [130, 120, 82, 120, 'Tail sheath', 'Contracts.'], [20, 140, 42, 172, 'Tail fibres', 'Attach.'],
    [305, 40, 280, 50, 'Spike', 'Binds receptor.'], [160, 185, 195, 135, 'Envelope', 'From the host.']]),
  'mc-phage': note(['Show both cycles from one infection.'], 'Lytic and lysogenic', [
    re(115, 15, 90, 45, 22, C.cream, C.amber), pa('M160 62 L85 100 M160 62 L235 100', C.grey), re(35, 105, 100, 55, 27, C.cream, C.amber), re(185, 105, 100, 55, 27, C.cream, C.amber),
    ci(60, 132, 7, C.lblue, C.blue), ci(85, 120, 7, C.lblue, C.blue), ci(108, 138, 7, C.lblue, C.blue), ci(235, 132, 18, 'none', C.blue, 3), pa('M222 120 q8 -6 18 -4', C.red, 5),
  ], [[50, 25, 120, 30, 'Infected cell', 'DNA injected.'], [25, 185, 60, 135, 'New phages', 'Lytic cycle.'], [140, 180, 108, 150, 'Cell bursts', 'Release.'],
    [300, 40, 240, 120, 'Prophage', 'In the chromosome.'], [275, 185, 250, 140, 'Host chromosome', 'Copied with prophage.']]),
  'mc-prions': note(['Show normal protein turning misfolded.'], 'Prion conversion', [
    pa('M30 70 q10 -20 20 0 t20 0 t20 0', C.blue, 4), pa('M140 90 l12 -40 l12 40 l12 -40 l12 40', C.red, 4), arrow(105, 130, 140),
    pa('M180 150 l10 -30 l10 30 l10 -30 l10 30 M225 150 l10 -30 l10 30 l10 -30 l10 30', C.red, 4),
  ], [[40, 25, 55, 62, 'Normal PrP', 'Mostly helices.'], [230, 30, 178, 65, 'Misfolded PrP', 'Rich in sheets.'], [110, 180, 122, 130, 'Contact', 'Converts normal form.'],
    [290, 185, 250, 140, 'Aggregate', 'Damages neurons.']]),
  'mc-fungi': note(['Draw hyphae with a spore head.'], 'Bread mould', [
    pa('M20 150 H300 M60 150 q-10 20 -30 30 M160 150 q10 25 40 35 M250 150 q10 15 35 20', C.green, 5), pa('M110 150 V65 M220 150 V90', C.green, 4),
    ci(110, 48, 22, C.lviolet, C.violet), ci(220, 78, 15, C.lviolet, C.violet), ci(75, 25, 4, C.violet, C.violet), ci(140, 20, 4, C.violet, C.violet),
  ], [[40, 60, 95, 40, 'Sporangium', 'Holds spores.'], [180, 25, 143, 20, 'Spore', 'Spreads.'], [170, 110, 110, 105, 'Sporangiophore', 'Raises the spores.'],
    [285, 110, 265, 150, 'Hypha', 'Thread.'], [110, 190, 185, 178, 'Rhizoid', 'Anchors and absorbs.']]),
  'mc-algae': note(['Label cup-shaped chloroplast and eyespot.'], 'Chlamydomonas', [
    el(160, 115, 70, 70, C.cream, C.green, 4), pa('M105 90 C90 185 230 185 215 90 C205 160 115 160 105 90 Z', C.green, 2, C.lgreen), ci(160, 110, 17, C.lviolet, C.violet),
    ci(160, 155, 8, C.lamber, C.amber), ci(110, 100, 6, C.lred, C.red), pa('M145 47 C125 20 90 25 70 10 M175 47 C195 20 230 25 250 10', C.grey, 2.5),
  ], [[40, 40, 100, 25, 'Flagellum', 'Swimming.'], [40, 110, 107, 100, 'Eyespot', 'Senses light.'], [280, 100, 175, 108, 'Nucleus', 'Controls the cell.'],
    [280, 165, 212, 140, 'Chloroplast', 'Cup shaped.'], [70, 190, 155, 160, 'Pyrenoid', 'Starch site.']]),
  'mc-protozoa': note(['Draw Amoeba and Paramecium.'], 'Amoeba and Paramecium', [
    pa('M40 80 q20 -40 50 -15 q40 -25 35 20 q30 20 -5 35 q10 40 -30 30 q-30 30 -40 -10 q-45 -5 -10 -60 Z', C.amber, 3, C.cream), ci(78, 100, 14, C.lviolet, C.violet), ci(100, 125, 8, C.lblue, C.blue),
    el(230, 100, 40, 75, C.lgreen, C.green, 3), pa('M190 70 h-10 M188 100 h-10 M190 130 h-10 M270 70 h10 M272 100 h10 M270 130 h10 M230 25 v-10 M230 175 v10', C.green), ci(230, 95, 15, C.lviolet, C.violet), ci(230, 140, 9, C.lblue, C.blue),
  ], [[20, 30, 55, 60, 'Pseudopodium', 'Movement and feeding.'], [20, 170, 72, 108, 'Nucleus', 'Control.'], [130, 180, 102, 128, 'Vacuole', 'Digestion or water.'],
    [305, 30, 275, 70, 'Cilia', 'Beat together.'], [305, 170, 235, 140, 'Contractile vacuole', 'Removes water.']]),
};
