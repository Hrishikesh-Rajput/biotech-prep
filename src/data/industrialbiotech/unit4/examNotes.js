// Short revision notes and a labelled drawing for each Unit 4 topic.
import { ci, re, pa, arrow, down, note, C } from '../../molbio/draw';

export default {
  'ib-biofuels-biorefinery': note(['Draw biomass entering a converter and three product streams.'], 'Biorefinery', [
    re(10, 75, 60, 50, 8, C.lgreen, C.green), arrow(72, 100, 100), ci(130, 100, 30, C.lamber, C.amber),
    pa('M160 92 L213 45', C.grey, 2.5), pa('M160 100 H213', C.grey, 2.5), pa('M160 108 L213 155', C.grey, 2.5),
    re(215, 28, 95, 30, 6, C.lblue, C.blue), re(215, 85, 95, 30, 6, C.lred, C.red), re(215, 142, 95, 30, 6, C.lviolet, C.violet),
  ], [[20, 25, 40, 78, 'Biomass', 'Crops, straw, bagasse, wastes.'], [130, 30, 130, 72, 'Conversion', 'Pretreatment, enzymes, fermentation, gasification.'],
    [300, 12, 280, 43, 'Fuels', 'Ethanol, biodiesel, biogas.'], [300, 72, 280, 100, 'Power and heat', 'Lignin and bagasse burnt.'], [300, 128, 280, 157, 'Chemicals', 'Lactic and succinic acid.']]),
  'ib-bioplastics-chemicals': note(['Draw sugar to lactic acid to PLA chain and a PHA cell.'], 'Monomer to polymer', [
    ci(40, 100, 28, C.lblue, C.blue), arrow(70, 100, 100), ci(125, 100, 22, C.lamber, C.amber), arrow(150, 100, 178),
    pa('M195 100 H295', C.grey, 3), ci(195, 100, 9, C.lgreen, C.green), ci(220, 100, 9, C.lgreen, C.green), ci(245, 100, 9, C.lgreen, C.green), ci(270, 100, 9, C.lgreen, C.green), ci(295, 100, 9, C.lgreen, C.green),
    pa('M30 165 q50 -45 100 0 q-50 45 -100 0', C.grey, 2, C.cream), ci(60, 165, 7, C.lviolet, C.violet), ci(85, 160, 7, C.lviolet, C.violet), ci(105, 168, 7, C.lviolet, C.violet),
  ], [[20, 25, 40, 75, 'Sugar', 'Renewable feed.'], [125, 25, 125, 80, 'Lactic acid', 'Monomer made by Lactobacillus.'], [250, 40, 250, 92, 'PLA chain', 'Repeated lactic units.'],
    [200, 188, 106, 168, 'PHA granule', 'Stored polymer in the cell.'], [20, 190, 45, 168, 'Bacterial cell', 'Stores PHB when nitrogen is low.']]),
  'ib-quality-gmp': note(['Show GMP around QA and QC, and IQ then OQ then PQ.'], 'Quality system', [
    re(10, 20, 170, 150, 8, C.lgreen, C.green), re(25, 40, 140, 115, 8, C.lblue, C.blue), re(40, 95, 110, 45, 6, C.lamber, C.amber),
    re(200, 40, 90, 26, 6, C.lviolet, C.violet), down(245, 68, 90), re(200, 92, 90, 26, 6, C.lviolet, C.violet), down(245, 120, 142), re(200, 144, 90, 26, 6, C.lviolet, C.violet),
  ], [[10, 10, 20, 28, 'GMP', 'Rules for premises, people, SOPs, records.'], [45, 190, 70, 130, 'QA', 'System, audits, batch release.'], [105, 190, 95, 118, 'QC', 'Testing of samples.'],
    [305, 53, 292, 53, 'IQ', 'Installed correctly.'], [305, 105, 292, 105, 'OQ', 'Operates in its range.'], [305, 157, 292, 157, 'PQ', 'Performs with product.']]),
  'ib-intellectual-property': note(['Draw the five steps and mark 20 years.'], 'Patent process', [
    re(8, 70, 44, 50, 6, C.lblue, C.blue), arrow(53, 95, 66), re(67, 70, 44, 50, 6, C.lgreen, C.green), arrow(112, 95, 125), re(126, 70, 44, 50, 6, C.lamber, C.amber),
    arrow(171, 95, 184), re(185, 70, 44, 50, 6, C.lviolet, C.violet), arrow(230, 95, 243), re(244, 70, 44, 50, 6, C.lred, C.red),
    pa('M8 160 H295', C.grey, 3), ci(8, 160, 5, C.blue, C.blue), ci(147, 160, 5, C.amber, C.amber), ci(295, 160, 5, C.red, C.red),
  ], [[20, 25, 30, 72, 'Search', 'Check prior art for novelty.'], [80, 25, 89, 72, 'File', 'Specification; deposit microbe under Budapest Treaty.'], [140, 25, 148, 72, 'Publish', 'About 18 months after filing.'],
    [200, 25, 207, 72, 'Examine', 'Report, reply, opposition.'], [260, 25, 266, 72, 'Grant', 'Patent issued.'], [295, 190, 295, 165, '20 years', 'Term counted from filing date.']]),
  'ib-case-studies-economics': note(['Plot cumulative cash against time and mark the payback point.'], 'Payback graph', [
    pa('M45 15 V185', C.grey, 2.5), pa('M45 110 H305', C.grey, 2), pa('M45 170 L290 40', C.blue, 4), ci(45, 170, 5, C.red, C.red), ci(158, 110, 7, C.lgreen, C.green, 3), pa('M158 112 V185', C.green, 2),
  ], [[20, 150, 45, 168, 'Capital outlay', 'Start at minus capital.'], [100, 45, 155, 106, 'Payback point', 'Cumulative cash reaches zero.'], [290, 15, 268, 52, 'Profit region', 'Slope is annual profit.'],
    [20, 80, 48, 108, 'Zero line', 'Time axis; cash = 0.'], [225, 175, 160, 160, 'Payback time', 'Capital divided by annual profit.']]),
};
