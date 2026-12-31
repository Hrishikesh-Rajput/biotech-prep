// Short revision notes and a labelled drawing for each Unit 4 topic.
import { ci, re, pa, arrow, note, C } from '../../molbio/draw';

const HM = {
  B: '#1D4ED8', b: '#93C5FD', W: '#F1F5F9', r: '#FCA5A5', R: '#B91C1C',
};
const rows = ['BBbRR', 'BbBrR', 'bBWRr', 'BbWrR', 'RrWBB', 'rRWBb'];
const cells = rows.flatMap((row, i) => [...row].map((k, j) => re(100 + j * 24, 30 + i * 18, 24, 18, 0, HM[k], '#FFFFFF', 1)));

export default {
  'bi-genome-annotation': note(['Draw the pipeline boxes and a gene model with exons and introns.'], 'Annotation pipeline', [
    re(10, 25, 50, 50, 6, C.lblue, C.blue), re(74, 25, 50, 50, 6, C.lamber, C.amber), re(138, 25, 50, 50, 6, C.lgreen, C.green),
    re(202, 25, 50, 50, 6, C.lviolet, C.violet), re(266, 25, 44, 50, 6, C.lred, C.red),
    arrow(60, 50, 74), arrow(124, 50, 138), arrow(188, 50, 202), arrow(252, 50, 266),
    pa('M30 130 H290', C.grey, 2), re(50, 118, 30, 24, 2, C.green, C.green), re(120, 118, 40, 24, 2, C.green, C.green), re(210, 118, 30, 24, 2, C.green, C.green),
    pa('M80 130 L100 112 L120 130 M160 130 L185 112 L210 130', C.grey, 2),
  ], [[35, 12, 35, 30, 'Genome contigs', 'Assembled DNA sequence.'], [99, 12, 99, 30, 'Repeat masking', 'Hide repeats first.'],
    [163, 12, 163, 30, 'Gene prediction', 'Ab initio plus RNA-seq evidence.'], [227, 12, 227, 30, 'Functional annotation', 'BLAST, HMMER, GO.'],
    [288, 12, 288, 30, 'GFF3 output', 'Features with start, end, strand.'], [65, 175, 65, 143, 'Exon', 'Coding part of the gene.'],
    [140, 175, 140, 117, 'Intron', 'Removed by splicing.']]),
  'bi-docking-drug-design': note(['Show the pocket, the ligand and the hydrogen bonds.'], 'Ligand in a binding pocket', [
    re(30, 25, 220, 150, 60, C.lamber, C.amber, 3), ci(200, 85, 32, C.cream, C.amber), re(165, 50, 70, 70, 0, 'none', C.blue, 2),
    pa('M188 85 L202 76 L216 88 M202 76 L205 97', C.violet, 3), ci(188, 85, 6, C.violet, C.violet), ci(202, 76, 6, C.violet, C.violet),
    ci(216, 88, 6, C.violet, C.violet), ci(205, 97, 6, C.violet, C.violet),
    ci(172, 110, 6, C.green, C.green), ci(232, 105, 6, C.green, C.green), pa('M188 85 L172 110 M216 88 L232 105', C.red, 2),
  ], [[40, 190, 80, 140, 'Receptor', 'Target protein from PDB.'], [285, 20, 215, 62, 'Binding pocket', 'Active site cavity.'],
    [285, 150, 205, 95, 'Ligand', 'Small molecule being docked.'], [20, 20, 180, 98, 'Hydrogen bond', 'Key contact that adds score.'],
    [290, 70, 235, 70, 'Grid box', 'Region searched by the program.'], [200, 190, 232, 111, 'Key residue', 'Amino acid that binds the ligand.']]),
  'bi-transcriptome-analysis': note(['Draw rows as genes, columns as samples, a dendrogram and a colour key.'], 'Expression heat map', [
    ...cells,
    re(100, 18, 72, 8, 0, C.blue, C.blue, 1), re(172, 18, 48, 8, 0, C.red, C.red, 1),
    pa('M98 39 H80 V57 H98 M98 75 H80 V93 H98 M98 111 H80 V129 H98 M80 48 H62 V84 H80 M62 66 H45 V120 H80', C.grey, 2),
    re(100, 160, 24, 10, 0, HM.B, '#FFFFFF', 1), re(124, 160, 24, 10, 0, HM.b, '#FFFFFF', 1), re(148, 160, 24, 10, 0, HM.W, C.grey, 1),
    re(172, 160, 24, 10, 0, HM.r, '#FFFFFF', 1), re(196, 160, 24, 10, 0, HM.R, '#FFFFFF', 1),
  ], [[20, 40, 45, 90, 'Dendrogram', 'Tree from hierarchical clustering.'], [20, 150, 100, 135, 'Row is a gene', 'Each row one gene.'],
    [300, 12, 190, 22, 'Column is a sample', 'Blue strip control, red strip treated.'], [300, 62, 184, 40, 'Red is high', 'Strong expression.'],
    [300, 125, 184, 111, 'Blue is low', 'Weak expression.'], [270, 175, 222, 165, 'Colour key', 'Low to high scale.']]),
  'bi-systems-biology': note(['Draw nodes and edges, circle the hub and name one measure.'], 'Interaction network', [
    pa('M160 100 L100 55 M160 100 L160 40 M160 100 L220 55 M160 100 L235 105 M160 100 L215 155 M160 100 L150 160 M160 100 L95 140 M160 100 L80 95', C.grey, 2),
    pa('M100 55 L160 40 L220 55 M215 155 L235 105 M150 160 L95 140 L80 95 L100 55 M220 55 L285 60 M235 105 L285 60', C.grey, 2),
    ci(160, 100, 15, C.lred, C.red, 3), ci(100, 55, 9, C.lblue, C.blue), ci(160, 40, 9, C.lblue, C.blue), ci(220, 55, 9, C.lblue, C.blue),
    ci(235, 105, 9, C.lblue, C.blue), ci(215, 155, 9, C.lblue, C.blue), ci(150, 160, 9, C.lblue, C.blue), ci(95, 140, 9, C.lblue, C.blue),
    ci(80, 95, 9, C.lblue, C.blue), ci(285, 60, 8, C.lgreen, C.green),
  ], [[20, 20, 150, 92, 'Hub', 'Node with very many links, often essential.'], [30, 178, 95, 142, 'Node', 'Protein, gene or metabolite.'],
    [290, 175, 187, 128, 'Edge', 'Interaction between two nodes.'], [290, 20, 285, 60, 'Low-degree node', 'Most nodes have few links.'],
    [160, 15, 130, 47, 'Connected neighbours', 'Clustering coefficient shows this.']]),
  'bi-programming-statistics': note(['Show the script flow from input file to output plot, with ethics beneath.'], 'Script flow', [
    re(15, 60, 50, 70, 4, C.cream, C.grey), pa('M25 80 h30 M25 92 h30 M25 104 h22 M25 116 h30', C.grey, 2), arrow(68, 95, 90),
    re(92, 60, 60, 70, 8, C.lblue, C.blue), ci(122, 95, 16, 'none', C.blue, 3), pa('M132 80 l6 4 l-8 4', C.blue, 2), arrow(155, 95, 175),
    re(177, 60, 60, 70, 8, C.lgreen, C.green), pa('M185 115 C200 65 215 65 230 115', C.green, 3), pa('M222 75 V118', C.red, 2), arrow(240, 95, 255),
    pa('M258 125 H312 M258 125 V65', C.grey, 2), re(264, 100, 10, 25, 0, C.lamber, C.amber), re(280, 80, 10, 45, 0, C.lamber, C.amber), re(296, 95, 10, 30, 0, C.lamber, C.amber),
    re(100, 150, 120, 28, 8, C.lviolet, C.violet),
  ], [[20, 25, 40, 62, 'Input file', 'FASTA or table read by code.'], [122, 25, 122, 78, 'Loop', 'Process each record.'],
    [207, 25, 222, 90, 'Statistics', 'p-value against alpha 0.05.'], [295, 25, 285, 95, 'Output plot', 'Table or figure of results.'],
    [160, 192, 160, 178, 'Ethics and sharing', 'Consent, privacy, FAIR data.']]),
};
