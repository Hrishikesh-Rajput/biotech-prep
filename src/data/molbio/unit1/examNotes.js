// Short revision notes and a labelled drawing for each Unit 1 topic.
import { el, ci, re, pa, arrow, rungs, note, C } from '../draw';

export default {
  'mb-history': note(['Define molecular biology first.', 'Give four milestones with years.', 'End with two applications.'], 'The central dogma', [
    re(20, 75, 70, 50, 10, C.lblue, C.blue), re(125, 75, 70, 50, 10, C.lred, C.red), re(230, 75, 70, 50, 10, C.lgreen, C.green),
    arrow(92, 100, 123), arrow(197, 100, 228), pa('M40 74 q15 -35 30 0 l1 -10 m-1 10 l-9 -5', C.grey),
  ], [[25, 30, 45, 60, 'Replication', 'DNA copies itself.'], [55, 170, 55, 120, 'DNA', 'Stores information.'], [105, 40, 108, 98, 'Transcription', 'DNA to RNA.'],
    [160, 170, 160, 120, 'RNA', 'Carries the message.'], [213, 40, 212, 98, 'Translation', 'RNA to protein.'], [265, 170, 265, 120, 'Protein', 'Does the work.']]),
  'mb-genetic-material': note(['Draw both labelled phage experiments.', 'State what each isotope marks.', 'Write the conclusion: DNA is the genetic material.'], 'Hershey and Chase with phosphorus-32', [
    re(30, 100, 130, 70, 35, C.cream, C.amber), pa('M80 100 L80 70 M62 98 L80 85 L98 98', C.grey), el(80, 50, 22, 24, C.lgreen, C.green),
    pa('M80 108 q-12 12 0 22 t0 22', C.red, 3), el(240, 50, 22, 24, C.lgreen, C.green), pa('M232 45 q8 10 16 0', C.red, 3),
  ], [[30, 25, 62, 45, 'Protein coat', 'Stays outside; marked by sulphur-35.'], [140, 40, 80, 76, 'Phage tail', 'Injects the DNA.'],
    [185, 140, 85, 130, 'Injected DNA', 'Carries phosphorus-32 into the cell.'], [105, 188, 110, 168, 'Bacterium', 'Makes new phages.'], [295, 100, 248, 48, 'New phage', 'Some carry P-32.']]),
  'mb-dna-structure': note(['Mark 5\' and 3\' ends, antiparallel.', 'Show two bonds for A-T and three for G-C.', 'Give 10 to 10.5 bp per turn for B-DNA.'], 'Flattened double helix', [
    pa('M40 50 H285', C.blue, 6), pa('M40 150 H285', C.red, 6),
    rungs(70, 55, 100, 4, 60, C.green), rungs(70, 100, 145, 4, 60, C.amber),
  ], [[20, 25, 42, 50, '5 prime end', 'Free phosphate on the top strand.'], [300, 25, 283, 50, '3 prime end', 'Free hydroxyl.'],
    [160, 20, 160, 50, 'Sugar-phosphate backbone', 'Outer chain.'], [40, 105, 70, 80, 'Base', 'A, T, G or C.'],
    [225, 105, 190, 100, 'Base pair', 'Held by hydrogen bonds.'], [300, 180, 270, 150, 'Antiparallel strand', 'Runs the opposite way.']]),
  'mb-rna': note(['Draw the tRNA cloverleaf with four arms.', 'Label anticodon and CCA end.', 'Compare RNA with DNA in three points.'], 'tRNA cloverleaf', [
    pa('M150 30 V70 H90 M90 90 H150 V135 M170 135 V90 H230 M230 70 H170 V42', C.blue, 4),
    ci(70, 80, 22, 'none', C.blue, 4), ci(250, 80, 22, 'none', C.blue, 4), ci(160, 157, 24, 'none', C.blue, 4), ci(150, 24, 7, C.lred, C.red),
    rungs(155, 45, 65, 1, 1), pa('M148 181 h6 m4 0 h6 m4 0 h6', C.red, 5),
  ], [[80, 20, 143, 22, 'Amino acid site', '3 prime CCA end.'], [25, 40, 55, 65, 'D arm', 'Contains dihydrouridine.'], [295, 40, 265, 65, 'T arm', 'Contains ribothymidine and pseudouridine.'],
    [60, 160, 136, 158, 'Anticodon arm', 'Reaches the mRNA.'], [260, 170, 172, 182, 'Anticodon', 'Pairs with a codon.']]),
  'mb-denaturation': note(['Draw a sigmoid curve of A260 against temperature.', 'Mark Tm at the midpoint.', 'Say how G-C content shifts the curve.'], 'DNA melting curve', [
    pa('M50 20 V170 H300', C.grey), pa('M55 150 H110 C160 150 160 50 210 50 H290', C.blue, 4), pa('M160 170 V100 H50', C.grey, 1),
  ], [[20, 40, 50, 30, 'Absorbance at 260 nm', 'Rises as strands part.'], [90, 110, 90, 150, 'Double stranded', 'Low absorbance.'],
    [200, 130, 160, 100, 'Tm', 'Half of the DNA is melted.'], [260, 100, 260, 50, 'Single stranded', 'High absorbance.'], [280, 190, 260, 170, 'Temperature', 'Increases to the right.']]),
  'mb-genome': note(['Make a comparison table.', 'Draw the nucleosome with about 147 bp.', 'Mention plasmids and introns.'], 'Prokaryote and eukaryote DNA', [
    el(75, 95, 65, 75, C.cream, C.amber), pa('M50 75 q30 -25 45 5 t-25 40 t-20 -45', C.blue, 3), ci(95, 140, 10, 'none', C.red, 3),
    ci(200, 100, 20, C.lviolet, C.violet), ci(265, 100, 20, C.lviolet, C.violet), pa('M160 80 C190 70 215 75 215 95 C215 125 185 125 180 105 C180 80 225 80 250 92 C290 100 270 130 250 110 C245 90 290 75 305 85', C.blue, 3),
  ], [[20, 20, 62, 72, 'Nucleoid', 'Bacterial chromosome region.'], [130, 180, 100, 145, 'Plasmid', 'Small extra circle.'],
    [185, 40, 200, 85, 'Histone octamer', 'Core of the nucleosome.'], [235, 165, 195, 118, 'Wrapped DNA', 'About 147 bp.'], [305, 40, 235, 88, 'Linker DNA', 'Between nucleosomes.']]),
};
