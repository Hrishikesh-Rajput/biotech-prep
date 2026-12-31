// Short revision notes and a labelled drawing for each Unit 4 topic.
import { ci, re, pa, arrow, down, note, C } from '../../molbio/draw';

// Straight arrow from (x1,y1) to (x2,y2) with a head.
const ar = (x1, y1, x2, y2, color = '#334155') => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = (d) => `${(x2 - 7 * Math.cos(a + d)).toFixed(1)} ${(y2 - 7 * Math.sin(a + d)).toFixed(1)}`;
  return pa(`M${x1} ${y1} L${x2} ${y2} M${h(0.5)} L${x2} ${y2} L${h(-0.5)}`, color, 2.5);
};
const ln = (x1, y1, x2, y2, color = '#64748B') => pa(`M${x1} ${y1} L${x2} ${y2}`, color, 2);

export default {
  'gp-multi-omics': note(['Draw the omics layers as a ladder from genome to phenotype and name the tool for each.'], 'Omics layers', [
    re(20, 4, 160, 24, 5, C.lblue, C.blue), re(20, 36, 160, 24, 5, C.lviolet, C.violet), re(20, 68, 160, 24, 5, C.lgreen, C.green),
    re(20, 100, 160, 24, 5, C.lamber, C.amber), re(20, 132, 160, 24, 5, C.lred, C.red), re(20, 164, 160, 24, 5, C.cream, C.grey),
    down(100, 28, 36), down(100, 60, 68), down(100, 92, 100), down(100, 124, 132), down(100, 156, 164),
  ], [[255, 16, 180, 16, 'Genome', 'DNA sequence and variants; sequencing.'], [255, 48, 180, 48, 'Epigenome', 'Methylation and histone marks.'],
    [255, 80, 180, 80, 'Transcriptome', 'All RNA; RNA-seq.'], [255, 112, 180, 112, 'Proteome', 'Proteins and modifications; LC-MS/MS.'],
    [255, 144, 180, 144, 'Metabolome', 'Small molecules; NMR or MS.'], [255, 176, 180, 176, 'Phenome', 'Observed traits; closest to the metabolome.']]),
  'gp-network-analysis': note(['Draw a hub with spokes, one dense module and a feed-forward loop; label node, edge, hub.'], 'Biological network', [
    pa('M165 55 L230 85 L170 115 Z', C.violet, 2, C.lviolet),
    ln(110, 100, 60, 50), ln(110, 100, 110, 35), ln(110, 100, 165, 55), ln(110, 100, 170, 115), ln(110, 100, 115, 165), ln(110, 100, 55, 140),
    ci(60, 50, 8, C.lblue, C.blue), ci(110, 35, 8, C.lblue, C.blue), ci(165, 55, 8, C.lblue, C.blue), ci(170, 115, 8, C.lblue, C.blue),
    ci(115, 165, 8, C.lblue, C.blue), ci(55, 140, 8, C.lblue, C.blue), ci(230, 85, 8, C.lblue, C.blue), ci(110, 100, 14, C.lred, C.red),
    ar(213, 168, 238, 154, C.green), ar(262, 154, 287, 168, C.green), ar(214, 178, 284, 178, C.green),
    ci(205, 172, 8, C.lamber, C.amber), ci(250, 150, 8, C.lamber, C.amber), ci(295, 172, 8, C.lamber, C.amber),
  ], [[20, 20, 53, 45, 'Node', 'A gene, protein or metabolite.'], [140, 15, 111, 100, 'Edge', 'An interaction between two nodes.'],
    [15, 100, 96, 100, 'Hub', 'Node with very many links; often essential.'], [255, 40, 220, 80, 'Module', 'Densely linked group working as a unit.'],
    [225, 125, 232, 150, 'Feed-forward loop', 'X acts on Z directly and through Y; filters short signals.'], [60, 185, 60, 148, 'Low degree node', 'Most nodes have few links (scale-free).'],
    [300, 130, 298, 164, 'Target node', 'Z receives two inputs.']]),
  'gp-pharmacogenomics': note(['Draw the flow from sample to dose and the drug-level curves of three metaboliser types.'], 'Drug response flow', [
    re(8, 8, 62, 40, 5, C.lblue, C.blue), re(88, 8, 62, 40, 5, C.lviolet, C.violet), re(168, 8, 62, 40, 5, C.lamber, C.amber), re(248, 8, 62, 40, 5, C.lgreen, C.green),
    arrow(72, 28, 87), arrow(152, 28, 167), arrow(232, 28, 247),
    pa('M40 75 V185 H305', C.grey, 2.5),
    pa('M45 182 C60 100 90 90 150 105 C220 125 270 140 295 150', C.red, 3),
    pa('M45 182 C60 125 90 115 150 140 C200 162 260 172 295 176', C.green, 3),
    pa('M45 182 C58 155 80 155 120 172 S200 182 295 183', C.blue, 3),
  ], [[39, 64, 39, 48, 'Patient sample', 'Blood or saliva for DNA.'], [119, 64, 119, 48, 'Genotyping', 'Variants of CYP2D6, CYP2C19, TPMT, HLA-B.'],
    [199, 64, 199, 48, 'Phenotype call', 'Poor, intermediate, normal or ultrarapid.'], [279, 64, 279, 48, 'Dose or drug', 'Adjust dose or choose another drug.'],
    [250, 112, 240, 133, 'Poor metaboliser', 'Drug stays high: toxicity (or no activation of a prodrug).'], [230, 190, 200, 176, 'Ultrarapid', 'Drug cleared fast: low level (or toxic metabolite from a prodrug).'],
    [20, 100, 40, 120, 'Plasma level', 'Drug level in blood against time.']]),
  'gp-metagenomics-agri': note(['Draw the workflow from environmental sample to reads, contigs and bins, with the 16S gene regions.'], 'Metagenomics workflow', [
    re(8, 10, 64, 60, 6, '#FEF3C7', C.amber), ci(25, 28, 6, C.lred, C.red), ci(45, 24, 6, C.lblue, C.blue), ci(33, 46, 6, C.lgreen, C.green), ci(56, 50, 6, C.lviolet, C.violet),
    arrow(74, 40, 90), re(92, 10, 64, 60, 6, '#F8FAFC', C.grey),
    pa('M100 22 h30 M110 34 h40 M100 46 h25 M128 46 h22 M104 58 h44', C.blue, 3),
    arrow(158, 40, 174), re(176, 10, 64, 60, 6, '#F8FAFC', C.grey),
    pa('M184 24 h48 M184 40 h40 M184 56 h48', C.green, 6),
    arrow(242, 40, 256), re(258, 10, 56, 60, 6, '#F8FAFC', C.grey),
    ci(274, 28, 9, C.lred, C.red), ci(298, 28, 9, C.lblue, C.blue), ci(286, 54, 9, C.lgreen, C.green),
    re(10, 120, 200, 16, 3, C.lblue, C.blue), re(40, 120, 14, 16, 0, C.lred, C.red), re(95, 120, 14, 16, 0, C.lred, C.red), re(150, 120, 14, 16, 0, C.lred, C.red),
    re(10, 160, 80, 20, 0, C.lgreen, C.green), re(90, 160, 60, 20, 0, C.lamber, C.amber), re(150, 160, 60, 20, 0, C.lviolet, C.violet),
    pa('M228 140 h56 v-9 l18 13 l-18 13 v-9 h-56 z', C.amber, 2, C.lamber),
  ], [[40, 88, 40, 70, 'Environmental sample', 'Soil, water or gut: many species, mostly unculturable.'], [124, 88, 124, 70, 'Reads', 'Short sequences from all DNA (shotgun).'],
    [208, 88, 208, 70, 'Contigs', 'Reads assembled into longer pieces.'], [286, 88, 286, 70, 'Bins (MAGs)', 'Contigs grouped into genomes of single species.'],
    [110, 105, 102, 120, '16S variable region', 'V1 to V9 identify the taxon; conserved parts hold primers.'], [110, 190, 100, 180, 'Taxonomy bar', 'Share of each taxon from OTUs or ASVs.'],
    [268, 175, 268, 150, 'Annotated gene', 'Function gene such as resistance or a new enzyme.']]),
  'gp-ethics-data': note(['Draw participant, consent, de-identification, controlled and open archives, and data reuse.'], 'Data flow', [
    re(8, 22, 44, 36, 3, C.lamber, C.amber), pa('M15 32 h30 M15 40 h30 M15 48 h20', C.amber, 2),
    ci(30, 105, 10, C.lblue, C.blue), pa('M12 160 q18 -45 36 0 z', C.blue, 2, C.lblue),
    ar(52, 125, 74, 112), re(74, 80, 56, 44, 6, C.lviolet, C.violet),
    ln(132, 100, 150, 57, C.grey), ln(132, 104, 150, 142, C.grey),
    re(150, 35, 82, 44, 6, C.lred, C.red), re(150, 120, 82, 44, 6, C.lgreen, C.green),
    re(180, 54, 22, 16, 2, C.lamber, C.amber), pa('M185 54 v-6 a6 6 0 0 1 12 0 v6', C.amber, 2),
    pa('M162 144 h58 M162 154 h40', C.green, 2),
    ar(234, 57, 270, 90, C.red), ar(234, 142, 270, 110, C.green), ci(285, 100, 16, C.lamber, C.amber),
  ], [[30, 10, 30, 22, 'Informed consent', 'Participant agrees to use, storage and sharing.'], [30, 185, 30, 160, 'Participant', 'Donor of the sample and its data.'],
    [102, 150, 102, 124, 'De-identify', 'Remove names; reduces re-identification risk.'], [190, 12, 190, 35, 'Controlled access', 'dbGaP or EGA: needs committee approval.'],
    [190, 185, 190, 165, 'Open archive', 'GenBank, UniProt, PRIDE: accession and FAIR data.'], [285, 55, 285, 84, 'Reuse', 'New studies cite the accession.']]),
};
