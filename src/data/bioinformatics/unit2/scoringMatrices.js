import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bi-scoring-matrices",
  title: "Scoring Matrices and Gap Penalties",
  summary: "PAM, BLOSUM, log-odds scores and linear versus affine gaps.",
  what: "A substitution (scoring) matrix gives a score for aligning every pair of amino acids or nucleotides, so that biologically likely replacements score high and unlikely ones score low. The scores are log-odds: s(a,b) = log2( q_ab / (p_a x p_b) ), where q_ab is the frequency of the pair a and b in true alignments and p_a and p_b are their background frequencies. A positive score means the pair is seen more often than chance, a negative score means less often. PAM matrices (Dayhoff, 1978) came from closely related proteins that are at least 85 percent identical: 1 PAM is an evolutionary change of 1 accepted point mutation per 100 residues, and higher PAM matrices such as PAM250 are made by multiplying the PAM1 matrix many times, so PAM250 suits distant proteins at about 20 percent identity. BLOSUM matrices (Henikoff and Henikoff, 1992) came from conserved ungapped blocks of the BLOCKS database; the number is the identity cutoff used to cluster sequences, so BLOSUM62 uses blocks clustered at 62 percent identity. A higher BLOSUM number suits closer sequences (BLOSUM80) and a lower number suits distant ones (BLOSUM45), while a higher PAM number is for more distant ones. BLOSUM62 is the default of BLAST, with typical values W-W = 11, C-C = 9, A-A = 4, and I-L = 2 for a conservative change. Gap penalties stop the aligner from inserting gaps everywhere: a linear penalty charges g x k for a gap of length k, and an affine penalty charges a gap-opening cost plus a smaller extension cost for each further position, which fits the fact that one long indel is more likely than many separate ones.",
  why: "The matrix and gap penalties decide which alignment is called best, so a wrong choice can hide a real homologue or invent a false one.",
  history: [
    {"year":"1978","event":"Dayhoff, Schwartz and Orcutt publish the PAM matrices from accepted point mutations."},
    {"year":"1991","event":"Altschul shows that substitution matrices can be understood as log-odds scores from information theory."},
    {"year":"1992","event":"Henikoff and Henikoff publish the BLOSUM matrices built from the BLOCKS database."},
  ],
  now: "BLOSUM62 is the default protein matrix in BLAST, and tools let users switch matrices and gap costs for close or remote homologues.",
  how: [
    "Count how often each residue pair a and b is seen aligned in trusted alignments to get q_ab, and count residue background frequencies p_a and p_b.",
    "Compute the odds ratio q_ab / (p_a p_b). Worked example (illustrative numbers): p_a = 0.10, p_b = 0.10 and q_ab = 0.04 give 0.04 / 0.01 = 4, so score = log2(4) = +2 bits.",
    "A pair seen less than expected, for example q_ab = 0.0025 with the same p values, gives ratio 0.25 and score log2(0.25) = -2 bits.",
    "BLOSUM scores are scaled to half-bit units and rounded to whole numbers, so the ratio 4 above would be written as 4 (2 x log2 4).",
    "Pick the matrix by divergence: BLOSUM80 or PAM120 for close sequences, BLOSUM62 for general use, BLOSUM45 or PAM250 for distant ones.",
    "Add the gap model: linear penalty = g x k; affine penalty = d + (k - 1) x e. Worked example: open d = 10, extend e = 1, gap length 4 gives 10 + 3 = 13, while a linear g = -2 gives 8.",
  ],
  production: [
    {"title":"Database searching","text":"BLAST scores every hit with BLOSUM62 and affine gaps (NCBI default: open 11, extend 1)."},
    {"title":"Distant homologues","text":"Using BLOSUM45 or PAM250 can reveal remote family members that BLOSUM80 misses."},
    {"title":"Better alignments","text":"Affine gaps keep indels together as single events instead of scattered gaps."},
  ],
  keyPoints: [
    "Score = log-odds = log2( q_ab / (p_a p_b) ); positive means more frequent than chance.",
    "PAM: from closely related proteins, extrapolated; high number = distant. BLOSUM: from conserved blocks; high number = close.",
    "BLOSUM62 is the standard default matrix; PAM250 corresponds to about 20 percent identity.",
    "Linear gap = g x k; affine gap = open + (k - 1) x extend, with the opening cost much larger than extension.",
    "PAM1 = 1 accepted point mutation per 100 residues.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "PAM", '#3B82F6', "Dayhoff matrix from accepted mutations.", "Extrapolate PAM1 by matrix powers.", "PAM250 at about 20 percent identity.", "Higher PAM means more distant."),
      node('n1', 170, 20, 130, 60, "BLOSUM", '#EF4444', "Matrix from conserved blocks.", "Cluster at an identity cutoff, count pairs.", "BLOSUM62 default.", "Higher BLOSUM means closer."),
      node('n2', 20, 110, 130, 60, "Log-odds score", '#F59E0B', "Observed against expected.", "log2 of q / (p_a p_b).", "Ratio 4 gives +2 bits.", "Negative means rarer than chance."),
      node('n3', 170, 110, 130, 60, "Linear gap", '#10B981', "Cost grows with length.", "Penalty = g x k.", "g = -2, k = 4 gives -8.", "Simple but unrealistic."),
      node('n4', 20, 200, 130, 60, "Affine gap", '#8B5CF6', "Open plus extend costs.", "Penalty = d + (k - 1) e.", "10 + 3 = 13.", "Long single gaps are cheaper."),
    ],
    edges: [],
    steps: [
      { title: "PAM", text: "Dayhoff matrix from accepted mutations. Extrapolate PAM1 by matrix powers.", highlight: ['n0'] },
      { title: "BLOSUM", text: "Matrix from conserved blocks. Cluster at an identity cutoff, count pairs.", highlight: ['n1'] },
      { title: "Log-odds score", text: "Observed against expected. log2 of q / (p_a p_b).", highlight: ['n2'] },
      { title: "Linear gap", text: "Cost grows with length. Penalty = g x k.", highlight: ['n3'] },
      { title: "Affine gap", text: "Open plus extend costs. Penalty = d + (k - 1) e.", highlight: ['n4'] },
    ],
  },
};
