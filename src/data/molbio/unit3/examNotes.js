// Short revision notes and a labelled drawing for each Unit 3 topic.
import { el, ci, re, pa, arrow, down, note, C } from '../draw';

export default {
  'mb-rna-polymerase': note(['Mark -35, -10 and +1.', 'Write both consensus sequences.'], 'Bacterial promoter', [
    pa('M15 130 H305', C.grey, 4), re(55, 118, 50, 24, 4, C.lamber, C.amber), re(150, 118, 50, 24, 4, C.lred, C.red),
    pa('M230 130 V90 h35 l-7 -5 m7 5 l-7 5', C.green, 3), el(130, 75, 70, 28, C.lviolet, C.violet), ci(85, 78, 18, C.lblue, C.blue),
  ], [[40, 30, 82, 68, 'Sigma factor', 'Recognises the promoter.'], [200, 30, 165, 60, 'Core enzyme', 'Makes RNA.'],
    [80, 180, 80, 142, '-35 box', 'TTGACA.'], [175, 180, 175, 142, '-10 box', 'TATAAT.'], [285, 60, 232, 100, '+1 site', 'Start of RNA.']]),
  'mb-prok-transcription': note(['Draw the bubble and RNA 5 prime end.', 'Show the hairpin followed by U residues.'], 'Transcription bubble', [
    pa('M15 100 H80 C120 45 200 45 240 100 H305', C.blue, 4), pa('M15 115 H80 C120 170 200 170 240 115 H305', C.blue, 4),
    el(165, 108, 70, 55, 'none', C.violet), pa('M205 140 C170 135 140 135 115 110 C100 90 80 70 45 55', C.red, 4),
  ], [[165, 25, 165, 53, 'RNA polymerase', 'Surrounds the bubble.'], [285, 60, 265, 100, 'DNA', 'Rewinds behind.'],
    [90, 185, 130, 148, 'Template strand', 'Read 3 to 5 prime.'], [285, 175, 200, 139, 'RNA-DNA hybrid', 'A short paired region.'], [20, 30, 47, 56, '5 prime end of RNA', 'Comes out first.']]),
  'mb-euk-transcription': note(['Table of three polymerases.', 'Draw TBP on the TATA box.'], 'Pol II initiation', [
    pa('M15 140 H305', C.grey, 4), re(75, 128, 45, 24, 4, C.lamber, C.amber), ci(98, 112, 18, C.lgreen, C.green), el(170, 112, 50, 30, C.lviolet, C.violet),
    el(40, 125, 18, 16, C.lred, C.red), pa('M40 110 C60 20 150 20 165 60', C.grey), el(165, 70, 40, 14, C.lblue, C.blue), arrow(235, 118, 275),
  ], [[20, 180, 40, 138, 'Enhancer', 'Bound by activators.'], [215, 40, 190, 68, 'Mediator', 'Bridges factors and enzyme.'],
    [100, 180, 98, 152, 'TATA box', 'About 25 to 30 bp upstream.'], [70, 80, 95, 108, 'TBP (TFIID)', 'Binds the TATA box.'], [215, 175, 180, 130, 'RNA Pol II', 'Makes mRNA.']]),
  'mb-rna-processing': note(['Draw pre-mRNA above mature mRNA.', 'Mark GU, AG and AAUAAA.'], 'From pre-mRNA to mRNA', [
    pa('M40 60 H290', C.grey, 3), re(55, 48, 50, 24, 3, C.lblue, C.blue), re(140, 48, 50, 24, 3, C.lgreen, C.green), re(225, 48, 45, 24, 3, C.lamber, C.amber),
    down(160, 80, 110), ci(52, 150, 9, C.lred, C.red), re(62, 138, 50, 24, 3, C.lblue, C.blue), re(112, 138, 50, 24, 3, C.lgreen, C.green),
    re(162, 138, 45, 24, 3, C.lamber, C.amber), pa('M208 150 H280', C.violet, 5),
  ], [[80, 20, 80, 48, 'Exon', 'Kept in mRNA.'], [122, 20, 122, 60, 'Intron', 'Removed.'], [25, 180, 50, 156, '5 prime cap', 'Methylated guanosine.'],
    [135, 185, 112, 162, 'Exon junction', 'Exons joined.'], [265, 180, 250, 152, 'Poly-A tail', 'Added after cleavage.']]),
  'mb-alt-splicing': note(['Show one gene giving two mRNAs.', 'Use apoB as editing example.'], 'Exon skipping', [
    re(60, 25, 50, 26, 3, C.lblue, C.blue), re(135, 25, 50, 26, 3, C.lred, C.red), re(210, 25, 50, 26, 3, C.lgreen, C.green), pa('M110 38 H135 M185 38 H210', C.grey),
    down(90, 60, 92), down(230, 60, 92), re(20, 105, 45, 26, 3, C.lblue, C.blue), re(65, 105, 45, 26, 3, C.lred, C.red), re(110, 105, 45, 26, 3, C.lgreen, C.green),
    re(195, 150, 45, 26, 3, C.lblue, C.blue), re(240, 150, 45, 26, 3, C.lgreen, C.green),
  ], [[20, 20, 62, 36, 'Pre-mRNA', 'One transcript.'], [160, 75, 160, 52, 'Optional exon', 'May be skipped.'], [60, 175, 88, 133, 'Isoform 1', 'All three exons.'],
    [300, 115, 262, 150, 'Isoform 2', 'Middle exon skipped.']]),
  'mb-transcription-inhibitors': note(['Table: inhibitor, target, use.'], 'Where inhibitors act', [
    pa('M15 135 H305', C.blue, 4), pa('M15 150 H305', C.blue, 4), el(170, 110, 65, 40, C.lviolet, C.violet), pa('M140 110 C110 100 100 70 70 50', C.red, 4),
    ci(120, 88, 10, C.lamber, C.amber), re(258, 128, 10, 30, 3, C.lred, C.red), ci(205, 90, 10, C.lgreen, C.green),
  ], [[25, 25, 68, 49, 'New RNA', 'Leaves the enzyme.'], [145, 30, 122, 82, 'Rifampicin', 'Blocks the RNA exit path.'],
    [265, 40, 210, 84, 'Alpha-amanitin', 'Stops Pol II movement.'], [290, 185, 265, 156, 'Actinomycin D', 'Sits between bases.'], [120, 185, 150, 135, 'RNA polymerase', 'Binds DNA.']]),
};
