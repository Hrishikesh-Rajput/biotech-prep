// Short revision notes and a labelled drawing for each Unit 2 topic.
import { el, ci, re, pa, arrow, down, note, C } from '../../molbio/draw';

export default {
  'im-antigens': note(['Draw an antigen with two epitopes and an antibody paratope.'], 'Epitope and paratope', [
    el(230, 105, 65, 55, C.lamber, C.amber, 3), pa('M168 55 l-14 10 l14 10 z', C.red, 3, C.lred), pa('M168 130 l-14 10 l14 10 z', C.green, 3, C.lgreen), pa('M293 90 l14 10 l-14 10 z', C.violet, 3, C.lviolet),
    pa('M25 178 L70 125 M70 125 L128 62 M70 125 L128 142', C.blue, 9), pa('M40 160 L55 148', C.grey, 3),
  ], [[20, 22, 48, 150, 'Antibody', 'Y-shaped; two arms.'], [100, 20, 128, 63, 'Paratope', 'Binding site at the arm tip.'], [190, 18, 158, 65, 'Epitope 1', 'Part recognized.'],
    [100, 190, 128, 142, 'Antibody arm 2', 'Binds a second epitope.'], [190, 190, 160, 140, 'Epitope 2', 'Different part of same antigen.'], [300, 30, 296, 92, 'Epitope 3', 'Antigens have many epitopes.']]),
  'im-antibodies': note(['Draw the Y, mark chains, CDRs, Fab and Fc.'], 'IgG molecule', [
    pa('M160 190 V115 L105 40 M160 115 L215 40', C.blue, 14), pa('M125 55 L135 70 M195 55 L185 70', C.red, 14), pa('M160 190 V115', C.green, 14),
    pa('M150 115 H170', C.grey, 4), pa('M138 40 L148 58 M182 40 L172 58', C.violet, 5),
  ], [[20, 25, 105, 40, 'Variable tip', 'VH and VL with three CDRs.'], [300, 25, 215, 40, 'Antigen site', 'Paratope at each arm.'], [60, 105, 118, 70, 'Fab arm', 'Binds antigen.'],
    [265, 110, 165, 115, 'Hinge', 'Flexible.'], [250, 175, 163, 170, 'Fc tail', 'Complement and receptors.'], [60, 175, 147, 150, 'Disulfide bonds', 'Join the four chains.']]),
  'im-antibody-diversity': note(['Draw germline segments and the joined VDJ gene.'], 'V(D)J recombination', [
    re(20, 30, 90, 22, 4, C.lblue, C.blue), re(120, 30, 40, 22, 4, C.lamber, C.amber), re(170, 30, 50, 22, 4, C.lgreen, C.green), re(230, 30, 70, 22, 4, C.lviolet, C.violet),
    down(190, 58, 80), re(20, 90, 50, 22, 4, C.lamber, C.amber), re(80, 90, 50, 22, 4, C.lgreen, C.green), down(190, 118, 140),
    re(20, 150, 150, 22, 4, C.lblue, C.blue), re(180, 150, 90, 22, 4, C.lviolet, C.violet),
  ], [[40, 190, 65, 41, 'V segments', 'About 40 functional.'], [135, 10, 140, 32, 'D segments', 'About 25.'], [195, 10, 195, 40, 'J segments', 'Six.'],
    [100, 190, 100, 160, 'VDJ exon', 'Joined by RAG1/2 and TdT.'], [250, 190, 225, 162, 'C region', 'Gives the class.'], [170, 102, 132, 101, 'D to J joins first', 'Then V to DJ.']]),
  'im-hybridoma': note(['Draw the flow from mouse to clone with HAT.'], 'Hybridoma production', [
    el(40, 40, 28, 18, C.lamber, C.amber), pa('M70 40 H100', C.grey, 3), ci(130, 40, 20, C.lblue, C.blue), ci(180, 40, 20, C.lred, C.red), pa('M155 32 V48 M147 40 H163', C.grey, 3),
    arrow(205, 40, 235), ci(265, 40, 24, C.lviolet, C.violet), ci(255, 40, 8, C.blue, C.blue), ci(275, 40, 8, C.red, C.red),
    down(265, 70, 100), re(220, 100, 90, 40, 8, C.lgreen, C.green), arrow(215, 120, 150), re(50, 100, 100, 40, 8, C.cream, C.amber), ci(70, 120, 8, '#FFFFFF', C.grey), ci(100, 120, 8, C.lviolet, C.violet), ci(130, 120, 8, '#FFFFFF', C.grey),
  ], [[40, 10, 40, 30, 'Immunized mouse', 'Spleen B cells.'], [150, 10, 130, 22, 'B cell', 'Specific antibody.'], [200, 10, 180, 22, 'Myeloma', 'Immortal, HGPRT negative.'],
    [300, 10, 270, 25, 'Hybridoma', 'Fused by PEG.'], [270, 190, 265, 140, 'HAT medium', 'Only hybrids survive.'], [100, 190, 100, 140, 'Screen and clone', 'ELISA, limiting dilution.']]),
};
