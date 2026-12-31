import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bi-blast-fasta",
  title: "BLAST and FASTA",
  summary: "Heuristic database searching, E-value, bit score and BLAST variants.",
  what: "Aligning a query with every sequence in a database using Smith-Waterman would be too slow, so BLAST (Basic Local Alignment Search Tool) and FASTA use heuristics that look for short exact or near exact matches first and extend only promising ones. BLAST (Altschul et al., 1990) breaks the query into words (default length 3 for proteins and 11 for blastn), lists neighbourhood words that score at least a threshold T against them, scans the database for those words, and extends each hit in both directions until the score drops by a set amount (X-drop). Gapped BLAST (1997) requires two nearby word hits on the same diagonal before extending, which makes it faster. The result is a high-scoring segment pair (HSP). The raw score S depends on the matrix, so the bit score S' = (lambda S - ln K) / ln 2 is used because it is normalised and can be compared between searches. The E-value E = K m n e^(-lambda S) is the number of hits with that score or better expected by chance, where m is query length, n is database size, and K and lambda are constants of the scoring system; with bit scores E = m n 2^(-S'). A smaller E-value means a more significant hit. Worked example: m = 300, n = 10^7 and S' = 50 give E = 3 x 10^9 x 2^(-50) = about 2.7 x 10^-6. FASTA (Lipman and Pearson, 1985) uses k-tuples (ktup 1 or 2 for proteins, 4 to 6 for DNA), finds the best diagonal regions, rescores them with a matrix, joins them and finishes with a banded Smith-Waterman alignment. BLAST variants: blastn (nucleotide query against nucleotide database), blastp (protein against protein), blastx (nucleotide query translated in six frames against a protein database), tblastn (protein query against a translated nucleotide database) and tblastx (translated against translated).",
  why: "BLAST is the most used bioinformatics tool, and reading its E-value and bit score correctly decides whether a hit is a real homologue.",
  history: [
    {"year":"1985","event":"Lipman and Pearson publish FASTP/FASTA, the first fast heuristic database search."},
    {"year":"1990","event":"Altschul, Gish, Miller, Myers and Lipman publish the BLAST algorithm."},
    {"year":"1997","event":"Gapped BLAST and PSI-BLAST are introduced, adding gapped extension and profile searches."},
  ],
  now: "BLAST runs at NCBI and locally on huge genome and metagenome databases, with newer fast tools for very large data.",
  how: [
    "Cut the query into words (3 residues for proteins, 11 bases for blastn) and make a list of neighbourhood words with score at least T.",
    "Scan the database for exact matches to these words; protein BLAST uses the two-hit rule (two hits close together on one diagonal).",
    "Extend each seed in both directions with the scoring matrix until the score falls by the X-drop value, giving an HSP.",
    "Convert the raw score to a bit score S' = (lambda S - ln K) / ln 2, then compute E = m n 2^(-S').",
    "Worked example: S' = 50, m = 300, n = 10^7. 2^(-50) = 8.9 x 10^-16, so E = 3 x 10^9 x 8.9 x 10^-16 = 2.7 x 10^-6, a highly significant hit; for P use P = 1 - e^(-E), almost equal to E when E is small.",
    "Choose the program: DNA to DNA is blastn, protein to protein is blastp, DNA query to protein database is blastx, protein query to DNA database is tblastn, DNA to DNA at protein level is tblastx.",
  ],
  production: [
    {"title":"Gene identification","text":"A new sequence is searched to find known homologues and predict its function."},
    {"title":"Species and contamination check","text":"blastn against nt shows which organism a sequence came from."},
    {"title":"Finding coding regions","text":"blastx translates an unknown DNA in six frames to find protein hits."},
  ],
  keyPoints: [
    "BLAST is a heuristic: word, neighbourhood word, scan, extend, HSP.",
    "E-value = K m n e^(-lambda S) = m n 2^(-S'); smaller E means more significant (below 10^-5 or so is usually good).",
    "Bit score S' = (lambda S - ln K) / ln 2, independent of the matrix and comparable across searches.",
    "blastn, blastp, blastx, tblastn and tblastx differ in query type, database type and translation.",
    "FASTA uses k-tuples and diagonals and ends with a Smith-Waterman alignment; it is more sensitive but slower than BLAST.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Query words", '#3B82F6', "Break the query into short words.", "Slide a window of 3 (protein) or 11 (DNA).", "LKV, KVA, VAG...", "Word size sets speed and sensitivity."),
      node('n1', 50, 74, 220, 40, "Neighbourhood words", '#EF4444', "Similar words above threshold T.", "Score each word with the matrix.", "LKV and LRV.", "Higher T is faster but less sensitive."),
      node('n2', 50, 138, 220, 40, "Scan the database", '#F59E0B', "Find sequences with those words.", "Look up all words, use two-hit rule.", "Hit on one diagonal.", "Hits are only seeds."),
      node('n3', 50, 202, 220, 40, "Extend to HSP", '#10B981', "Grow each seed.", "Extend both ways until X-drop.", "HSP of 80 residues.", "Gives raw score S."),
      node('n4', 50, 266, 220, 40, "Score and E-value", '#8B5CF6', "Judge significance.", "Bit score S', then E = m n 2^(-S').", "S' 50 gives E near 2.7 x 10^-6.", "Small E is significant."),
      node('n5', 50, 330, 220, 40, "Choose variant", '#3B82F6', "Match programme to data.", "Query type against database type.", "blastx: DNA to protein.", "Know all five variants."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Query words", text: "Break the query into short words. Slide a window of 3 (protein) or 11 (DNA).", highlight: ['n0'] },
      { title: "Neighbourhood words", text: "Similar words above threshold T. Score each word with the matrix.", highlight: ['n1'] },
      { title: "Scan the database", text: "Find sequences with those words. Look up all words, use two-hit rule.", highlight: ['n2'] },
      { title: "Extend to HSP", text: "Grow each seed. Extend both ways until X-drop.", highlight: ['n3'] },
      { title: "Score and E-value", text: "Judge significance. Bit score S', then E = m n 2^(-S').", highlight: ['n4'] },
      { title: "Choose variant", text: "Match programme to data. Query type against database type.", highlight: ['n5'] },
    ],
  },
};
