// Short revision notes and a labelled drawing for each Unit 2 topic.
import { el, ci, re, pa, arrow, note, C } from '../draw';

export default {
  'mb-replication-models': note(['Draw tubes for generations 0, 1 and 2.', 'Say which model each result rejects.'], 'Meselson and Stahl bands', [
    re(40, 30, 45, 140, 20, C.cream, C.grey), re(135, 30, 45, 140, 20, C.cream, C.grey), re(230, 30, 45, 140, 20, C.cream, C.grey),
    pa('M45 140 H80', C.blue, 8), pa('M140 110 H175', C.violet, 8), pa('M235 110 H270', C.violet, 8), pa('M235 75 H270', C.red, 8),
  ], [[15, 185, 55, 140, 'Heavy band', 'N-15 DNA, generation 0.'], [157, 190, 157, 110, 'Intermediate band', 'One heavy and one light strand.'],
    [300, 40, 260, 75, 'Light band', 'Only N-14 DNA.'], [300, 150, 260, 110, 'Hybrid band', 'Still present in generation 2.']]),
  'mb-replication-enzymes': note(['Draw a fork with every protein placed.', 'Write one job per enzyme.'], 'Proteins at the fork', [
    pa('M20 100 H110 L290 40', C.blue, 5), pa('M20 108 H110 L290 168', C.blue, 5), ci(112, 104, 17, C.lamber, C.amber),
    ci(170, 82, 9, C.lgreen, C.green), ci(195, 73, 9, C.lgreen, C.green), el(230, 70, 18, 12, C.lviolet, C.violet),
    pa('M190 137 l22 8', C.red, 5), el(235, 145, 20, 13, C.lviolet, C.violet), el(45, 104, 9, 20, C.lred, C.red),
  ], [[30, 40, 45, 88, 'Topoisomerase', 'Relieves supercoils.'], [105, 40, 112, 90, 'Helicase', 'Opens DNA.'], [175, 25, 182, 74, 'SSB proteins', 'Hold strands apart.'],
    [285, 95, 240, 76, 'Polymerase', 'Adds nucleotides.'], [140, 175, 198, 142, 'RNA primer', 'Made by primase.']]),
  'mb-prok-replication': note(['Draw the theta form.', 'Label origin, both forks and Ter.'], 'Theta form of a bacterial chromosome', [
    ci(160, 100, 72, 'none', C.blue, 5), pa('M100 62 C130 110 190 110 220 62', C.red, 5), ci(160, 28, 7, C.lamber, C.amber), ci(160, 172, 7, C.lred, C.red),
  ], [[60, 20, 153, 28, 'oriC', 'Single origin.'], [40, 70, 100, 62, 'Replication fork', 'One of two.'], [285, 45, 222, 62, 'Second fork', 'Moves the other way.'],
    [255, 170, 167, 172, 'Ter region', 'Forks meet here.'], [160, 130, 160, 98, 'New strand', 'Inside the loop.']]),
  'mb-euk-replication': note(['Show several bubbles on a linear chromosome.', 'Show the 3 prime overhang at the end.', 'Name telomerase parts: TERT and RNA.'], 'Origins and telomeres', [
    pa('M15 55 H305', C.blue, 4), el(80, 55, 30, 18, C.cream, C.blue), el(170, 55, 40, 22, C.cream, C.blue), el(260, 55, 25, 15, C.cream, C.blue),
    pa('M40 135 H290', C.blue, 5), pa('M40 148 H220', C.red, 5), el(268, 118, 30, 22, C.lviolet, C.violet), pa('M255 126 h26', C.green, 3),
  ], [[80, 15, 80, 40, 'Replication bubble', 'Starts at one origin.'], [20, 90, 25, 55, 'Linear DNA', 'Eukaryotic chromosome.'],
    [170, 180, 170, 148, 'Lagging end gap', 'Cannot be filled.'], [235, 180, 250, 137, '3 prime overhang', 'Template for telomerase.'],
    [210, 100, 245, 115, 'Telomerase', 'Adds repeats.']]),
  'mb-mutations': note(['Give an example codon for each type.', 'Define transition and transversion.'], 'Point mutation and thymine dimer', [
    re(30, 35, 30, 30, 4, C.lblue, C.blue), re(65, 35, 30, 30, 4, C.lblue, C.blue), re(100, 35, 30, 30, 4, C.lblue, C.blue), arrow(142, 50, 178),
    re(190, 35, 30, 30, 4, C.lblue, C.blue), re(225, 35, 30, 30, 4, C.lred, C.red), re(260, 35, 30, 30, 4, C.lblue, C.blue),
    pa('M40 150 H280', C.grey, 4), re(125, 118, 25, 32, 4, C.lamber, C.amber), re(160, 118, 25, 32, 4, C.lamber, C.amber), pa('M150 128 h10 M150 140 h10', C.red, 3),
  ], [[80, 92, 80, 65, 'Original codon', 'Three bases.'], [240, 92, 240, 65, 'Changed base', 'A substitution.'],
    [60, 185, 90, 150, 'DNA strand', 'Carries the bases.'], [240, 120, 180, 125, 'Thymine dimer', 'Two Ts joined by UV.']]),
  'mb-repair': note(['Draw cut, fill and seal.', 'Link XP to NER and Lynch syndrome to mismatch repair.'], 'Nucleotide excision repair', [
    pa('M20 40 H300', C.blue, 4), pa('M20 55 H300', C.blue, 4), ci(160, 40, 9, C.lred, C.red),
    pa('M20 110 H120 M200 110 H300', C.blue, 4), pa('M20 125 H300', C.blue, 4), pa('M135 95 H185', C.red, 4),
    pa('M20 165 H120 M200 165 H300', C.blue, 4), pa('M120 165 H200', C.green, 4), pa('M20 180 H300', C.blue, 4),
  ], [[160, 15, 160, 33, 'Damage', 'A bulky lesion.'], [250, 85, 185, 95, 'Removed patch', 'Cut on both sides.'],
    [55, 85, 100, 125, 'Template strand', 'Undamaged copy.'], [160, 145, 160, 165, 'New DNA', 'Filled by polymerase.'], [260, 145, 200, 165, 'Ligation point', 'Sealed by ligase.']]),
  'mb-recombination': note(['Draw two duplexes crossing.', 'Name RecA or Rad51.'], 'Holliday junction', [
    pa('M20 55 H130 L190 145 H300', C.blue, 5), pa('M20 145 H130 L190 55 H300', C.red, 5), pa('M20 40 H300', C.blue, 3), pa('M20 160 H300', C.red, 3),
  ], [[50, 20, 70, 40, 'First duplex', 'One parent.'], [50, 185, 70, 160, 'Second duplex', 'The other parent.'],
    [160, 180, 160, 100, 'Holliday junction', 'Where strands cross.'], [260, 100, 250, 145, 'Exchanged strand', 'Now paired with the other duplex.']]),
};
