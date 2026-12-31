// Short revision notes and a labelled drawing for each Genomics and Proteomics Unit 2 topic.
import { el, ci, re, pa, arrow, down, wave, note, C } from '../../molbio/draw';

// Deterministic scatter of dots for the Manhattan plot.
const manhattan = () => {
  const dots = [];
  for (let i = 0; i < 70; i++) {
    const x = 36 + (i * 263) / 70 + ((i * 7) % 5);
    const h = ((i * 37) % 23) / 23;
    const y = 175 - 8 - h * h * 50 - ((i * 13) % 4) * 4;
    dots.push(ci(x, y, 2.5, i % 14 < 7 ? C.blue : C.grey, 'none', 0));
  }
  [[200, 150], [202, 125], [200, 100], [204, 80], [201, 62], [203, 45], [199, 110]].forEach(([x, y]) => dots.push(ci(x, y, 3, C.blue, 'none', 0)));
  return dots;
};

export default {
  'gp-transcriptomics': note(['Draw the two labelled samples, the slide with coloured spots and the scanner reading.'], 'Two-colour microarray', [
    re(10, 30, 38, 30, 4, C.lred, C.red), re(10, 110, 38, 30, 4, C.lgreen, C.green),
    pa('M48 45 H95 V90 H120', C.grey, 2.5), pa('M48 125 H95 V105 H120', C.grey, 2.5),
    re(125, 20, 185, 165, 6, C.lblue, C.blue, 3),
    ci(155, 55, 10, C.red, C.red), ci(195, 55, 10, C.lgreen, C.green), ci(235, 55, 10, C.lamber, C.amber), ci(275, 55, 10, C.lred, C.red),
    ci(155, 95, 10, C.lamber, C.amber), ci(195, 95, 10, C.green, C.green), ci(235, 95, 10, C.red, C.red), ci(275, 95, 10, C.lgreen, C.green),
    ci(155, 135, 10, C.lgreen, C.green), ci(195, 135, 10, C.lamber, C.amber), ci(235, 135, 10, C.lamber, C.amber), ci(275, 135, 10, C.lred, C.red),
  ], [[20, 12, 30, 35, 'Test cDNA', 'Labelled with Cy5 (red).'], [20, 175, 30, 130, 'Control cDNA', 'Labelled with Cy3 (green).'],
    [90, 15, 90, 65, 'Mix and hybridise', 'Both samples bind probes on the slide.'], [300, 175, 280, 145, 'Probe spot', 'Known DNA at each spot.'],
    [155, 175, 195, 100, 'Green spot', 'Down in the test: log2 ratio negative.'], [300, 15, 235, 50, 'Yellow spot', 'No change between samples.'],
    [155, 15, 155, 45, 'Red spot', 'Up in the test: log2 ratio positive.']]),
  'gp-rna-seq': note(['Draw the workflow boxes and reads piled up on the exons of a gene.'], 'RNA-seq workflow and read counts', [
    re(10, 15, 62, 28, 4, C.lred, C.red), re(90, 15, 62, 28, 4, C.lblue, C.blue), re(170, 15, 62, 28, 4, C.lamber, C.amber), re(250, 15, 62, 28, 4, C.lgreen, C.green),
    arrow(73, 29, 89), arrow(153, 29, 169), arrow(233, 29, 249),
    pa('M20 165 H300', C.grey, 3), re(50, 155, 80, 20, 2, C.lviolet, C.violet), re(190, 155, 80, 20, 2, C.lviolet, C.violet),
    pa('M55 140 H95 M70 130 H110 M85 120 H125 M60 110 H100 M95 100 H125', C.blue, 4), pa('M195 140 H235 M210 130 H250 M200 120 H240', C.blue, 4),
  ], [[20, 60, 40, 45, 'RNA', 'Remove rRNA or select poly-A.'], [100, 60, 120, 45, 'cDNA library', 'Fragments with adapters.'], [180, 60, 200, 45, 'Reads', 'Millions of short sequences.'],
    [275, 60, 280, 45, 'Counts', 'Reads per gene, then RPKM or TPM.'], [20, 185, 90, 165, 'Exon', 'Reads align to exons.'], [160, 105, 110, 115, 'Aligned reads', 'Piles show expression level.'],
    [290, 185, 230, 140, 'Fewer reads', 'Lower expression of this exon.']]),
  'gp-gene-function': note(['Draw a gene with a reporter, a knockout cross, mRNA with siRNA and the protein.'], 'Ways to test gene function', [
    pa('M20 45 H300', C.grey, 3), re(40, 35, 40, 20, 2, C.lamber, C.amber), re(120, 35, 100, 20, 2, C.lblue, C.blue),
    pa('M150 25 L190 65 M190 25 L150 65', C.red, 4),
    down(170, 70, 90), wave(110, 110, 4, C.green), pa('M150 95 L160 125', C.amber, 4),
    down(170, 130, 150), el(130, 170, 36, 18, C.lviolet, C.violet, 2), ci(250, 170, 16, C.lgreen, C.green, 3), pa('M166 170 H234', C.grey, 2),
  ], [[20, 15, 60, 38, 'Promoter', 'Fused to a reporter gene.'], [250, 15, 185, 30, 'Knockout', 'Gene disrupted: no protein.'],
    [270, 95, 190, 100, 'mRNA', 'Target of RNAi.'], [20, 115, 152, 110, 'siRNA cut', 'Dicer and RISC cleave mRNA.'],
    [20, 185, 105, 172, 'Protein', 'Loss shows the phenotype.'], [290, 130, 252, 160, 'GFP', 'Reporter glows green in cells.']]),
  'gp-comparative-genomics': note(['Draw two chromosomes with coloured blocks joined by lines, one pair crossing.'], 'Synteny map', [
    pa('M15 55 H305', C.grey, 4), pa('M15 145 H305', C.grey, 4),
    re(30, 46, 50, 18, 2, C.lred, C.red), re(100, 46, 50, 18, 2, C.lblue, C.blue), re(170, 46, 50, 18, 2, C.lgreen, C.green), re(240, 46, 50, 18, 2, C.lamber, C.amber),
    re(30, 136, 50, 18, 2, C.lred, C.red), re(100, 136, 50, 18, 2, C.lgreen, C.green), re(170, 136, 50, 18, 2, C.lblue, C.blue), re(240, 136, 50, 18, 2, C.lamber, C.amber),
    pa('M55 64 V136', C.red, 2.5), pa('M125 64 L195 136', C.blue, 2.5), pa('M195 64 L125 136', C.green, 2.5), pa('M265 64 V136', C.amber, 2.5),
  ], [[10, 12, 40, 48, 'Species A', 'Genes in order on a chromosome.'], [10, 185, 40, 150, 'Species B', 'Same genes in a related species.'],
    [100, 12, 70, 56, 'Conserved block', 'Same genes in same order: synteny.'], [60, 95, 55, 100, 'Ortholog pair', 'Joined by a straight line.'],
    [290, 95, 265, 100, 'Unchanged block', 'Straight line means collinear.'], [160, 100, 160, 100, 'Crossing lines', 'Inversion or rearrangement.']]),
  'gp-variation-gwas': note(['Draw axes, scattered dots, a peak and the genome-wide significance line.'], 'Manhattan plot', [
    pa('M30 15 V175 H310', C.grey, 2.5), pa('M30 73 H310', C.red, 2), ...manhattan(),
  ], [[10, 15, 30, 40, '-log10 p', 'Higher means stronger evidence.'], [290, 185, 250, 175, 'Genome position', 'Chromosomes in order.'],
    [275, 55, 270, 73, 'p = 5 x 10^-8', 'Cut-off, -log10 p about 7.3.'], [150, 25, 201, 45, 'Peak', 'Locus linked with the trait.'],
    [100, 185, 95, 160, 'Background SNPs', 'No association: low points.'], [60, 100, 70, 118, 'Alternate colours', 'Each colour is one chromosome.']]),
};
