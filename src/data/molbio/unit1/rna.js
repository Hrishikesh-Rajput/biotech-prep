import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-rna",
  title: "RNA Structure and Types",
  summary: "The many forms of RNA and their jobs.",
  what: "RNA, ribonucleic acid, is a polymer of nucleotides with ribose sugar and the bases adenine, guanine, cytosine and uracil. It is usually a single strand that folds back on itself to form pairs and loops. Different RNAs carry messages, bring amino acids, build ribosomes or control genes. Some RNAs, called ribozymes, also catalyse reactions.",
  why: "RNA links genes to proteins and is now used directly as vaccine and medicine.",
  history: [
    {"year":"1965","event":"Robert Holley's group reports the sequence of a transfer RNA."},
    {"year":"1982","event":"Thomas Cech finds catalytic RNA; Sidney Altman's work also shows RNA catalysis."},
    {"year":"1998","event":"Fire and Mello describe RNA interference."},
  ],
  now: "mRNA vaccines, RNA interference drugs and CRISPR guide RNAs all use RNA.",
  how: [
    "mRNA carries the coding message.",
    "tRNA matches codons with amino acids; it folds into a cloverleaf and then an L shape.",
    "rRNA forms the core of ribosomes.",
    "snRNA takes part in splicing; snoRNA guides rRNA modification.",
    "miRNA and siRNA reduce gene expression.",
  ],
  production: [
    {"title":"mRNA vaccines","text":"Cells translate the delivered message into an antigen."},
    {"title":"RNA drugs","text":"siRNA medicines silence disease genes."},
    {"title":"Gene editing","text":"A guide RNA directs Cas9 to its target."},
  ],
  keyPoints: [
    "Ribose has a 2' OH, which makes RNA less stable than DNA.",
    "rRNA is the most abundant RNA in a cell.",
    "mRNA, tRNA and rRNA are all needed for translation.",
  ],
  diagram: {
    width: 320,
    height: 200,
    nodes: [
      node('n0', 20, 20, 130, 60, "mRNA", '#3B82F6', "Messenger RNA.", "Copied from a gene and read in codons.", "Insulin mRNA.", "Carries the code."),
      node('n1', 170, 20, 130, 60, "tRNA", '#EF4444', "Transfer RNA.", "Anticodon pairs with a codon.", "tRNA for methionine.", "Adaptor molecule."),
      node('n2', 20, 110, 130, 60, "rRNA", '#F59E0B', "Ribosomal RNA.", "Folds and joins with proteins.", "16S and 23S in bacteria.", "Catalyses peptide bonds."),
      node('n3', 170, 110, 130, 60, "Small RNAs", '#10B981', "Short regulators and helpers.", "They pair with target RNA.", "miRNA, snRNA.", "Regulation and splicing."),
    ],
    edges: [],
    steps: [
      { title: "mRNA", text: "Messenger RNA. Copied from a gene and read in codons.", highlight: ['n0'] },
      { title: "tRNA", text: "Transfer RNA. Anticodon pairs with a codon.", highlight: ['n1'] },
      { title: "rRNA", text: "Ribosomal RNA. Folds and joins with proteins.", highlight: ['n2'] },
      { title: "Small RNAs", text: "Short regulators and helpers. They pair with target RNA.", highlight: ['n3'] },
    ],
  },
};
