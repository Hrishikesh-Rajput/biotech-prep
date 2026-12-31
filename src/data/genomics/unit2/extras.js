// Study tips and mnemonics for Unit 2.
export default {
  'gp-transcriptomics': {
    tips: [
      "Remember EST = Expressed Sequence Tag: a short read of an expressed gene, not a whole gene.",
      "Draw the microarray slide with red, green and yellow spots and write what each colour means.",
      "Practice log2: ratio 2 gives 1, ratio 4 gives 2, ratio 8 gives 3, ratio 0.5 gives -1.",
    ],
    mnemonics: [
      {"text":"Red Rises, Green Goes down","meaning":"Red spot means the gene is up in the test; green means down."},
    ],
  },
  'gp-rna-seq': {
    tips: [
      "Write the RPKM formula first, then put numbers in: reads x 10^9 over (length in bp x total reads).",
      "TPM = divide by length first, then by the total; RPKM divides by total first, so TPM sums are equal across samples.",
      "Learn the order: library, sequence, align, count, normalise, test.",
    ],
    mnemonics: [
      {"text":"LSACNT","meaning":"Library, Sequence, Align, Count, Normalise, Test: the RNA-seq workflow."},
    ],
  },
  'gp-gene-function': {
    tips: [
      "Remember the pairs: knockout is DNA level, RNAi is mRNA level, a reporter only watches and changes nothing.",
      "Draw a pooled screen as before, selection, after, with bars for guide counts going up or down.",
      "Know the three Nobel stories: RNAi (2006), GFP (2008) and CRISPR (2020).",
    ],
    mnemonics: [
      {"text":"KRCR","meaning":"Knockout, RNAi, CRISPR screen, Reporter: the four approaches."},
    ],
  },
  'gp-comparative-genomics': {
    tips: [
      "Orthologs = Origin by speciation; Paralogs = Parallel copies in the same genome by duplication.",
      "Draw two chromosomes with coloured blocks, join matching blocks with lines, and make one pair cross to show an inversion.",
      "Remember three HGT ways in bacteria: transformation, transduction and conjugation.",
    ],
    mnemonics: [
      {"text":"O-S, P-D","meaning":"Orthologs by Speciation, Paralogs by Duplication."},
    ],
  },
  'gp-variation-gwas': {
    tips: [
      "Learn OR with a table: top row a, b (cases), bottom row c, d (controls); cross-multiply a d over b c.",
      "Remember 5 x 10^-8 as 0.05 divided by about one million tests.",
      "In a Manhattan plot, think of skyscrapers: only the towers above the red line count.",
    ],
    mnemonics: [
      {"text":"SIC","meaning":"SNP is one base, Indel is small, CNV is large (1 kb or more)."},
    ],
  },
};
