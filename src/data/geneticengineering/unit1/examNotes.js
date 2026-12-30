// Short revision notes and a labelled drawing for each Unit 1 topic.
import { el, ci, re, pa, arrow, down, note, C } from '../../molbio/draw';

export default {
  'gx-restriction-enzymes': note(['Draw EcoRI cutting G^AATTC with the staggered cut.', 'Label the overhang as the sticky end.'], 'EcoRI staggered cut', [
    pa('M20 60 H140', C.blue, 4), pa('M20 90 H170', C.green, 4), pa('M25 60 V90 M47 60 V90 M69 60 V90 M91 60 V90 M113 60 V90 M135 60 V90', '#94A3B8', 2),
    pa('M180 90 H300', C.green, 4), pa('M150 60 H300', C.blue, 4), pa('M185 60 V90 M207 60 V90 M229 60 V90 M251 60 V90 M273 60 V90 M295 60 V90', '#94A3B8', 2),
    pa('M140 90 H170', C.red, 5), pa('M150 60 H180', C.red, 5),
    down(145, 25, 52), down(175, 25, 82),
  ], [[25, 25, 60, 58, 'Top strand', 'Read 5 prime to 3 prime: GAATTC.'], [130, 25, 145, 50, 'Cut 1', 'Between G and A on the top strand.'],
    [215, 25, 176, 80, 'Cut 2', 'Between A and G on the bottom strand, four bases away.'], [30, 150, 100, 92, 'Bottom strand', 'Reads the same GAATTC in its own 5 prime to 3 prime direction.'],
    [250, 150, 160, 92, 'Sticky end', 'AATT overhang pairs with a matching end.'], [290, 25, 280, 60, 'Fragment', 'Each piece keeps a single-stranded tail.']]),
  'gx-modifying-enzymes': note(['Draw a nick and show ligase sealing it.'], 'DNA ligase sealing a nick', [
    pa('M30 120 H290', C.green, 4), pa('M30 80 H152', C.blue, 4), pa('M168 80 H290', C.blue, 4),
    pa('M40 80 V120 M70 80 V120 M100 80 V120 M130 80 V120 M190 80 V120 M220 80 V120 M250 80 V120 M280 80 V120', '#94A3B8', 2),
    ci(155, 80, 5, C.lamber, C.amber), ci(166, 80, 5, C.lviolet, C.violet), el(160, 35, 45, 20, C.lblue, C.blue, 3), down(160, 56, 72), ci(268, 40, 14, C.lgreen, C.green),
  ], [[30, 30, 115, 35, 'DNA ligase', 'Seals the nick.'], [30, 165, 60, 118, 'Template strand', 'Unbroken strand.'], [100, 165, 150, 82, '3 prime OH', 'Free hydroxyl end.'],
    [205, 165, 167, 85, '5 prime phosphate', 'Joined to the OH by a phosphodiester bond.'], [295, 90, 275, 50, 'ATP', 'Energy for T4 ligase; it becomes AMP.'], [290, 165, 290, 122, 'Sealed strand', 'Continuous after ligation.']]),
  'gx-cloning-vectors': note(['Draw pUC19 as a circle with ampR, ori, lacZ-alpha and the MCS.'], 'pUC19 plasmid map', [
    ci(160, 105, 60, '#FFFFFF', '#94A3B8', 2), pa('M139.5 161.4 A60 60 0 0 1 108 75', C.red, 7), pa('M212 135 A60 60 0 0 1 180.5 161.4', C.amber, 7),
    pa('M139.5 48.6 A60 60 0 0 1 198.6 59', C.green, 7), re(148, 38, 24, 12, 3, C.lviolet, C.violet),
  ], [[25, 170, 104, 125, 'ampR', 'Ampicillin resistance selects transformants.'], [290, 175, 199, 151, 'ori', 'High copy origin, about 500 copies per cell.'],
    [30, 25, 140, 49, 'lacZ-alpha', 'Makes blue colour with X-gal if intact.'], [290, 25, 168, 42, 'MCS', 'Unique sites; an insert breaks lacZ-alpha.'], [290, 100, 218, 105, 'pUC19', '2686 bp circular plasmid.']]),
  'gx-expression-vectors': note(['Draw promoter, RBS, tag, gene and terminator in order.'], 'Expression cassette', [
    pa('M10 90 H310', C.grey, 3), re(20, 70, 50, 40, 6, C.lamber, C.amber), re(75, 70, 25, 40, 6, C.lviolet, C.violet), re(105, 70, 35, 40, 6, C.lblue, C.blue),
    re(145, 70, 95, 40, 6, C.lgreen, C.green), re(245, 70, 40, 40, 6, C.lred, C.red), pa('M45 68 V48 H75 l-6 -5 m6 5 l-6 5', C.grey, 2.5), ci(45, 150, 14, C.lamber, C.amber), pa('M45 136 V116 l-5 6 m5 -6 l5 6', C.grey, 2.5),
  ], [[20, 25, 45, 72, 'Promoter', 'lac, tac or T7; controls how much mRNA is made.'], [95, 25, 88, 72, 'RBS', 'Ribosome binding site, Shine-Dalgarno.'], [135, 160, 122, 110, 'His-tag', 'Six histidines; binds a nickel column.'],
    [200, 25, 190, 72, 'Gene', 'Coding sequence in frame with the tag.'], [290, 25, 265, 72, 'Terminator', 'Ends transcription.'], [20, 188, 45, 160, 'IPTG', 'Inducer that switches the promoter on.']]),
  'gx-hosts-gene-transfer': note(['Show ice, heat shock and DNA entering the cell.'], 'CaCl2 heat shock transformation', [
    el(215, 90, 80, 50, C.lgreen, C.green, 3), pa('M170 80 q15 -20 30 0 t30 0 t30 0', C.blue, 3), ci(50, 70, 14, '#FFFFFF', C.red, 3), arrow(75, 70, 140), ci(215, 110, 12, '#FFFFFF', C.red, 3),
    re(20, 150, 60, 30, 6, C.lblue, C.blue), arrow(90, 165, 115), re(125, 150, 60, 30, 6, C.lred, C.red),
  ], [[30, 25, 50, 58, 'Plasmid DNA', 'Recombinant plasmid outside the cell.'], [110, 25, 110, 66, 'Uptake', 'DNA crosses the weakened membrane.'], [290, 25, 255, 62, 'Competent cell', 'Treated with cold CaCl2.'],
    [290, 150, 227, 112, 'Plasmid inside', 'Replicates; resistance gene is expressed.'], [40, 190, 50, 168, '0 °C', '30 minutes with CaCl2 and DNA.'], [155, 190, 155, 168, '42 °C', 'Heat shock for 30 to 90 seconds.']]),
};
