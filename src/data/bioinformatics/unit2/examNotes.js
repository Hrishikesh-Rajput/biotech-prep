// Short revision notes and a labelled drawing for each Unit 2 topic.
import { ci, re, pa, down, note, C } from '../../molbio/draw';


export default {
  'bi-pairwise-alignment': note(['Draw a dot plot with a diagonal, a shifted diagonal at a gap and a parallel repeat.'], 'Dot plot of two sequences', [
    re(70, 30, 150, 150, 0, '#FFFFFF', C.grey), pa('M70 30 L130 90 M140 110 L220 180', C.blue, 4), pa('M70 100 L110 140', C.violet, 3), ci(185, 55, 3, C.red, C.red), ci(100, 160, 3, C.red, C.red), ci(205, 85, 3, C.red, C.red),
    pa('M70 18 H220', C.green, 3), pa('M58 30 V180', C.amber, 3),
  ], [[260, 18, 200, 18, 'Sequence A', 'Written along the top.'], [25, 100, 58, 100, 'Sequence B', 'Written down the side.'], [270, 70, 100, 60, 'Main diagonal', 'Matching region; similar sequences.'],
    [270, 125, 135, 100, 'Shift at gap', 'Break and shift show an indel.'], [270, 170, 185, 55, 'Noise dot', 'Random match removed by a filter.'], [25, 165, 90, 120, 'Parallel diagonal', 'A repeat in the sequence.']]),
  'bi-global-local-alignment': note(['Draw the 5 x 4 matrix, mark the traceback path and write the recurrence.'], 'Needleman-Wunsch matrix and traceback', [
    re(60, 30, 152, 130, 0, '#FFFFFF', C.grey), pa('M98 30 V160 M136 30 V160 M174 30 V160 M60 56 H212 M60 82 H212 M60 108 H212 M60 134 H212', C.grey, 1.5),
    re(60, 30, 38, 26, 0, C.lamber, C.amber), re(98, 56, 38, 26, 0, C.lamber, C.amber), re(98, 82, 38, 26, 0, C.lamber, C.amber), re(136, 108, 38, 26, 0, C.lamber, C.amber), re(174, 134, 38, 26, 0, C.lgreen, C.green, 3),
    pa('M79 43 L117 69 V95 L155 121 L193 147', C.red, 3),
    pa('M60 43 H30 M60 69 H30', C.grey, 1), pa('M79 30 V12 M117 30 V12', C.grey, 1),
  ], [[290, 25, 79, 43, 'Start F(0,0) = 0', 'First row and column step by the gap penalty.'], [290, 70, 117, 69, 'Diagonal move', 'Match or mismatch: F(i-1,j-1) + s.'], [290, 112, 117, 95, 'Up move', 'Gap in the other sequence: F(i-1,j) + g.'],
    [290, 150, 193, 147, 'Score cell', 'Bottom right value = alignment score 2.'], [20, 120, 100, 120, 'Fill cell', 'F = max of diagonal + s, up + g, left + g.'], [20, 180, 150, 121, 'Traceback path', 'Read back to the top left to write the alignment.']]),
  'bi-scoring-matrices': note(['Draw a substitution matrix with a strong diagonal and show an affine gap cost.'], 'Substitution matrix and gap', [
    re(40, 30, 140, 140, 0, '#FFFFFF', C.grey), pa('M68 30 V170 M96 30 V170 M124 30 V170 M152 30 V170 M40 58 H180 M40 86 H180 M40 114 H180 M40 142 H180', C.grey, 1.5),
    re(40, 30, 28, 28, 0, C.lgreen, C.green), re(68, 58, 28, 28, 0, C.lgreen, C.green), re(96, 86, 28, 28, 0, C.lgreen, C.green), re(124, 114, 28, 28, 0, C.lgreen, C.green), re(152, 142, 28, 28, 0, C.lgreen, C.green),
    re(96, 58, 28, 28, 0, C.lamber, C.amber), re(68, 86, 28, 28, 0, C.lamber, C.amber), re(152, 30, 28, 28, 0, C.lred, C.red), re(40, 142, 28, 28, 0, C.lred, C.red),
    re(200, 60, 30, 14, 3, C.lblue, C.blue), re(270, 60, 40, 14, 3, C.lblue, C.blue), pa('M232 67 H268', C.red, 3), re(200, 100, 110, 14, 3, C.lblue, C.blue),
  ], [[20, 15, 54, 44, 'Diagonal', 'Identical pairs: highest positive scores.'], [250, 25, 110, 72, 'Conservative pair', 'Similar residues such as L and I score slightly positive.'], [250, 135, 166, 44, 'Negative cell', 'Unlikely substitution scores below zero.'],
    [20, 190, 82, 114, 'Symmetric', 'Score a-b equals score b-a.'], [290, 40, 250, 67, 'Gap', 'Penalty = open + (k - 1) x extend.'], [290, 130, 255, 107, 'Aligned stretch', 'Score = sum of log-odds per column.']]),
  'bi-blast-fasta': note(['Draw query words, database hits, extension to an HSP and the E-value.'], 'BLAST steps', [
    re(30, 25, 160, 14, 3, C.lblue, C.blue), re(40, 55, 30, 12, 2, C.lamber, C.amber), re(90, 55, 30, 12, 2, C.lamber, C.amber), re(140, 55, 30, 12, 2, C.lamber, C.amber),
    pa('M55 67 L65 110 M105 67 L110 110 M155 67 L170 110', C.grey, 1.5),
    re(30, 112, 270, 14, 3, '#FFFFFF', C.grey), re(55, 112, 130, 14, 0, C.lgreen, C.green), re(100, 112, 30, 14, 0, C.lamber, C.amber),
    down(160, 130, 155), re(80, 158, 160, 30, 6, C.lviolet, C.violet),
  ], [[255, 25, 190, 32, 'Query', 'The sequence you search with.'], [255, 70, 170, 61, 'Word', 'Short word of 3 (protein) or 11 (DNA).'], [20, 90, 65, 90, 'Neighbour words', 'Similar words above threshold T.'],
    [285, 85, 285, 112, 'Database sequence', 'Scanned for the words.'], [200, 148, 115, 119, 'Seed hit', 'Two nearby hits on one diagonal.'], [280, 165, 242, 172, 'E-value', 'E = m n 2^(-S\'); small is significant.'], [20, 150, 60, 119, 'Extension', 'X-drop growth gives the HSP.']]),
  'bi-msa-phylogenetics': note(['Draw a rooted UPGMA tree with branch lengths and a scale bar.'], 'UPGMA tree of A, B, C, D', [
    pa('M60 130 H83 M83 95 V165 M83 95 H130 M130 65 V125 M130 65 H230 M230 45 V85', C.blue, 3), pa('M230 45 H270 M230 85 H270 M130 125 H270 M83 165 H270', C.blue, 3),
    ci(270, 45, 4, C.lgreen, C.green), ci(270, 85, 4, C.lgreen, C.green), ci(270, 125, 4, C.lgreen, C.green), ci(270, 165, 4, C.lamber, C.amber), pa('M190 186 H230', C.grey, 3),
  ], [[25, 100, 60, 130, 'Root', 'Oldest common ancestor; D joins last.'], [25, 30, 130, 65, 'Node ABC', 'Height 3.5 from d(AB,C) = 7.'], [150, 20, 230, 65, 'Node AB', 'Height 1; A and B have branches of 1.'],
    [300, 25, 270, 45, 'Leaf A', 'Tips are the sequences.'], [300, 105, 275, 125, 'Leaf C', 'Branch length 3.5.'], [300, 185, 270, 165, 'Leaf D', 'Height 4.67; outgroup like.'], [170, 175, 190, 186, 'Scale bar', 'Length equals 1 unit of change.']]),
};
