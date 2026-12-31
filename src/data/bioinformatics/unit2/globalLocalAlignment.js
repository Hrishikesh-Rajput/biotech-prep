import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bi-global-local-alignment",
  title: "Global and Local Alignment",
  summary: "Needleman-Wunsch and Smith-Waterman dynamic programming.",
  what: "Global alignment compares two sequences over their whole length and is best when they are of similar length and related along the full length. Needleman and Wunsch (1970) solved it with dynamic programming, which splits the problem into small sub-problems and stores their answers in a matrix so that the best alignment is guaranteed. The matrix F has one row per residue of sequence A and one column per residue of sequence B, plus a first row and column for gaps. Each cell is filled with F(i,j) = max of F(i-1,j-1) + s(a_i,b_j), F(i-1,j) + g and F(i,j-1) + g, where s is the match or mismatch score and g is the gap penalty (a negative number). The first row and column start at 0 and then step by g, because aligning to nothing means all gaps. The final score is in the bottom right cell, and a traceback from that cell, following the arrows back to the top left, writes out the alignment. A diagonal step is a match or mismatch, an up step puts a gap in sequence B, and a left step puts a gap in sequence A. Local alignment finds the best matching region only and suits sequences that share just a domain or a motif. Smith and Waterman (1981) changed the rule so that a cell can never fall below zero, F(i,j) = max of 0 and the three options, the traceback starts at the highest cell in the matrix and stops at a zero. Affine gap penalties (gap open plus gap extension) are used in practice, and the cost of both methods is proportional to m x n for sequences of length m and n.",
  why: "Choosing global or local alignment correctly decides whether a domain match inside two unrelated proteins is found or lost.",
  history: [
    {"year":"1970","event":"Needleman and Wunsch publish the first dynamic programming method for global alignment of two protein sequences."},
    {"year":"1981","event":"Smith and Waterman modify the method to find the best local alignment."},
    {"year":"1982","event":"Gotoh gives an efficient algorithm for affine gap penalties, with a separate cost for opening and extending a gap."},
  ],
  now: "Global alignment is used for genes of similar length, and Smith-Waterman or its fast heuristics power sensitive database searches and read mapping.",
  how: [
    "Set the scores: match +1, mismatch -1, gap g = -1. Put A = GATC down the side and B = GTC along the top, with an extra first row and column.",
    "Initialise: F(0,0) = 0; first row = 0, -1, -2, -3; first column = 0, -1, -2, -3, -4.",
    "Fill each cell with the maximum of diagonal + s, up + g and left + g. Worked example, cell G-G: diagonal 0 + 1 = 1, up -1 - 1 = -2, left -1 - 1 = -2, so F = 1.",
    "The completed rows are: G = -1, 1, 0, -1; A = -2, 0, 0, -1; T = -3, -1, 1, 0; C = -4, -2, 0, 2. The score is the bottom right value, 2.",
    "Traceback from the score 2: C-C diagonal, T-T diagonal, A to gap (up), G-G diagonal. The alignment is GATC over G-TC, score +1 -1 +1 +1 = 2.",
    "For Smith-Waterman, use the same scores but floor each cell at 0; the highest cell is 2 at C-C and the traceback ends at a 0, giving the local alignment TC over TC with score 2.",
  ],
  production: [
    {"title":"Aligning full length homologues","text":"Needleman-Wunsch aligns two orthologous genes or proteins of similar size."},
    {"title":"Finding shared domains","text":"Smith-Waterman finds a conserved kinase domain inside two otherwise different proteins."},
    {"title":"Search engines","text":"Smith-Waterman is the gold standard of sensitivity that heuristics such as BLAST and FASTA approximate."},
  ],
  keyPoints: [
    "Needleman-Wunsch = global, whole length; Smith-Waterman = local, best region.",
    "F(i,j) = max of F(i-1,j-1) + s, F(i-1,j) + g, F(i,j-1) + g.",
    "Smith-Waterman adds a 0 option, starts the traceback at the highest cell and stops at 0.",
    "Traceback: diagonal = match or mismatch, up and left = gaps.",
    "Both are dynamic programming methods guaranteed to give the optimal alignment, with time proportional to m x n.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Set up the matrix", '#3B82F6', "Rows for A, columns for B.", "Add a first row and column for gaps.", "GATC down, GTC across.", "Choose match, mismatch and gap scores."),
      node('n1', 50, 74, 220, 40, "Initialise", '#EF4444', "Fill the first row and column.", "Step by the gap penalty g.", "0, -1, -2, -3.", "Local method starts them at 0."),
      node('n2', 50, 138, 220, 40, "Fill the cells", '#F59E0B', "Apply the recurrence.", "Maximum of diagonal + s, up + g, left + g.", "Cell G-G = 1.", "Show one cell calculation."),
      node('n3', 50, 202, 220, 40, "Traceback", '#10B981', "Recover the alignment.", "Start bottom right, follow the source arrows.", "GATC over G-TC, score 2.", "Diagonal match, up and left gaps."),
      node('n4', 50, 266, 220, 40, "Local variant", '#8B5CF6', "Smith-Waterman.", "Floor at 0; start at the maximum cell.", "TC over TC, score 2.", "Used for shared domains."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Set up the matrix", text: "Rows for A, columns for B. Add a first row and column for gaps.", highlight: ['n0'] },
      { title: "Initialise", text: "Fill the first row and column. Step by the gap penalty g.", highlight: ['n1'] },
      { title: "Fill the cells", text: "Apply the recurrence. Maximum of diagonal + s, up + g, left + g.", highlight: ['n2'] },
      { title: "Traceback", text: "Recover the alignment. Start bottom right, follow the source arrows.", highlight: ['n3'] },
      { title: "Local variant", text: "Smith-Waterman. Floor at 0; start at the maximum cell.", highlight: ['n4'] },
    ],
  },
};
