// Short revision notes and a labelled drawing for each Unit 1 topic.
import { el, ci, re, pa, arrow, note, C } from '../../molbio/draw';

export default {
  'mb-history-scope': note(['Draw a timeline with five dated dots and one name beside each.'], 'Timeline of microbial biotechnology', [
    pa('M15 100 H305', C.grey, 4), ci(40, 100, 9, C.lblue, C.blue), ci(105, 100, 9, C.lgreen, C.green), ci(170, 100, 9, C.lamber, C.amber),
    ci(235, 100, 9, C.lviolet, C.violet), ci(295, 100, 9, C.lred, C.red),
    pa('M40 91 V70 M105 91 V70 M170 91 V70 M235 91 V70 M295 91 V70', C.grey, 2),
  ], [[40, 40, 40, 70, '1676 Leeuwenhoek', 'First sight of bacteria with a microscope.'], [105, 40, 105, 70, '1857-1881 Pasteur, Koch', 'Living cells ferment; pure cultures on agar.'],
    [170, 40, 170, 70, '1897 Buchner', 'Cell-free yeast extract ferments sugar.'], [235, 150, 235, 109, '1928-1943 Antibiotics', 'Fleming, deep-tank penicillin, streptomycin.'],
    [295, 40, 295, 70, '1973-1982 rDNA', 'Cohen and Boyer; insulin in E. coli.'], [150, 175, 150, 102, 'Branches', 'Industrial, medical, agricultural, environmental, food, molecular.']]),
  'mb-industrial-microbes': note(['Draw a rod bacterium, a budding yeast, a mould hypha and an actinomycete with spores.'], 'Four groups of industrial microbes', [
    re(15, 40, 50, 20, 10, C.lblue, C.blue), el(115, 50, 18, 13, C.lamber, C.amber), el(142, 38, 9, 7, C.lamber, C.amber),
    pa('M185 70 H245 M205 70 V35 M225 70 V30 M245 70 V45', C.green, 4), pa('M185 70 H245', C.green, 5),
    pa('M20 150 q15 -20 30 0 t30 0 t30 0 t30 0 t30 0', C.violet, 3), ci(200, 130, 5, C.lviolet, C.violet), ci(215, 120, 5, C.lviolet, C.violet), ci(232, 112, 5, C.lviolet, C.violet),
    pa('M185 150 Q215 150 232 117', C.violet, 3),
  ], [[40, 20, 40, 40, 'Bacterium', 'Prokaryote with peptidoglycan wall; binary fission.'], [125, 20, 118, 40, 'Yeast', 'Eukaryote that reproduces by budding.'],
    [215, 15, 225, 40, 'Mould hypha', 'Branching hyphae; acids, enzymes, penicillin.'], [100, 185, 80, 148, 'Actinomycete filament', 'Thin hyphae; antibiotic producers.'],
    [250, 100, 232, 113, 'Spores', 'Dormant cells that survive storage.'], [160, 100, 142, 45, 'Bud', 'Daughter cell growing from the yeast.']]),
  'mb-isolation': note(['Draw four tubes of ten-fold dilution and a plate with isolated colonies.'], 'Serial dilution and plating', [
    re(15, 30, 28, 70, 6, C.lblue, C.blue), re(60, 30, 28, 70, 6, C.lblue, C.blue), re(105, 30, 28, 70, 6, C.lblue, C.blue), re(150, 30, 28, 70, 6, C.lblue, C.blue),
    arrow(44, 65, 58), arrow(89, 65, 103), arrow(134, 65, 148),
    ci(250, 110, 55, C.cream, C.amber, 3), ci(225, 90, 4, C.red, C.red), ci(260, 80, 4, C.red, C.red), ci(240, 130, 4, C.red, C.red), ci(275, 120, 4, C.red, C.red), ci(215, 120, 4, C.red, C.red),
    arrow(180, 65, 192),
  ], [[29, 15, 29, 32, 'Original sample', 'Mixed cells from soil or water.'], [74, 15, 74, 32, 'Tube 1 of 1:10', '1 mL into 9 mL saline.'], [120, 15, 120, 32, '10-fold steps', 'Each tube is ten times more dilute.'],
    [164, 130, 164, 98, 'Last tube', 'Few cells left to plate.'], [250, 185, 250, 150, 'Agar plate', 'Plate by streak, spread or pour method.'], [300, 55, 275, 82, 'Single colony', 'Count plates with 30 to 300 colonies.']]),
  'mb-screening': note(['Draw a funnel from many isolates to one best strain and a plate with a clear zone.'], 'Screening funnel', [
    pa('M20 25 H200 L135 140 H85 Z', C.amber, 3, C.lamber), pa('M85 140 V170 H135 V140', C.amber, 3, C.lamber),
    ci(260, 100, 45, C.cream, C.grey, 3), ci(260, 100, 22, '#FFFFFF', C.blue, 2), ci(260, 100, 7, C.red, C.red),
  ], [[20, 12, 60, 40, 'Many isolates', 'Hundreds to thousands from soil plates.'], [20, 85, 70, 85, 'Primary screening', 'Qualitative plate test: crowded plate, zones, auxanography.'],
    [235, 185, 110, 115, 'Secondary screening', 'Flask tests: identify then measure titre.'], [160, 185, 110, 160, 'Best strain', 'Goes to pilot trial.'],
    [310, 40, 275, 82, 'Colony', 'Producer colony on the plate.'], [215, 40, 250, 80, 'Clear zone', 'Zone diameter divided by colony diameter is the ratio.']]),
  'mb-strain-improvement': note(['Draw two cells, wall removal, fusion with PEG and a recombinant colony.'], 'Protoplast fusion', [
    ci(45, 50, 22, C.lblue, C.blue, 3), ci(45, 130, 22, C.lgreen, C.green, 3), ci(45, 50, 14, C.lblue, C.blue, 1), ci(45, 130, 14, C.lgreen, C.green, 1),
    arrow(75, 55, 105), arrow(75, 125, 105),
    ci(130, 55, 14, C.lblue, C.blue, 1), ci(130, 125, 14, C.lgreen, C.green, 1),
    pa('M145 60 L185 90 m0 0 l-8 -2 m8 2 l-3 -8 M145 120 L185 95', '#334155', 2.5),
    el(215, 92, 28, 18, C.lviolet, C.violet, 3), pa('M243 92 H270 l-6 -5 m6 5 l-6 5', '#334155', 2.5), ci(290, 92, 14, C.lviolet, C.violet, 3),
  ], [[20, 12, 45, 30, 'Strain A cell', 'Parent with wall.'], [20, 188, 45, 150, 'Strain B cell', 'Second parent with wall.'], [105, 165, 130, 125, 'Protoplast', 'Wall digested in 0.5 to 0.6 M sorbitol.'],
    [215, 40, 215, 75, 'Fused cell', 'PEG with Ca2+ joins protoplasts.'], [290, 40, 290, 78, 'Regenerated hybrid', 'Grows a new wall; screen recombinants.'], [190, 150, 210, 108, 'Mixed genes', 'Combines traits of both strains.']]),
  'mb-preservation': note(['Draw bars of storage time rising from slant to cryopreservation.'], 'Preservation methods compared', [
    pa('M30 15 V170 H310', C.grey, 2.5), re(45, 145, 38, 25, 2, C.lblue, C.blue), re(95, 120, 38, 50, 2, C.lamber, C.amber), re(145, 105, 38, 65, 2, C.lgreen, C.green),
    re(195, 55, 38, 115, 2, C.lviolet, C.violet), re(245, 25, 38, 145, 2, C.lred, C.red),
  ], [[64, 188, 64, 146, 'Slant at 4 C', 'Months; frequent transfer.'], [114, 188, 114, 121, 'Mineral oil', 'Years; less drying and oxygen.'], [164, 188, 164, 106, 'Soil culture', 'Years; spore formers.'],
    [214, 188, 214, 56, 'Lyophilization', '10 to 30 years; vacuum-sealed ampoule.'], [264, 188, 264, 26, 'Cryopreservation', 'Decades in liquid nitrogen at minus 196 C.'], [12, 100, 30, 100, 'Storage time', 'Increases from left to right.']]),
  'mb-inoculum-development': note(['Draw growing vessels from flask to production fermenter with transfer percentages.'], 'Inoculum scale-up', [
    pa('M18 140 L12 165 H38 L32 140 Z', C.blue, 2.5, C.lblue), re(65, 125, 32, 40, 6, C.lgreen, C.green), re(120, 100, 44, 65, 8, C.lamber, C.amber), re(190, 40, 100, 125, 12, C.lviolet, C.violet),
    arrow(40, 150, 62), arrow(98, 145, 118), arrow(166, 135, 188),
  ], [[25, 100, 25, 142, 'Stock and flask', 'Pure culture grown in shake flask.'], [80, 80, 80, 125, 'Seed fermenter', 'Log-phase cells; 10 to 100 L.'], [142, 60, 142, 100, 'Inoculum fermenter', 'About 1000 L; 1 to 10 percent transfer.'],
    [240, 15, 240, 40, 'Production fermenter', '10000 L or more; makes the product.'], [52, 185, 52, 148, '1 to 10 percent', 'Transfer size at each step.'], [240, 185, 240, 150, 'Fungi: spores', 'Start with spore suspension in Tween 80.']]),
};
