// Short revision notes and a labelled drawing for each Unit 4 topic.
import { ci, el, re, pa, arrow, down, note, C } from '../../molbio/draw';

export default {
  'pt-insect-resistance': note(['Draw the gut lumen, the membrane with receptor and pore, and the burst cell.', 'Number the steps: crystal, activation, binding, pore, lysis.'], 'Bt toxin in the insect midgut', [
    re(10, 10, 300, 78, 4, C.lamber, C.amber, 1),
    re(25, 25, 36, 24, 3, C.lviolet, C.violet), arrow(66, 37, 105), ci(125, 37, 9, C.lred, C.red),
    re(10, 88, 300, 22, 4, C.lgreen, C.green),
    pa('M190 88 V74 M184 66 L190 74 L196 66', C.blue, 3), ci(190, 60, 8, C.lred, C.red),
    re(250, 86, 22, 26, 3, '#FFFFFF', C.red), down(261, 60, 84),
    el(160, 155, 140, 38, C.lblue, C.blue), ci(95, 155, 11, C.lviolet, C.violet),
    pa('M235 150 l10 -10 l6 12 l10 -9', C.red, 3),
  ], [[22, 75, 43, 49, 'Protoxin crystal', 'Cry crystal eaten with the plant; inactive until dissolved.'], [140, 15, 125, 30, 'Active toxin', 'Alkaline gut and proteases cut the protoxin to the active core.'],
    [220, 35, 192, 55, 'Receptor binding', 'Toxin binds cadherin-like or aminopeptidase receptors.'], [297, 60, 268, 95, 'Pore', 'Toxin molecules form an ion channel.'],
    [22, 185, 60, 160, 'Midgut cell', 'Epithelial cell with nucleus.'], [297, 185, 258, 148, 'Cell lysis', 'Water enters, the cell bursts and the larva dies.']]),
  'pt-stress-tolerance': note(['Draw a plant cell with vacuole, nucleus and chloroplast.', 'Show the virus blocked, Na+ stored in the vacuole and the herbicide enzyme.'], 'Tolerance strategies in one cell', [
    re(60, 15, 200, 135, 16, C.lgreen, C.green, 3),
    el(165, 88, 60, 42, C.lblue, C.blue), ci(95, 50, 16, C.lviolet, C.violet), el(100, 118, 24, 13, C.lgreen, C.green),
    re(220, 70, 12, 16, 2, C.amber, C.amber), ci(195, 80, 3, C.red, C.red), ci(180, 100, 3, C.red, C.red),
    ci(22, 90, 12, C.lred, C.red), pa('M36 90 H52 M52 82 L62 98 M62 82 L52 98', C.red, 3),
  ], [[22, 175, 22, 103, 'Virus blocked', 'Coat protein or RNAi stops the virus from replicating.'], [100, 185, 100, 120, 'Chloroplast EPSPS', 'CP4 EPSPS keeps the shikimate pathway working in glyphosate.'],
    [30, 25, 85, 45, 'DREB1A', 'Transcription factor switches on drought genes (rd29A promoter).'], [215, 175, 190, 110, 'Vacuole', 'Stores Na+ and water; also holds osmolytes.'],
    [290, 45, 228, 74, 'NHX1 antiporter', 'Pumps Na+ into the vacuole for salt tolerance.'], [290, 125, 258, 100, 'Cell wall', 'Chitinase and glucanase target fungal walls.']]),
  'pt-quality-improvement': note(['Draw four boxes: GGPP, phytoene, lycopene, beta-carotene, with the enzyme above each arrow.', 'Colour the grain golden.'], 'Provitamin A pathway of Golden Rice', [
    re(8, 70, 62, 40, 8, '#FFFFFF', C.grey), re(88, 70, 62, 40, 8, C.cream, C.amber), re(168, 70, 62, 40, 8, C.lred, C.red), re(248, 70, 62, 40, 8, C.lamber, C.amber),
    arrow(70, 90, 86), arrow(150, 90, 166), arrow(230, 90, 246),
    el(160, 165, 70, 22, C.lamber, C.amber, 3), pa('M120 165 Q160 150 200 165', C.amber, 2),
  ], [[38, 30, 38, 70, 'GGPP', 'Precursor present in the rice plastid.'], [118, 30, 118, 70, 'Phytoene', 'Made by phytoene synthase (psy); colourless.'],
    [198, 30, 198, 70, 'Lycopene', 'Made by bacterial carotene desaturase crtI; red.'], [278, 30, 278, 70, 'Beta-carotene', 'Cyclase step gives provitamin A, the golden colour.'],
    [275, 175, 225, 165, 'Golden grain', 'Endosperm that now holds beta-carotene.'], [45, 175, 90, 165, 'Vitamin A', 'Body converts beta-carotene to retinal.']]),
  'pt-molecular-farming': note(['Draw leaf infiltration, extraction, a column and the product vial in a line.'], 'Plant-made pharmaceutical production', [
    pa('M55 175 V100', C.green, 5), el(30, 100, 20, 10, C.lgreen, C.green), el(80, 100, 20, 10, C.lgreen, C.green),
    re(12, 55, 40, 10, 2, C.lviolet, C.violet), pa('M32 65 V90', C.grey, 2),
    arrow(102, 100, 122), re(125, 70, 50, 60, 8, C.lgreen, C.green, 3), pa('M135 95 H165 M135 108 H165', C.green, 2),
    arrow(178, 100, 198), re(200, 55, 30, 90, 6, C.lamber, C.amber, 3), arrow(233, 100, 258),
    re(262, 80, 30, 50, 6, C.lblue, C.blue, 3), re(266, 105, 22, 21, 3, C.blue, C.blue),
  ], [[20, 20, 32, 58, 'Agroinfiltration', 'Syringe forces Agrobacterium with the gene into the leaf.'], [45, 190, 55, 150, 'Transgenic plant', 'Leaves make the protein, for example an antibody.'],
    [137, 30, 150, 72, 'Extraction', 'Leaves are ground and the extract is clarified.'], [215, 25, 215, 60, 'Column', 'Chromatography purifies the protein.'],
    [277, 40, 277, 85, 'Pure product', 'Drug-grade antibody or vaccine.'], [150, 175, 150, 130, 'Homogenate', 'Crude mix of plant proteins and the target.']]),
  'pt-biosafety-regulation': note(['Draw the ladder IBSC, RCGM, GEAC, then state committees, with the bodies above or below.'], 'GM regulation flow in India', [
    re(8, 60, 62, 40, 8, C.lblue, C.blue), re(88, 60, 62, 40, 8, C.lgreen, C.green), re(168, 60, 62, 40, 8, C.lamber, C.amber), re(248, 60, 62, 40, 8, C.lviolet, C.violet),
    arrow(70, 80, 86), arrow(150, 80, 166), arrow(230, 80, 246),
    pa('M119 100 V130 M199 100 V130', C.grey, 2), re(88, 130, 62, 24, 6, '#FFFFFF', C.green), re(168, 130, 62, 24, 6, '#FFFFFF', C.amber),
  ], [[38, 20, 38, 60, 'IBSC', 'Institutional Biosafety Committee reviews work inside the institute.'], [118, 20, 118, 60, 'RCGM', 'Review Committee on Genetic Manipulation allows contained work and BRL trials.'],
    [198, 20, 198, 60, 'GEAC', 'Genetic Engineering Appraisal Committee approves large-scale use and release.'], [279, 20, 279, 60, 'SBCC and DLC', 'State and district committees monitor in the field.'],
    [119, 185, 119, 154, 'DBT', 'Department of Biotechnology runs RCGM.'], [199, 185, 199, 154, 'MoEFCC', 'Ministry of Environment, Forest and Climate Change hosts GEAC.']]),
};
