// Short revision notes and a labelled drawing for each Genetic Engineering Unit 2 topic.
import { el, ci, re, pa, arrow, down, note, C } from '../../molbio/draw';

export default {
  'gx-cloning-strategy': note(['Draw a plasmid with ori, AmpR and the MCS, and the insert going in.'], 'Recombinant plasmid', [
    ci(100, 105, 55, 'none', C.grey, 5), pa('M62 66 A55 55 0 0 1 138 66', C.red, 8), pa('M148 135 A55 55 0 0 1 120 154', C.green, 8),
    re(200, 85, 90, 24, 4, C.lamber, C.amber), arrow(195, 97, 150), re(60, 52, 12, 10, 2, C.lblue, C.blue), ci(100, 105, 4, C.blue, C.blue),
  ], [[20, 25, 62, 66, 'lacZ alpha MCS', 'Insert here; breaks lacZ alpha.'], [20, 185, 100, 158, 'ori', 'Origin of replication.'],
    [210, 175, 140, 140, 'AmpR', 'Ampicillin resistance for selection.'], [250, 40, 245, 85, 'Insert', 'Cut with same enzymes.'],
    [160, 20, 138, 68, 'Ligation site', 'T4 ligase joins the ends.']]),
  'gx-libraries': note(['Show exons and introns in genomic DNA, then mRNA and cDNA.'], 'Genomic DNA versus cDNA', [
    pa('M20 40 H300', C.grey, 3), re(40, 30, 40, 20, 2, C.lblue, C.blue), re(130, 30, 40, 20, 2, C.lblue, C.blue), re(230, 30, 40, 20, 2, C.lblue, C.blue),
    down(160, 60, 85), re(95, 95, 130, 18, 2, C.lblue, C.blue), pa('M95 104 H60', C.grey, 3), pa('M20 104 H60', C.amber, 3),
    down(160, 120, 145), pa('M95 160 H225', C.green, 5), pa('M95 170 H225', C.green, 5),
  ], [[20, 15, 60, 40, 'Exon', 'Coding part.'], [300, 15, 100, 40, 'Intron', 'Present in genomic clones only.'], [20, 135, 100, 95, 'mRNA', 'Spliced, with poly-A tail.'],
    [20, 190, 90, 165, 'cDNA', 'Double strand copy, no introns.'], [260, 135, 190, 40, 'Genomic DNA', 'Cut, cloned in vector.']]),
  'gx-pcr': note(['Draw temperature against time for three cycles.'], 'PCR thermal cycle', [
    pa('M30 15 V170 H305', C.grey), pa('M35 150 H55 V40 H85 V110 H110 V80 H140 V40 H170 V110 H195 V80 H225 V40 H255 V110 H280 V80 H300', C.blue, 3),
  ], [[10, 30, 65, 40, 'Denature', 'About 94 to 95 °C.'], [100, 150, 98, 110, 'Anneal', '50 to 65 °C; primers bind.'], [160, 160, 125, 80, 'Extend', '72 °C; Taq adds bases.'],
    [250, 160, 240, 40, 'Cycle', 'Repeat 25 to 35 times.'], [20, 185, 32, 150, 'Temperature', 'Vertical axis.']]),
  'gx-screening': note(['Draw master plate and membrane lift with a probe signal.'], 'Colony hybridization', [
    ci(80, 100, 62, C.cream, C.grey, 3), ci(55, 80, 7, C.lgreen, C.green), ci(100, 70, 7, C.lgreen, C.green), ci(70, 125, 7, C.lgreen, C.green), ci(105, 115, 7, C.lgreen, C.green),
    arrow(150, 100, 185), re(195, 38, 110, 124, 6, C.lblue, C.blue, 3), ci(215, 80, 7, C.grey, C.grey), ci(260, 70, 7, '#FFFFFF', C.blue), ci(230, 125, 7, '#FFFFFF', C.blue), ci(268, 115, 7, '#FFFFFF', C.blue),
  ], [[20, 25, 62, 65, 'Master plate', 'Colonies stay alive.'], [160, 160, 140, 75, 'Lift', 'Press membrane on plate.'], [270, 25, 258, 65, 'Membrane', 'DNA fixed after lysis.'],
    [300, 185, 217, 84, 'Dark spot', 'Probe bound: positive clone.'], [20, 185, 70, 125, 'Colony', 'Pick the matching one.']]),
  'gx-mutagenesis-crispr': note(['Draw Cas9, sgRNA, PAM and the cut.'], 'CRISPR-Cas9 cut', [
    pa('M15 70 H305', C.grey, 4), pa('M15 130 H305', C.grey, 4), el(150, 100, 60, 55, C.lviolet, C.violet, 3), pa('M110 150 q20 -15 40 0 t40 0', C.green, 4),
    re(215, 60, 36, 20, 2, C.lamber, C.amber), pa('M150 55 V145', C.red, 3),
  ], [[20, 25, 80, 70, 'Target DNA', '20 nt matched by the guide.'], [160, 20, 150, 55, 'Cut site', 'Double-strand break, 3 bp before PAM.'], [200, 185, 170, 150, 'sgRNA', 'Guide RNA, 20 nt.'],
    [285, 30, 232, 60, 'PAM', 'NGG next to target.'], [20, 175, 100, 110, 'Cas9', 'Nuclease with HNH and RuvC.']]),
};
