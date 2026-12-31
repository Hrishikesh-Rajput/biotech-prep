// Unit 2 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'bi-u2-exam',
  title: 'Exam: Unit 2',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"Percent identity is calculated as","options":["matches / shorter sequence x 100","mismatches / matches x 100","matches / alignment length x 100","gaps / matches x 100"],"answer":2,"why":"Gaps count within the alignment length."},
      {"q":"If two sequences share the same ancestor they are","options":["identical","homologous","65 percent homologous","analogous only"],"answer":1,"why":"Homology is a yes or no statement."},
      {"q":"A broken, shifted diagonal in a dot plot shows","options":["an insertion or deletion","a repeat","an inversion only","no similarity"],"answer":0,"why":"The diagonal shifts at a gap."},
      {"q":"Needleman-Wunsch produces a","options":["local alignment","multiple alignment","tree","global alignment"],"answer":3,"why":"It aligns full lengths."},
      {"q":"Smith-Waterman differs from Needleman-Wunsch because it","options":["uses no gap penalty","fills only the diagonal","allows a score of 0 and starts at the highest cell","needs three sequences"],"answer":2,"why":"Negative scores are reset to 0."},
      {"q":"In the worked matrix with G-G match +1 and gap -1, F(1,1) equals","options":["0","1","-1","2"],"answer":1,"why":"Diagonal 0 + 1 beats -2 from the gaps."},
      {"q":"The default matrix in protein BLAST is","options":["BLOSUM62","PAM1","PAM250","identity matrix"],"answer":0,"why":"It balances sensitivity for general searches."},
      {"q":"A substitution score is log2( q_ab / (p_a p_b) ); if the ratio is 4 the score is","options":["+4","-2","0","+2"],"answer":3,"why":"log2 4 = 2."},
      {"q":"An affine gap penalty with open 10 and extension 1 costs how much for a gap of length 5","options":["15","10","14","50"],"answer":2,"why":"10 + (5 - 1) x 1."},
      {"q":"Which program searches a translated nucleotide database with a protein query","options":["blastx","tblastn","blastp","blastn"],"answer":1,"why":"The database is translated in six frames."},
      {"q":"A BLAST hit with E-value 10^-50 is","options":["extremely unlikely to occur by chance","likely random","not scored","a gap"],"answer":0,"why":"E is the expected number of chance hits."},
      {"q":"The BLAST bit score is useful because it","options":["is always less than 1","is the number of gaps","does not depend on the query","is normalised and comparable between searches"],"answer":3,"why":"It removes the effect of K and lambda."},
      {"q":"Clustal builds a multiple alignment by","options":["dynamic programming over all sequences","random shuffling","progressive alignment along a guide tree","BLAST searching"],"answer":2,"why":"Closest sequences are aligned first."},
      {"q":"UPGMA assumes","options":["different rates in every lineage","a constant rate of evolution","no common ancestor","only parsimony informative sites"],"answer":1,"why":"This is the molecular clock."},
      {"q":"In UPGMA with AC = 6 and BC = 8, the distance from cluster AB to C is","options":["7","6","8","14"],"answer":0,"why":"The mean of 6 and 8."},
    ],
    theory: [
      {"marks":2,"q":"State the formula for percent identity and compute it for ACGTTGCA and AC-TTGGA.","points":["percent identity = matches / alignment length x 100","6 matches in 8 columns","75 percent","gap column counts in the length"],"more":{"what":"Measure of exact matches","where":"Used in pairwise alignment results","how":"Count columns and divide","real":"Reported next to every BLAST hit"}},
      {"marks":5,"q":"Distinguish between identity, similarity and homology and describe the dot plot method.","points":["identity = same residues","similarity = same or similar residues","homology = common ancestry","dot for each match","diagonal = similar region","shift = indel","parallel diagonals = repeats","window and threshold remove noise"],"more":{"what":"Basic terms and a visual method","where":"Pairwise sequence comparison","how":"Matrix with dots read for diagonals","real":"Repeat finding and gene comparison"}},
      {"marks":5,"q":"Explain the Needleman-Wunsch algorithm with the recurrence and a short example.","points":["dynamic programming","matrix with gap row and column","F(i,j) = max of diagonal + s, up + g, left + g","initialise by g","fill","score at bottom right","traceback","GATC over G-TC score 2 with match 1 mismatch -1 gap -1"],"more":{"what":"Global alignment algorithm","where":"Pairwise alignment of full length sequences","how":"Fill matrix then trace back","real":"Aligning orthologous genes"}},
      {"marks":5,"q":"Compare PAM and BLOSUM matrices and explain log-odds scoring and gap penalties.","points":["log-odds score = log2 q_ab/(p_a p_b)","PAM from accepted mutations, extrapolated","BLOSUM from conserved blocks at identity cutoff","PAM250 and BLOSUM45 for distant","BLOSUM80 for close","linear gap g x k","affine gap open + extension","worked example ratio 4 gives +2"],"more":{"what":"Substitution scoring","where":"Alignment and BLAST","how":"Counts, log odds, selection by divergence","real":"Choosing a matrix for a search"}},
      {"marks":10,"q":"Describe the BLAST algorithm and explain the E-value and bit score with the BLAST variants.","points":["words of 3 or 11","neighbourhood words with T","scan","two-hit","extension with X-drop","HSP","bit score S' = (lambda S - ln K)/ln 2","E = K m n e^(-lambda S) = m n 2^(-S')","worked example m 300 n 10^7 S' 50 gives 2.7 x 10^-6","blastn, blastp, blastx, tblastn, tblastx","FASTA k-tuple approach and comparison"],"more":{"what":"Fast heuristic database search","where":"Used on NCBI against databases","how":"Seed, extend, score, rank","real":"Gene annotation and species identification"}},
      {"marks":10,"q":"Explain how a multiple sequence alignment and a phylogenetic tree are built, with UPGMA worked on a distance table.","points":["Clustal progressive alignment","guide tree","UPGMA with AB 2, AC 6, AD 10, BC 8, BD 10, CD 8","d(AB,C) = 7","d(ABC,D) = 9.33","heights 1, 3.5, 4.67","NJ no clock","parsimony fewest changes","ML","bootstrap","outgroup","rooted vs unrooted"],"more":{"what":"Alignment and tree construction","where":"Evolution and family analysis","how":"Distances, clustering and testing","real":"Outbreak and species trees"}},
    ],
  },
};
