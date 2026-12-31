import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bi-protein-structure-databases",
  title: "Protein, Structure and Specialised Databases",
  summary: "UniProt, PDB, Pfam and KEGG hold protein sequences, 3D structures, families and pathways.",
  what: "Besides nucleotide archives, many specialised databases hold protein and other information. UniProt is the main protein sequence and function database and joins Swiss-Prot, TrEMBL and PIR. Swiss-Prot entries are manually reviewed by experts and are high quality and non-redundant, while TrEMBL entries are automatically annotated and not reviewed. UniProt accessions look like P69905, and entry names look like HBA_HUMAN. The Protein Data Bank (PDB) stores experimentally solved three dimensional structures of proteins and nucleic acids, found by X-ray crystallography, NMR and cryo-EM. Each entry has a four character PDB ID, a digit followed by three letters or digits, for example 1TUP. Pfam is a collection of protein families and domains described by multiple sequence alignments and hidden Markov models, with accessions like PF00001, now hosted by InterPro. KEGG (Kyoto Encyclopedia of Genes and Genomes) links genes to pathways, such as map00010 for glycolysis, and to diseases and drugs. Other specialised databases include PROSITE (motifs), InterPro (family signatures), SCOP and CATH (structure classification), OMIM (human genetic disease), dbSNP (variants), GEO (expression data) and Ensembl (genome browser).",
  why: "Knowing which database holds which kind of data saves time and gives reliable answers about function, structure and pathways.",
  history: [
    {"year":"1971","event":"The Protein Data Bank starts at Brookhaven National Laboratory with a few structures."},
    {"year":"1986","event":"Amos Bairoch starts Swiss-Prot, a curated protein sequence database."},
    {"year":"2002","event":"The UniProt consortium (EBI, SIB and PIR) is formed to unite protein databases."},
  ],
  now: "PDB holds over two hundred thousand structures, and AI predicted models are also served through databases such as the AlphaFold database.",
  how: [
    "Start from the question: sequence, function, structure, family or pathway.",
    "Choose the database: UniProt for protein function, PDB for 3D structure, Pfam for domains, KEGG for pathways.",
    "Search with a name, gene or accession; UniProt cross-references link to PDB, Pfam, KEGG and others.",
    "Check the evidence: reviewed Swiss-Prot entries are more reliable than unreviewed TrEMBL entries.",
    "Download the entry or use the links to move to the next database.",
  ],
  production: [
    {"title":"Function prediction","text":"UniProt and Pfam help assign function to a new protein from its domains."},
    {"title":"Drug design","text":"PDB structures show binding pockets used for docking."},
    {"title":"Pathway analysis","text":"KEGG maps show how genes work together in metabolism and disease."},
  ],
  keyPoints: [
    "UniProt = Swiss-Prot (manually curated, reviewed) + TrEMBL (automatic, unreviewed); accession example P69905.",
    "PDB stores 3D coordinates found by X-ray crystallography, NMR and cryo-EM; ID has 4 characters (1TUP).",
    "Pfam stores protein families and domains as alignments and HMMs; KEGG links genes to pathways, diseases and drugs.",
    "Other databases: PROSITE motifs, SCOP and CATH structure classes, OMIM diseases, dbSNP variants, Ensembl genomes.",
    "PDB was founded in 1971 and is now managed by the wwPDB; Swiss-Prot began in 1986.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "UniProt", '#3B82F6', "Protein sequence and function.", "Swiss-Prot reviewed.", "P69905 HBA_HUMAN.", "Know TrEMBL is unreviewed."),
      node('n1', 170, 20, 130, 60, "PDB", '#EF4444', "3D structures.", "X-ray, NMR, cryo-EM.", "ID 1TUP.", "ID has 4 characters."),
      node('n2', 20, 110, 130, 60, "Pfam", '#F59E0B', "Domain families.", "Alignments and HMMs.", "PF00001.", "Hosted by InterPro."),
      node('n3', 170, 110, 130, 60, "KEGG", '#10B981', "Pathways and networks.", "Genes mapped onto maps.", "map00010 glycolysis.", "Links to disease."),
      node('n4', 20, 200, 130, 60, "PROSITE", '#8B5CF6', "Motif patterns.", "Short signatures.", "Find a motif in a sequence.", "Secondary database."),
      node('n5', 170, 200, 130, 60, "SCOP / CATH", '#3B82F6', "Fold classification.", "Hierarchical classes.", "Alpha, beta folds.", "Structure databases."),
    ],
    edges: [],
    steps: [
      { title: "UniProt", text: "Protein sequence and function. Swiss-Prot reviewed.", highlight: ['n0'] },
      { title: "PDB", text: "3D structures. X-ray, NMR, cryo-EM.", highlight: ['n1'] },
      { title: "Pfam", text: "Domain families. Alignments and HMMs.", highlight: ['n2'] },
      { title: "KEGG", text: "Pathways and networks. Genes mapped onto maps.", highlight: ['n3'] },
      { title: "PROSITE", text: "Motif patterns. Short signatures.", highlight: ['n4'] },
      { title: "SCOP / CATH", text: "Fold classification. Hierarchical classes.", highlight: ['n5'] },
    ],
  },
};
