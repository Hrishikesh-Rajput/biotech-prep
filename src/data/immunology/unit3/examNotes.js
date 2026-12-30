// Short revision notes and a labelled drawing for each Unit 3 topic.
import { el, ci, re, pa, arrow, down, note, C } from '../../molbio/draw';

export default {
  'im-mhc-processing': note(['Draw MHC I and MHC II side by side on the cell membrane.', 'Label the groove, beta-2 microglobulin and the peptide.'], 'MHC class I and class II', [
    re(20, 150, 280, 20, 4, C.lamber, C.amber),
    re(70, 100, 26, 50, 3, C.lblue, C.blue), re(55, 72, 56, 26, 3, C.lblue, C.blue), re(100, 104, 18, 46, 3, C.lgreen, C.green), pa('M60 80 H106', C.red, 4),
    re(185, 100, 24, 50, 3, C.lviolet, C.violet), re(215, 100, 24, 50, 3, C.lviolet, C.violet), re(175, 72, 74, 26, 3, C.lviolet, C.violet), pa('M160 80 H265', C.red, 4),
  ], [[25, 35, 62, 76, 'Class I groove', 'Closed ends; holds 8-10 aa peptide for CD8 cells.'], [140, 35, 109, 120, 'Beta-2 microglobulin', 'Pairs with the alpha chain; not polymorphic.'],
    [25, 125, 75, 125, 'Alpha chain', 'Domains alpha1-3; CD8 binds alpha3.'], [295, 35, 250, 76, 'Class II groove', 'Open ends; holds 13-25 aa peptide for CD4 cells.'],
    [295, 125, 232, 125, 'Alpha and beta chains', 'Two similar chains; CD4 binds beta2.'], [160, 188, 160, 165, 'Cell membrane', 'Class I on nucleated cells; class II on APCs.']]),
  'im-lymphocyte-activation': note(['Draw an APC above a T cell with three signals.', 'Mark signal 1, signal 2 and signal 3.'], 'Three signals of T-cell activation', [
    el(160, 38, 100, 28, C.lamber, C.amber), el(160, 162, 100, 28, C.lblue, C.blue),
    ci(95, 68, 7, C.lred, C.red), pa('M95 75 V120', C.grey, 2), re(88, 120, 14, 12, 3, C.lviolet, C.violet),
    re(153, 64, 14, 10, 2, C.lgreen, C.green), pa('M160 74 V122', C.grey, 2), re(153, 122, 14, 12, 3, C.lgreen, C.green),
    ci(230, 80, 4, C.amber, C.amber), ci(240, 98, 4, C.amber, C.amber), ci(224, 110, 4, C.amber, C.amber), down(232, 68, 128),
  ], [[25, 25, 70, 35, 'APC', 'Dendritic cell with MHC, B7 and cytokines.'], [25, 175, 70, 165, 'Naive T cell', 'Waits in lymph node for antigen.'],
    [55, 98, 93, 98, 'Signal 1', 'TCR-CD3 binds peptide-MHC; CD4 or CD8 helps.'], [125, 98, 158, 98, 'Signal 2', 'CD28 on T cell binds B7 on APC.'],
    [292, 90, 236, 90, 'Signal 3', 'Cytokines choose Th1, Th2, Th17, Treg or Tfh.'], [292, 175, 250, 162, 'Anergy', 'Signal 1 without signal 2 gives unresponsiveness.']]),
  'im-cytokines': note(['Draw the receptor with two chains and JAKs.', 'Show STAT dimer moving into the nucleus.'], 'JAK-STAT signalling', [
    re(20, 78, 280, 16, 4, C.lamber, C.amber), re(110, 58, 14, 62, 3, C.lblue, C.blue), re(190, 58, 14, 62, 3, C.lblue, C.blue),
    ci(157, 42, 12, C.lred, C.red), pa('M148 50 L124 66 M166 50 L190 66', C.red, 2),
    ci(117, 132, 9, C.lgreen, C.green), ci(197, 132, 9, C.lgreen, C.green), re(135, 156, 50, 16, 8, C.lviolet, C.violet), arrow(190, 164, 214), el(260, 164, 44, 28, C.lblue, C.blue),
  ], [[40, 30, 146, 42, 'Cytokine', 'Binds the receptor and joins its chains.'], [40, 90, 110, 90, 'Receptor chains', 'Class I or II receptors, often share a chain.'],
    [40, 150, 109, 134, 'JAK', 'Kinases phosphorylate each other and the receptor.'], [160, 192, 160, 172, 'STAT dimer', 'Docks by SH2, is phosphorylated and dimerises.'],
    [290, 115, 262, 140, 'Nucleus', 'STAT dimer switches on target genes; SOCS switches off.']]),
  'im-complement': note(['Draw three pathways joining at C3.', 'Add C5 and the membrane attack complex.'], 'Complement cascade', [
    re(15, 8, 80, 24, 4, C.lblue, C.blue), re(120, 8, 80, 24, 4, C.lgreen, C.green), re(225, 8, 80, 24, 4, C.lamber, C.amber),
    down(55, 34, 62), down(160, 34, 62), down(265, 34, 62), re(40, 64, 240, 26, 6, C.lviolet, C.violet),
    down(160, 92, 112), re(110, 114, 100, 24, 6, C.lred, C.red), down(160, 140, 152), ci(160, 172, 20, C.lred, C.red, 3), ci(160, 172, 9, '#FFFFFF', C.red),
  ], [[22, 55, 55, 22, 'Classical', 'Antibody + C1q gives C3 convertase C4b2a.'], [118, 50, 160, 22, 'Lectin', 'MBL and MASP also give C4b2a.'],
    [298, 55, 265, 22, 'Alternative', 'C3 tick-over, factor B, D, properdin give C3bBb.'], [25, 100, 60, 77, 'C3 convertase', 'Splits C3 into C3a and C3b.'],
    [290, 128, 210, 126, 'C5 convertase', 'Gives C5a (inflammation) and C5b.'], [290, 178, 180, 172, 'MAC pore', 'C5b-C9 ring of about 10 nm lyses the cell.']]),
};
