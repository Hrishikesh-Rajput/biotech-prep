import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bi-genome-annotation",
  title: "Genome Annotation and Comparative Genomics",
  summary: "How a raw genome sequence is given meaning and compared across species.",
  what: "Genome annotation is the process of marking where genes and other features lie in a sequenced genome and saying what they do. It has two parts: structural annotation finds features such as genes, exons, introns, RNA genes and repeats, and functional annotation assigns a product name, GO terms and pathway. A pipeline first masks repeats, then predicts genes by ab initio programs (for example GeneMark, AUGUSTUS), by evidence such as aligned ESTs, RNA-seq reads and proteins, or by combining both. Predicted proteins are searched against UniProt and Pfam by BLAST and HMMER to transfer function from known homologs. Prokaryote pipelines such as NCBI PGAP and Prokka are fast because genes are dense and have no introns, while eukaryote pipelines such as Ensembl, MAKER and BRAKER must handle introns and alternative splicing. Results are stored in GFF3 or GTF files, which list each feature with its start, end, strand and type, and are shown in genome browsers. Comparative genomics aligns whole genomes of related species to find conserved regions, synteny (the same gene order on chromosomes), orthologs, paralogs, gene gains and losses and rearrangements. Conserved non-coding regions often turn out to be regulatory, so comparison also helps find functional elements. Annotation is never final, so it is updated when new evidence appears. Deep genome annotation theory is covered in the Genomics and Proteomics subject; here the focus is on tools and analysis.",
  why: "Without annotation a genome is only a long string of letters, and comparison reveals what evolution has kept important.",
  history: [
    {"year":"1995","event":"Haemophilus influenzae becomes the first free-living organism with a completely sequenced genome."},
    {"year":"2001","event":"The draft sequences of the human genome are published by the public consortium and by Celera."},
    {"year":"2002","event":"The mouse genome is sequenced, allowing large scale human and mouse comparison."},
  ],
  now: "Automated pipelines annotate thousands of new genomes each year, and tools such as BUSCO check how complete an annotation is.",
  how: [
    "Assemble the genome and mask repeats with a tool such as RepeatMasker.",
    "Predict genes by ab initio methods and by aligning RNA-seq reads, ESTs and proteins as evidence.",
    "Combine the predictions into one gene set and write it as a GFF3 file.",
    "Assign function by BLAST or HMMER searches against UniProt, Pfam and GO, and map the genes to pathways.",
    "Align the genome with related genomes using tools such as MUMmer or Mauve to find synteny, orthologs and rearrangements.",
    "Check completeness with BUSCO, which looks for universal single-copy orthologs, and then view the result in a genome browser.",
  ],
  production: [
    {"title":"Pathogen genomics","text":"Annotating a new bacterial genome shows virulence and drug resistance genes within hours."},
    {"title":"Finding functional elements","text":"Conserved non-coding regions between species point to enhancers and other regulators."},
    {"title":"Model organism transfer","text":"Gene function known in mouse or yeast is transferred to the human ortholog."},
  ],
  keyPoints: [
    "Structural annotation finds genes and features; functional annotation says what they do.",
    "Gene prediction uses ab initio methods plus evidence from RNA-seq, ESTs and proteins.",
    "Orthologs arise by speciation, paralogs by gene duplication; synteny is conserved gene order.",
    "GFF3 or GTF files store features with position, strand and type.",
    "BUSCO measures completeness of a genome or annotation using conserved single-copy genes.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Repeat masking", '#3B82F6', "Hides repeats and transposons from the gene finder.", "Run RepeatMasker with a repeat library.", "Alu and LINE elements in the human genome.", "Do this before gene prediction."),
      node('n1', 50, 74, 220, 40, "Gene prediction", '#EF4444', "Finds exons, introns and gene boundaries.", "Ab initio models plus aligned RNA-seq and protein evidence.", "AUGUSTUS, GeneMark, BRAKER.", "Prokaryotes have no introns."),
      node('n2', 50, 138, 220, 40, "Functional annotation", '#F59E0B', "Gives each gene a name and role.", "BLAST, HMMER and InterPro searches; assign GO terms.", "Gene matched to a kinase family in Pfam.", "Function is transferred by homology."),
      node('n3', 50, 202, 220, 40, "Comparative genomics", '#10B981', "Compares genomes of related species.", "Whole genome alignment shows synteny and rearrangements.", "Human and mouse share most gene order blocks.", "Look for orthologs and paralogs."),
      node('n4', 50, 266, 220, 40, "Quality and release", '#8B5CF6', "Checks and publishes the annotation.", "BUSCO completeness, GFF3 file, genome browser.", "Ensembl or NCBI release.", "Annotation is updated over time."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Repeat masking", text: "Hides repeats and transposons from the gene finder. Run RepeatMasker with a repeat library.", highlight: ['n0'] },
      { title: "Gene prediction", text: "Finds exons, introns and gene boundaries. Ab initio models plus aligned RNA-seq and protein evidence.", highlight: ['n1'] },
      { title: "Functional annotation", text: "Gives each gene a name and role. BLAST, HMMER and InterPro searches; assign GO terms.", highlight: ['n2'] },
      { title: "Comparative genomics", text: "Compares genomes of related species. Whole genome alignment shows synteny and rearrangements.", highlight: ['n3'] },
      { title: "Quality and release", text: "Checks and publishes the annotation. BUSCO completeness, GFF3 file, genome browser.", highlight: ['n4'] },
    ],
  },
};
