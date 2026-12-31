// Short revision notes and a labelled drawing for each Unit 1 topic.
import { ci, el, re, pa, note, C } from '../../molbio/draw';

// Small gene arrow (pointing right) at x, y.
const gene = (x, y, w, color = C.green) => pa(`M${x} ${y} h${w - 8} l8 5 l-8 5 h-${w - 8} z`, color, 1.5, color);

export default {
  'gp-genome-organization': note(['Draw a bacterium with a circular chromosome, a mitochondrion ring and a human genome bar with exons shaded.'], 'Genome comparison', [
    el(55, 70, 48, 34, C.lblue, C.blue), ci(55, 70, 20, 'none', C.red, 3), ci(84, 80, 5, 'none', C.green, 2),
    re(120, 40, 190, 26, 3, C.lamber, C.amber), re(120, 40, 4, 26, 0, C.green, C.green, 1), re(140, 40, 85, 26, 0, C.lviolet, C.violet, 1),
    ci(60, 160, 22, 'none', C.red, 4), ci(150, 160, 30, 'none', C.green, 4), pa('M135 160 h30 M150 145 v30', C.green, 1.5),
    pa('M230 150 h70 M230 160 h70 M230 170 h70', C.blue, 3),
  ], [[18, 18, 40, 55, 'Nucleoid', 'Circular chromosome of 4.6 Mb in E. coli, about 88 percent coding.'], [100, 105, 84, 80, 'Plasmid', 'Small extra circle of DNA in bacteria.'],
    [126, 20, 122, 40, 'Exons', 'Only about 1.5 percent of the human genome codes for protein.'], [180, 20, 180, 40, 'Repeats', 'About 45 percent of human DNA is transposon-derived (LINE, Alu).'],
    [270, 25, 270, 42, 'Human genome', 'About 3.1 Gb and 20000 genes in 23 chromosome pairs.'], [60, 112, 60, 138, 'Mitochondrial DNA', '16569 bp, 37 genes, maternal inheritance.'],
    [150, 112, 150, 130, 'Chloroplast DNA', 'About 120 to 160 kb circle with photosynthesis genes.'], [265, 190, 265, 172, 'Tandem repeat', 'Satellite, mini- and microsatellite units repeated head to tail.']]),
  'gp-genome-mapping': note(['Draw one chromosome with a band map, a genetic map in cM and a clone contig map linked by markers.'], 'Genome map types', [
    re(25, 20, 270, 18, 9, '#FFFFFF', C.grey), re(60, 20, 14, 18, 0, '#CBD5E1', C.grey, 1), re(110, 20, 20, 18, 0, '#CBD5E1', C.grey, 1), re(200, 20, 24, 18, 0, '#CBD5E1', C.grey, 1), ci(160, 29, 5, C.red, C.red),
    pa('M25 85 H295', C.grey, 3), pa('M55 75 v20 M115 75 v20 M135 75 v20 M215 75 v20 M265 75 v20', C.blue, 3),
    pa('M60 38 L55 75 M160 38 L135 75', '#94A3B8', 1.5), re(30, 120, 100, 9, 3, C.lgreen, C.green), re(100, 138, 100, 9, 3, C.lamber, C.amber), re(170, 156, 110, 9, 3, C.lviolet, C.violet),
    ci(120, 124, 3, C.red, C.red), ci(150, 142, 3, C.red, C.red), ci(190, 160, 3, C.red, C.red),
  ], [[20, 55, 35, 30, 'Cytogenetic map', 'Banding pattern of the stained chromosome; bands named by arm and number.'], [175, 55, 160, 32, 'FISH spot', 'Fluorescent probe marks its band on the chromosome.'],
    [30, 100, 40, 85, 'Genetic map', 'Marker order and distance in cM from recombination.'], [260, 108, 265, 84, 'RFLP or SSR marker', 'Polymorphic marker used to score recombinants.'],
    [20, 145, 40, 129, 'BAC clone', 'Overlapping clones form a contig on the physical map.'], [225, 130, 192, 140, 'STS', 'Unique PCR site used to order overlapping clones.'],
    [270, 182, 250, 166, 'Physical scale', 'Distance in bp, with higher resolution than cM.']]),
  'gp-sequencing-strategies': note(['Draw the three strategies side by side: BAC tiling path, random shotgun reads and flow-cell clusters.'], 'Sequencing strategies', [
    pa('M105 10 V190 M215 10 V190', '#CBD5E1', 1.5),
    re(10, 30, 80, 9, 3, C.lgreen, C.green), re(30, 48, 80, 9, 3, C.lamber, C.amber), re(55, 66, 40, 9, 3, C.lgreen, C.green),
    re(15, 100, 28, 6, 2, C.lblue, C.blue), re(30, 110, 28, 6, 2, C.lblue, C.blue), re(50, 120, 28, 6, 2, C.lblue, C.blue), re(65, 130, 24, 6, 2, C.lblue, C.blue),
    re(125, 30, 60, 8, 2, C.lviolet, C.violet), re(140, 46, 50, 8, 2, C.lviolet, C.violet), re(118, 62, 50, 8, 2, C.lviolet, C.violet), re(150, 78, 45, 8, 2, C.lviolet, C.violet), re(122, 94, 60, 8, 2, C.lviolet, C.violet),
    re(232, 25, 75, 80, 4, C.cream, C.grey), ci(247, 40, 4, C.red, C.red), ci(268, 46, 4, C.green, C.green), ci(290, 38, 4, C.blue, C.blue), ci(250, 70, 4, C.green, C.green), ci(275, 78, 4, C.red, C.red), ci(295, 90, 4, C.amber, C.amber),
    pa('M130 160 C150 140 150 190 170 170 S190 150 205 165', C.grey, 3), ci(255, 150, 6, '#E2E8F0', C.grey), pa('M255 120 V145 M247 130 L255 144 L263 130', C.blue, 2),
  ], [[48, 12, 50, 30, 'BAC tiling path', 'Mapped clones, each shotgun sequenced separately (clone-by-clone).'], [48, 145, 50, 122, 'Reads from one BAC', 'Short reads assembled within the clone.'],
    [160, 12, 160, 30, 'Random shotgun', 'Genome sheared, reads overlap by chance (whole-genome shotgun).'], [165, 110, 155, 95, 'Overlaps', 'Computer joins reads using overlaps.'],
    [270, 10, 268, 42, 'Flow-cell clusters', 'Illumina: bridge-amplified clusters read by reversible terminators.'], [200, 185, 175, 168, 'Long DNA strand', 'Nanopore or PacBio read one long molecule without PCR.'],
    [295, 140, 262, 148, 'Nanopore', 'Strand passes the pore and ionic current changes with each base.']]),
  'gp-assembly-annotation': note(['Draw reads over contigs, a scaffold with an N gap, and gene arrows for annotation; write the N50 steps.'], 'Assembly to annotation', [
    re(15, 15, 60, 7, 2, C.lblue, C.blue), re(55, 27, 60, 7, 2, C.lblue, C.blue), re(95, 39, 60, 7, 2, C.lblue, C.blue),
    re(185, 15, 60, 7, 2, C.lviolet, C.violet), re(225, 27, 60, 7, 2, C.lviolet, C.violet), re(255, 39, 55, 7, 2, C.lviolet, C.violet),
    re(15, 75, 140, 14, 3, C.lblue, C.blue), re(185, 75, 125, 14, 3, C.lviolet, C.violet),
    re(15, 115, 140, 14, 3, C.lblue, C.blue), re(185, 115, 125, 14, 3, C.lviolet, C.violet), re(158, 115, 24, 14, 0, C.lamber, C.amber),
    pa('M15 160 H310', C.grey, 3), gene(25, 148, 40), gene(80, 148, 50, C.red), gene(200, 148, 45), gene(255, 148, 45, C.red),
  ], [[18, 60, 40, 28, 'Overlapping reads', 'Short reads share ends, which lets the assembler join them.'], [265, 58, 265, 40, 'Reads (second region)', 'Coverage is the average depth of reads per base.'],
    [45, 100, 55, 83, 'Contig', 'Gap-free consensus; the longer contigs set the N50.'], [250, 100, 250, 83, 'Contig', 'Another assembled block with no gaps.'],
    [170, 100, 170, 119, 'N gap', 'Unknown stretch of N bases between two contigs.'], [110, 104, 110, 118, 'Scaffold', 'Contigs ordered and oriented with paired reads, Hi-C or optical maps.'],
    [150, 185, 150, 165, 'Gene track', 'Structural annotation marks genes, exons and repeats on the sequence.'], [285, 185, 275, 158, 'Gene on minus strand', 'Functional annotation then names each gene by homology.']]),
  'gp-genome-projects': note(['Draw a time axis and mark 1977, 1995, 1996, 2001, 2003, 2008 and 2022 with the organism or project.'], 'Genome project timeline', [
    pa('M15 100 H305', C.grey, 4), ci(25, 100, 6, C.lred, C.red), ci(70, 100, 6, C.lblue, C.blue), ci(115, 100, 6, C.lgreen, C.green), ci(160, 100, 6, C.lamber, C.amber), ci(205, 100, 6, C.lviolet, C.violet), ci(250, 100, 6, C.lred, C.red), ci(295, 100, 6, C.lblue, C.blue),
    pa('M25 94 V70 M115 94 V70 M205 94 V70 M295 94 V70', C.grey, 1.5), pa('M70 106 V135 M160 106 V135 M250 106 V135', C.grey, 1.5),
    re(5, 50, 40, 20, 3, C.lred, C.red), re(95, 50, 40, 20, 3, C.lgreen, C.green), re(185, 50, 40, 20, 3, C.lviolet, C.violet), re(275, 50, 40, 20, 3, C.lblue, C.blue),
    re(50, 135, 40, 20, 3, C.lblue, C.blue), re(140, 135, 40, 20, 3, C.lamber, C.amber), re(230, 135, 40, 20, 3, C.lred, C.red),
  ], [[25, 30, 25, 60, '1977 phiX174', 'First DNA genome, 5386 bp, by Sanger.'], [70, 185, 70, 150, '1995 H. influenzae', 'First free-living organism, 1.83 Mb, by shotgun.'],
    [115, 30, 115, 60, '1996 Yeast', 'First eukaryote genome, 12 Mb.'], [160, 185, 160, 150, '2001 Draft human', 'Public and Celera drafts published in February 2001.'],
    [205, 30, 205, 60, '2003 Finished human', 'HGP declared complete in April 2003.'], [250, 185, 250, 150, '2008 1000 Genomes', 'Started to map human variation; 2504 people by 2015.'],
    [295, 30, 295, 60, '2022 T2T genome', 'First complete human genome using long reads.']]),
};
