// Short revision notes and a labelled drawing for each Unit 4 topic.
import { el, ci, re, pa, arrow, down, wave, rungs, note, C } from '../draw';

export default {
  'mb-genetic-code': note(['List start and stop codons.', 'Explain degeneracy with wobble.'], 'Codon and anticodon wobble', [
    pa('M20 140 H300', C.blue, 5), re(105, 130, 30, 34, 4, C.lblue, C.blue), re(145, 130, 30, 34, 4, C.lblue, C.blue), re(185, 130, 30, 34, 4, C.lamber, C.amber),
    re(105, 88, 30, 30, 4, C.lgreen, C.green), re(145, 88, 30, 30, 4, C.lgreen, C.green), re(185, 88, 30, 30, 4, C.lred, C.red),
    pa('M120 88 C120 40 200 40 200 88', C.violet, 3), rungs(120, 119, 129, 2, 40),
  ], [[40, 180, 60, 140, 'mRNA', 'Read 5 to 3 prime.'], [120, 185, 120, 164, 'First base', 'Strict pairing.'], [240, 180, 205, 164, 'Third base', 'Wobble position.'],
    [60, 90, 105, 102, 'Anticodon', 'On the tRNA.'], [260, 70, 215, 100, 'Wobble base', 'First base of the anticodon.']]),
  'mb-trna': note(['Draw activation and transfer equations.', 'Show the CCA end.'], 'Charging a tRNA', [
    ci(40, 60, 18, C.lred, C.red), re(80, 45, 40, 30, 6, C.lamber, C.amber), arrow(128, 60, 165), el(215, 75, 40, 45, C.lviolet, C.violet),
    pa('M215 120 V140 C180 140 180 185 215 185 C250 185 250 140 215 140', C.blue, 4),
  ], [[25, 115, 40, 76, 'Amino acid', 'To be attached.'], [100, 115, 100, 75, 'ATP', 'Activates it.'], [160, 20, 196, 45, 'Synthetase', 'Matches both partners.'],
    [285, 100, 217, 125, 'Acceptor end', 'CCA.'], [285, 175, 242, 175, 'tRNA', 'Carries the anticodon.']]),
  'mb-ribosome-translation': note(['Draw E, P and A in order.', 'Label 70S and 80S subunits.'], 'Ribosome with three sites', [
    el(160, 75, 105, 55, C.lblue, C.blue), el(160, 148, 95, 26, C.lgreen, C.green), pa('M20 135 H305', C.red, 4),
    re(92, 75, 30, 55, 8, C.cream, C.amber), re(145, 75, 30, 55, 8, C.cream, C.amber), re(198, 75, 30, 55, 8, C.cream, C.amber), pa('M160 75 C160 40 120 30 90 20', C.violet, 5),
  ], [[40, 75, 92, 100, 'E site', 'Exit.'], [160, 190, 160, 125, 'P site', 'Holds the growing chain.'], [290, 100, 228, 100, 'A site', 'Accepts the new tRNA.'],
    [285, 35, 240, 55, 'Large subunit', 'Makes peptide bonds.'], [60, 185, 90, 160, 'Small subunit', 'Reads mRNA.'], [40, 20, 92, 21, 'Polypeptide', 'Leaves by a tunnel.']]),
  'mb-translation-steps': note(['Name factors and GTP use per step.', 'Show direction N to C.'], 'The elongation cycle', [
    ci(160, 100, 65, 'none', C.grey), ci(160, 35, 22, C.lblue, C.blue), ci(225, 100, 22, C.lgreen, C.green), ci(160, 165, 22, C.lamber, C.amber), ci(95, 100, 22, C.lred, C.red),
    pa('M208 55 l5 10 l-11 0 M213 145 l-11 1 l4 -10 M112 145 l-5 -10 l11 0 M107 55 l11 -1 l-4 10', C.grey),
  ], [[60, 30, 139, 35, 'Initiation complex', 'Starts at AUG.'], [285, 55, 240, 90, 'tRNA entry', 'Into the A site.'],
    [280, 170, 182, 165, 'Peptide bond', 'Chain moves to the new tRNA.'], [40, 165, 85, 118, 'Translocation', 'Moves three bases.'], [285, 115, 247, 102, 'Cycle', 'Repeats until a stop codon.']]),
  'mb-ptm': note(['Give one protein for each change.', 'Show proinsulin to insulin.'], 'Proinsulin to insulin', [
    pa('M30 70 H110 C150 20 190 20 210 70 H290', C.blue, 6), down(160, 95, 120),
    pa('M60 145 H180', C.green, 6), pa('M80 175 H220', C.red, 6), pa('M90 145 V175 M160 145 V175', C.amber, 3),
  ], [[40, 30, 60, 70, 'B chain', 'Part of insulin.'], [215, 20, 170, 34, 'C peptide', 'Cut out.'], [290, 110, 265, 70, 'A chain', 'Part of insulin.'],
    [280, 145, 160, 160, 'Disulphide bond', 'Holds the chains.'], [30, 185, 85, 175, 'Mature insulin', 'Active hormone.']]),
  'mb-folding': note(['Draw chaperone and proteasome routes.', 'Name one folding disease.'], 'Fold or destroy', [
    wave(15, 50, 4, C.blue), arrow(105, 50, 135), el(175, 50, 30, 28, C.lgreen, C.green), down(55, 70, 115),
    ci(35, 135, 8, C.lamber, C.amber), ci(52, 135, 8, C.lamber, C.amber), ci(69, 135, 8, C.lamber, C.amber), arrow(90, 135, 140),
    re(155, 105, 60, 75, 14, C.lviolet, C.violet), ci(255, 150, 5, C.lblue, C.blue), ci(275, 138, 5, C.lblue, C.blue), ci(280, 162, 5, C.lblue, C.blue),
  ], [[20, 20, 40, 47, 'Unfolded chain', 'Fresh or damaged.'], [245, 30, 200, 45, 'Folded protein', 'Working shape.'],
    [30, 180, 45, 143, 'Ubiquitin tag', 'Marks for breakdown.'], [185, 90, 185, 108, 'Proteasome', 'Cuts the protein.'], [300, 185, 278, 164, 'Peptides', 'Recycled.']]),
  'mb-translation-inhibitors': note(['Table: drug, subunit, step.'], 'Drug targets on the 70S ribosome', [
    el(160, 65, 100, 45, C.lblue, C.blue), el(160, 140, 90, 30, C.lgreen, C.green), pa('M25 118 H300', C.red, 4),
    ci(125, 60, 9, C.lamber, C.amber), ci(195, 60, 9, C.lamber, C.amber), ci(130, 145, 9, C.lred, C.red), ci(190, 145, 9, C.lred, C.red),
  ], [[40, 20, 120, 55, 'Chloramphenicol', '50S: blocks bond formation.'], [285, 20, 200, 55, 'Erythromycin', '50S: blocks the exit.'],
    [50, 185, 125, 150, 'Streptomycin', '30S: misreading.'], [275, 185, 196, 150, 'Tetracycline', '30S: blocks tRNA entry.'], [300, 90, 285, 118, 'mRNA', 'Being read.']]),
};
