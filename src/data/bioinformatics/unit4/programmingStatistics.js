import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bi-programming-statistics",
  title: "Programming, Statistics and Ethics in Bioinformatics",
  summary: "Python, R, basic statistics and the rules for handling biological data.",
  what: "Bioinformatics work needs programming to handle large files and statistics to judge results. Python is a general language with the Biopython package, which reads and writes sequence formats (SeqIO), runs BLAST (Bio.Blast), handles alignments and structures, and makes sequence tasks short. R is a language for statistics and graphs, and Bioconductor is its collection of packages for genomic data, such as limma and DESeq2. Perl was used earlier through BioPerl, and shell scripts link programs into pipelines. A script flows from reading the input file, to processing in loops and functions, to writing results or plots. In statistics, a null hypothesis states there is no effect, and the p-value is the probability of data at least as extreme as observed if the null hypothesis is true. If p is below the significance level alpha, usually 0.05, the null is rejected; a Type I error is a false positive and a Type II error is a false negative. When many tests are made, p-values must be corrected by Bonferroni (alpha divided by number of tests) or by the false discovery rate. A small p-value does not prove the effect is large or important. Ethics covers informed consent, privacy and de-identification of human genomic data, data protection laws such as GDPR and HIPAA, protection against genetic discrimination (GINA in the USA), fair data sharing and credit, and reproducibility. The FAIR principles ask that data be findable, accessible, interoperable and reusable. Code and data should be versioned and shared, for example on GitHub, so others can repeat the analysis.",
  why: "Good code and correct statistics make results reproducible and trustworthy, and ethics protects the people who give their data.",
  history: [
    {"year":"1991","event":"Guido van Rossum releases the first version of Python."},
    {"year":"1993","event":"Ihaka and Gentleman first develop the R language."},
    {"year":"2001","event":"The Bioconductor project begins for the analysis of genomic data in R."},
  ],
  now: "Python, R, workflow tools and notebooks are standard, and FAIR and privacy rules govern how data are shared.",
  how: [
    "Write the aim and read the input, for example sequences from a FASTA file with SeqIO.parse.",
    "Process each record in a loop; for example count length and compute GC content with gc_fraction from Bio.SeqUtils.",
    "Worked example: sequence ATGCGC has 4 G or C out of 6 bases, so GC content = 4 / 6 = 0.67 or 67 percent.",
    "Analyse in R: run a t-test on two groups and read the p-value; compare with alpha 0.05.",
    "For many genes correct the p-values; for 1000 tests Bonferroni gives 0.05 / 1000 = 5 x 10^-5.",
    "Save results and plots, comment the code and share code and data with version control.",
  ],
  production: [
    {"title":"Sequence automation","text":"A short Biopython script processes thousands of FASTA records in seconds."},
    {"title":"Statistical testing","text":"R tests whether expression differs between healthy and disease groups."},
    {"title":"Responsible data sharing","text":"Human genomes are shared with consent and de-identification under access control."},
  ],
  keyPoints: [
    "Python with Biopython handles sequences; R with Bioconductor handles statistics and genomic data.",
    "p-value is the probability of data this extreme if the null hypothesis is true; alpha is usually 0.05.",
    "Type I error is a false positive; Type II is a false negative.",
    "Bonferroni correction: alpha divided by number of tests; FDR is a less strict alternative.",
    "Ethics: consent, privacy, GDPR, GINA, FAIR data and reproducible code.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Input", '#3B82F6', "Read data into the program.", "SeqIO.parse on a FASTA file or read.csv in R.", "Gene sequences file.", "Check the file format first."),
      node('n1', 50, 74, 220, 40, "Process", '#EF4444', "Loop and calculate.", "For each record compute length or GC content.", "GC content of every gene.", "Use functions to reuse code."),
      node('n2', 50, 138, 220, 40, "Statistics", '#F59E0B', "Test the result.", "Null hypothesis, test, p-value against alpha.", "t-test of two groups.", "Correct for many tests."),
      node('n3', 50, 202, 220, 40, "Output", '#10B981', "Report and plot.", "Write tables and figures.", "Boxplot of GC content.", "Label axes and units."),
      node('n4', 50, 266, 220, 40, "Ethics and sharing", '#8B5CF6', "Use data responsibly.", "Consent, de-identification, FAIR, version control.", "Share code on GitHub.", "Protect participants."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Input", text: "Read data into the program. SeqIO.parse on a FASTA file or read.csv in R.", highlight: ['n0'] },
      { title: "Process", text: "Loop and calculate. For each record compute length or GC content.", highlight: ['n1'] },
      { title: "Statistics", text: "Test the result. Null hypothesis, test, p-value against alpha.", highlight: ['n2'] },
      { title: "Output", text: "Report and plot. Write tables and figures.", highlight: ['n3'] },
      { title: "Ethics and sharing", text: "Use data responsibly. Consent, de-identification, FAIR, version control.", highlight: ['n4'] },
    ],
  },
};
