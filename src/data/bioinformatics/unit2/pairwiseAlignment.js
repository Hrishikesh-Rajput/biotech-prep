import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bi-pairwise-alignment",
  title: "Pairwise Alignment Concepts",
  summary: "Identity, similarity, homology, gaps and the dot plot.",
  what: "Pairwise sequence alignment places two DNA or protein sequences side by side so that matching residues line up in columns. It is the basic step of almost every sequence analysis, because similar sequences often share structure, function and ancestry. Three ideas must be kept apart. Identity is the number of columns with exactly the same residue, similarity counts identical plus chemically similar residues (for example leucine and isoleucine), and homology means the two sequences descend from a common ancestor, which is a yes or no statement and never a percentage. Gaps are dashes inserted to represent an insertion or deletion (indel) so that the rest of the sequences can line up. Percent identity = (number of matches / alignment length) x 100, where alignment length counts every column including gaps. For example, ACGTTGCA against AC-TTGGA has 6 matches in 8 columns, so identity = 6/8 x 100 = 75 percent. For proteins, about 30 percent identity or more over a long stretch usually suggests homology, while 20 to 35 percent is the twilight zone where structure comparison is needed. A dot plot (dot matrix) is a simple visual method: write one sequence along the top and the other down the side, put a dot where residues match, and read the picture. A diagonal line of dots shows a similar region, a break or shift in the diagonal shows an indel, and diagonals parallel to the main one show repeats. A window and a threshold (for example 3 matches in a window of 5) remove random noise dots.",
  why: "Alignment is the basis of database searching, gene annotation, structure prediction and evolutionary study, so its concepts must be clear before using any tool.",
  history: [
    {"year":"1955","event":"Frederick Sanger completes the amino acid sequence of insulin, the first protein sequence."},
    {"year":"1965","event":"Margaret Dayhoff publishes the first Atlas of Protein Sequence and Structure, collecting sequences for comparison."},
    {"year":"1970","event":"Gibbs and McIntyre describe the dot matrix method to compare two sequences by eye."},
  ],
  now: "Alignment is run millions of times a day inside tools such as BLAST, and dot plots are still used to spot repeats, inversions and rearrangements between genomes.",
  how: [
    "Write the two sequences one above the other and slide them until as many identical or similar residues as possible share a column.",
    "Insert gaps (dashes) where one sequence has an extra residue, so that later columns line up again.",
    "Count matches, mismatches and gaps column by column.",
    "Percent identity = matches / alignment length x 100. Worked example: ACGTTGCA and AC-TTGGA give matches at columns 1, 2, 4, 5, 6 and 8, which is 6 matches over 8 columns = 75 percent.",
    "Percent similarity = (identical + similar pairs) / alignment length x 100; if the C and G mismatch were counted as a similar pair, similarity would be 7/8 = 87.5 percent.",
    "For a dot plot, put sequence A on the x axis and B on the y axis, mark a dot where residues are equal, filter with a window and threshold, then read diagonals as matching regions and shifts as gaps.",
  ],
  production: [
    {"title":"Finding homologues","text":"Percent identity and similarity of a new protein against known ones suggest its family and likely function."},
    {"title":"Spotting repeats and rearrangements","text":"Dot plots of a sequence against itself show tandem repeats, inverted repeats and low complexity regions."},
    {"title":"Quality check","text":"Comparing an assembled gene with its reference by dot plot shows missing or inserted pieces."},
  ],
  keyPoints: [
    "Identity = exact matches; similarity = matches plus similar residues; homology = common ancestry (yes or no, never a percent).",
    "Percent identity = matches / alignment length x 100, with gaps counted in the length.",
    "Gaps represent insertions or deletions (indels) and are penalised in scoring.",
    "In a dot plot a main diagonal means similarity, a shifted diagonal means an indel, and parallel diagonals mean repeats.",
    "Protein similarity above about 30 percent over a long region usually means homology; 20 to 35 percent is the twilight zone.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Identity", '#3B82F6', "Columns with the same residue.", "Count matches / alignment length x 100.", "6 of 8 columns = 75 percent.", "Gaps are part of the length."),
      node('n1', 170, 20, 130, 60, "Similarity", '#EF4444', "Identical plus similar residues.", "Use a table of similar amino acids such as L and I.", "7 of 8 columns = 87.5 percent.", "Always at least the identity."),
      node('n2', 20, 110, 130, 60, "Homology", '#F59E0B', "Shared ancestry.", "Inferred from significant similarity.", "Haemoglobin alpha and beta.", "Never say 60 percent homologous."),
      node('n3', 170, 110, 130, 60, "Gaps", '#10B981', "Insertion or deletion marks.", "Dashes that restore the alignment.", "AC-TTGGA.", "Gaps carry a penalty."),
      node('n4', 20, 200, 130, 60, "Dot plot", '#8B5CF6', "Matrix picture of two sequences.", "Dot for each match, filter with window.", "Diagonal line, shifted at a gap.", "Parallel diagonals are repeats."),
    ],
    edges: [],
    steps: [
      { title: "Identity", text: "Columns with the same residue. Count matches / alignment length x 100.", highlight: ['n0'] },
      { title: "Similarity", text: "Identical plus similar residues. Use a table of similar amino acids such as L and I.", highlight: ['n1'] },
      { title: "Homology", text: "Shared ancestry. Inferred from significant similarity.", highlight: ['n2'] },
      { title: "Gaps", text: "Insertion or deletion marks. Dashes that restore the alignment.", highlight: ['n3'] },
      { title: "Dot plot", text: "Matrix picture of two sequences. Dot for each match, filter with window.", highlight: ['n4'] },
    ],
  },
};
