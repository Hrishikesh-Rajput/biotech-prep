import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-history",
  title: "History and Scope of Molecular Biology",
  summary: "How the molecular view of life developed.",
  what: "Molecular biology is the study of life at the level of molecules, especially DNA, RNA and proteins. It asks how genetic information is stored, copied, repaired and used. It joins ideas from genetics, biochemistry and cell biology. Its methods, such as PCR, cloning and sequencing, let scientists read and change genes.",
  why: "It explains heredity and disease at their source and is the base of genetic engineering, diagnostics and modern medicines.",
  history: [
    {"year":"1938","event":"Warren Weaver uses the term \"molecular biology\"."},
    {"year":"1953","event":"The DNA double helix is described."},
    {"year":"1973","event":"Genes are first moved between organisms by recombinant DNA methods."},
    {"year":"2003","event":"The Human Genome Project is declared essentially complete."},
  ],
  now: "It is used in disease diagnosis, vaccine and drug development, forensics, agriculture and research.",
  how: [
    "Isolate DNA, RNA or protein from cells.",
    "Analyse them by separating, copying or sequencing.",
    "Change a gene and observe the effect.",
    "Relate the molecular result to what the cell or organism does.",
  ],
  production: [
    {"title":"Diagnostics","text":"Tests detect the genetic material of pathogens."},
    {"title":"Medicines","text":"Recombinant insulin and antibodies are made in engineered cells."},
    {"title":"Agriculture","text":"Genetic markers speed up crop and animal breeding."},
  ],
  keyPoints: [
    "DNA, RNA and protein are the main subjects.",
    "Draws on genetics and biochemistry.",
    "The central dogma links the molecules.",
  ],
  diagram: {
    width: 320,
    height: 252,
    nodes: [
      node('n0', 50, 10, 220, 40, "DNA", '#3B82F6', "The store of genetic information.", "A sequence of four bases carries the message.", "The human genome.", "DNA is the genetic material of most organisms."),
      node('n1', 50, 74, 220, 40, "RNA", '#EF4444', "The working copy and helper molecule.", "It is copied from DNA.", "mRNA, tRNA, rRNA.", "RNA has ribose and uracil."),
      node('n2', 50, 138, 220, 40, "Protein", '#F59E0B', "The molecule that does most jobs.", "Built from amino acids in the order the gene sets.", "Enzymes and antibodies.", "Sequence decides shape and function."),
      node('n3', 50, 202, 220, 40, "Applications", '#10B981', "Using the knowledge.", "Genes are read, copied or edited.", "Insulin production.", "Give one medical and one farm example."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }],
    steps: [
      { title: "DNA", text: "The store of genetic information. A sequence of four bases carries the message.", highlight: ['n0'] },
      { title: "RNA", text: "The working copy and helper molecule. It is copied from DNA.", highlight: ['n1'] },
      { title: "Protein", text: "The molecule that does most jobs. Built from amino acids in the order the gene sets.", highlight: ['n2'] },
      { title: "Applications", text: "Using the knowledge. Genes are read, copied or edited.", highlight: ['n3'] },
    ],
  },
};
