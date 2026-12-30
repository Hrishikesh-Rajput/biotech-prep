// Short revision notes and a labelled drawing for each Unit 3 topic.
import { el, ci, re, pa, down, rungs, note, C } from '../../molbio/draw';

const row = (cy, colors) => colors.map((c, i) => re(20 + i * 46, cy - 13, 40, 26, 4, c[0], c[1]));
const G = [C.lgreen, C.green], A = [C.lamber, C.amber], R = [C.lred, C.red], V = [C.lviolet, C.violet], X = ['#E2E8F0', '#94A3B8'];

export default {
  'ge-mutation-types': note(['Draw a row of codons and show silent, missense, nonsense and frameshift changes.', 'Add the inversion loop and give one example of each.'], 'Effects of mutation on codons', [
    ...row(30, [G, G, G, G, G, G]), ...row(75, [G, G, A, G, G, G]), ...row(120, [G, G, R, X, X, X]), ...row(165, [G, G, V, V, V, V]),
  ], [[270, 52, 270, 30, 'Normal reading frame', 'Codons are read in threes from the start.'], [132, 52, 132, 75, 'Missense', 'One codon gives a different amino acid.'],
    [132, 97, 132, 120, 'Nonsense', 'The codon becomes a stop codon.'], [230, 97, 230, 120, 'Truncated protein', 'Codons after the stop are never read.'],
    [230, 142, 230, 165, 'Frameshift', 'All codons after the insertion or deletion change.']]),
  'ge-mutagens': note(['Draw a control plate and a test plate and count revertants.', 'Label S9 and minimal agar.'], 'Ames test plates', [
    re(135, 8, 50, 40, 8, C.lamber, C.amber), pa('M160 48 V58', C.grey, 2),
    ci(80, 118, 55, C.cream, C.grey, 3), ci(240, 118, 55, C.cream, C.grey, 3),
    ci(65, 105, 4, C.lred, C.red), ci(95, 130, 4, C.lred, C.red), ci(70, 140, 4, C.lred, C.red),
    ci(215, 95, 4, C.lred, C.red), ci(240, 90, 4, C.lred, C.red), ci(262, 100, 4, C.lred, C.red), ci(225, 115, 4, C.lred, C.red), ci(252, 120, 4, C.lred, C.red),
    ci(275, 125, 4, C.lred, C.red), ci(215, 135, 4, C.lred, C.red), ci(240, 145, 4, C.lred, C.red), ci(262, 148, 4, C.lred, C.red),
  ], [[100, 25, 135, 28, 'Tube mix', 'His minus Salmonella, chemical and S9 in soft agar.'], [30, 185, 65, 105, 'Spontaneous revertants', 'Few colonies on the control plate.'],
    [300, 40, 275, 100, 'Test plate', 'Many His plus colonies mean a mutagen.'], [300, 185, 262, 148, 'Revertant colonies', 'Cells that mutated back and grow without histidine.'],
    [160, 185, 100, 165, 'Minimal agar', 'No histidine, so only revertants grow.']]),
  'ge-dna-repair': note(['Draw excision repair: dimer, two cuts, removed piece and the filled gap.'], 'Nucleotide excision repair', [
    pa('M30 70 H290', C.blue, 3), pa('M30 100 H290', C.green, 3), rungs(40, 72, 98, 21, 12), ci(150, 70, 8, C.lamber, C.amber),
    pa('M110 52 V86', C.red, 3), pa('M190 52 V86', C.red, 3), el(150, 40, 22, 10, C.lviolet, C.violet),
    down(150, 108, 128), pa('M115 140 H185', C.blue, 3), ci(150, 140, 8, C.lamber, C.amber),
  ], [[60, 30, 110, 55, 'Incision sites', 'Enzyme cuts the damaged strand on both sides.'], [290, 30, 190, 58, 'Pol I and ligase', 'Fill the gap and seal the nick.'],
    [215, 28, 168, 40, 'UvrB and UvrC', 'Open DNA and cut near the lesion.'], [30, 130, 150, 78, 'Thymine dimer', 'Bulky lesion that bends the helix.'],
    [260, 160, 185, 140, 'Removed piece', 'An oligomer of 12 to 13 nucleotides in E. coli.'], [60, 180, 80, 102, 'Template strand', 'Intact strand guides the repair.']]),
  'ge-transposons': note(['Draw an IS element and a composite transposon.', 'Mark inverted repeats and direct repeats.'], 'IS element and composite transposon', [
    pa('M10 100 H310', C.grey, 2), re(30, 90, 18, 20, 2, C.lamber, C.amber), re(50, 90, 14, 20, 2, C.lred, C.red), re(66, 88, 188, 24, 4, C.lblue, C.blue),
    re(256, 90, 14, 20, 2, C.lred, C.red), re(272, 90, 18, 20, 2, C.lamber, C.amber),
    pa('M10 160 H310', C.grey, 2), re(30, 149, 60, 22, 4, C.lred, C.red), re(94, 149, 130, 22, 4, C.lgreen, C.green), re(228, 149, 60, 22, 4, C.lred, C.red),
  ], [[30, 55, 39, 90, 'Target direct repeat', 'Copy of the target site made during insertion.'], [75, 25, 57, 90, 'Inverted repeat', 'Transposase binding site at each end.'],
    [160, 55, 160, 88, 'Transposase gene', 'Codes for the enzyme that moves the element.'], [270, 55, 263, 90, 'Second inverted repeat', 'Reverse complement of the first end.'],
    [45, 188, 60, 171, 'IS element', 'One copy at each end of a composite transposon.'], [160, 188, 160, 171, 'Resistance genes', 'Carried between the IS elements, as in Tn10.']]),
};
