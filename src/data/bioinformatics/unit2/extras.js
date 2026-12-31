// Study tips and mnemonics for Unit 2.
export default {
  'bi-pairwise-alignment': {
    tips: [
      "Draw a small dot plot of two sequences with one gap and show the shifted diagonal.",
      "Remember: identity and similarity are numbers, homology is a yes or no.",
      "Practise percent identity with 3 short alignments; always divide by the full alignment length.",
    ],
    mnemonics: [
      {"text":"I-S-H-G: Identity, Similarity, Homology, Gaps.","meaning":"Four basic terms of pairwise alignment."},
    ],
  },
  'bi-global-local-alignment': {
    tips: [
      "Fill the 5 x 4 matrix again from memory and trace back; do it twice before the exam.",
      "Remember: global = Needleman-Wunsch (N for whole), local = Smith-Waterman (zero floor).",
      "Always write the three terms of the recurrence before choosing the maximum.",
    ],
    mnemonics: [
      {"text":"G-N, L-S: Global is Needleman, Local is Smith.","meaning":"Which algorithm for which alignment."},
    ],
  },
  'bi-scoring-matrices': {
    tips: [
      "Make a table PAM versus BLOSUM with source data, direction of the number and typical use.",
      "Practise one log-odds calculation: ratio 8 gives +3 bits, ratio 0.5 gives -1 bit.",
      "Remember that BLOSUM is cut off identity (higher is closer) while PAM is evolutionary distance (higher is farther).",
    ],
    mnemonics: [
      {"text":"B-up, P-down: Big BLOSUM = close, Big PAM = far.","meaning":"Direction of the matrix number."},
    ],
  },
  'bi-blast-fasta': {
    tips: [
      "Draw the BLAST steps as a flow and write the E-value formula beside the last step.",
      "Say clearly: bigger bit score and smaller E-value are both better.",
      "Make a 5-row table of blastn, blastp, blastx, tblastn, tblastx with query and database types.",
    ],
    mnemonics: [
      {"text":"N-P-X-T-T: nucleotide, protein, translated query (x), translated database (tn), both translated (tx).","meaning":"BLAST variants."},
    ],
  },
  'bi-msa-phylogenetics': {
    tips: [
      "Redo the 4-taxon UPGMA table twice so that averaging comes naturally.",
      "Make a comparison table of UPGMA, NJ, parsimony and ML with method type and assumption.",
      "Remember to say what a rooted tree needs: an outgroup.",
    ],
    mnemonics: [
      {"text":"U-N-P-M: UPGMA clock, NJ distance, Parsimony fewest steps, Maximum likelihood probability.","meaning":"Tree building methods."},
    ],
  },
};
