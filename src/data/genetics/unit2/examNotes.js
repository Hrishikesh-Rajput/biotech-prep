// Short revision notes and a labelled drawing for each Unit 2 topic.
import { ci, el, re, pa, note, C } from '../../molbio/draw';

export default {
  'ge-chromosome-structure': note(['Draw a nucleosome.', 'Label octamer, DNA, linker DNA and H1.'], 'Nucleosome', [
    pa('M10 150 C50 150 90 135 116 118', C.blue, 4), pa('M204 82 C240 64 275 58 312 58', C.blue, 4),
    el(160, 100, 46, 38, 'none', C.blue, 4), ci(160, 100, 28, C.lviolet, C.violet),
    ci(150, 92, 8, '#FFFFFF', C.violet), ci(170, 92, 8, '#FFFFFF', C.violet), ci(150, 110, 8, '#FFFFFF', C.violet), ci(170, 110, 8, '#FFFFFF', C.violet),
    ci(118, 118, 7, C.lred, C.red),
  ], [[30, 35, 152, 93, 'Histone octamer', 'H2A, H2B, H3, H4 twice each.'], [290, 165, 190, 129, 'DNA, 146 bp', 'Wound 1.65 turns round the core.'],
    [30, 175, 50, 149, 'Linker DNA', 'Joins one nucleosome to the next.'], [30, 105, 112, 118, 'Histone H1', 'Binds linker DNA.']]),
  'ge-linkage-mapping': note(['Draw crossing over between non-sister chromatids.', 'Add a map with distances in cM.'], 'Crossing over and a linkage map', [
    pa('M90 20 V180', C.red, 5), pa('M205 20 V180', C.blue, 5),
    pa('M120 20 V85 C120 105 175 95 175 115 V180', C.red, 5), pa('M175 20 V85 C175 105 120 95 120 115 V180', C.blue, 5),
    ci(90, 55, 6, C.lamber, C.amber), ci(120, 55, 6, C.lamber, C.amber), ci(175, 55, 6, C.lgreen, C.green), ci(205, 55, 6, C.lgreen, C.green),
    ci(90, 150, 6, C.lamber, C.amber), ci(120, 150, 6, C.lgreen, C.green), ci(175, 150, 6, C.lamber, C.amber), ci(205, 150, 6, C.lgreen, C.green),
    pa('M265 30 V135', C.grey, 3), ci(265, 30, 7, C.lamber, C.amber), ci(265, 90, 7, C.lgreen, C.green), ci(265, 132, 7, C.lviolet, C.violet),
  ], [[148, 45, 148, 100, 'Chiasma', 'Crossover between non-sister chromatids.'], [48, 100, 88, 100, 'Parental chromatid', 'Keeps the old gene combination.'],
    [148, 160, 122, 160, 'Recombinant chromatid', 'New combination of alleles.'], [310, 30, 272, 30, 'Gene a', 'Start of the map.'],
    [310, 75, 272, 90, 'Gene b', '10 cM from a.'], [310, 160, 272, 133, 'Gene c', '7 cM from b.']]),
  'ge-sex-genetics': note(['Draw XCXc x XCY.', 'Give half the sons colour-blind.'], 'X-linked cross: carrier mother x normal father', [
    re(120, 60, 58, 58, 6, C.lgreen, C.green), re(180, 60, 58, 58, 6, C.lamber, C.amber), re(120, 120, 58, 58, 6, C.lblue, C.blue), re(180, 120, 58, 58, 6, C.lred, C.red),
    ci(150, 42, 11, C.lgreen, C.green), ci(210, 42, 11, C.lred, C.red), ci(100, 90, 11, C.lgreen, C.green), ci(100, 150, 11, C.lviolet, C.violet),
  ], [[30, 20, 150, 42, 'Eggs of carrier mother', 'XC and Xc.'], [30, 62, 135, 72, 'Normal daughter', 'XCXC.'], [30, 175, 100, 150, 'Y sperm', 'Father passes Y to sons.'],
    [30, 125, 135, 140, 'Normal son', 'XCY.'], [290, 40, 209, 78, 'Carrier daughter', 'XCXc, healthy.'], [290, 160, 209, 150, 'Colour-blind son', 'XcY, 1 of 2 sons.']]),
  'ge-extranuclear': note(['Draw two mitochondrial pedigrees.', 'Show mother affects all, father none.'], 'Mitochondrial inheritance', [
    pa('M155 60 V190', '#CBD5E1', 2),
    pa('M74 45 H100 M87 45 V90 M35 90 H125 M35 90 V106 M80 90 V106 M125 90 V106', C.grey), ci(60, 45, 14, C.red, C.red), re(100, 31, 28, 28, 0, '#FFFFFF', C.grey),
    ci(35, 120, 14, C.red, C.red), re(66, 106, 28, 28, 0, C.red, C.red), ci(125, 120, 14, C.red, C.red),
    pa('M214 45 H236 M225 45 V90 M200 90 H260 M200 90 V106 M260 90 V106', C.grey), re(186, 31, 28, 28, 0, C.red, C.red), ci(250, 45, 14, '#FFFFFF', C.grey),
    ci(200, 120, 14, '#FFFFFF', C.grey), re(246, 106, 28, 28, 0, '#FFFFFF', C.grey),
  ], [[20, 20, 52, 38, 'Affected mother', 'Passes mtDNA mutation to all children.'], [140, 20, 114, 34, 'Normal father', 'His mtDNA is not passed on.'],
    [20, 180, 80, 128, 'All children affected', 'Sons and daughters both.'], [300, 20, 206, 36, 'Affected father', 'Passes nothing.'], [300, 180, 250, 128, 'Children unaffected', 'Inherit mtDNA from the mother.']]),
};
