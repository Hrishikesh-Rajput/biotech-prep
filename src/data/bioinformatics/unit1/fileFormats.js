import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bi-file-formats",
  title: "Biological File Formats",
  summary: "FASTA, GenBank, PDB and FASTQ formats store sequences, annotation, structures and reads.",
  what: "Biological data are stored in plain text formats so that programs can read them. FASTA is the simplest: a header line starting with the greater-than sign gives the name and description, and the next lines give the sequence in one letter codes, for example a protein or DNA. It is the format taken by BLAST and most alignment tools. The GenBank flat file is a rich record with fields such as LOCUS, DEFINITION, ACCESSION, VERSION, SOURCE, REFERENCE, FEATURES (genes, CDS, exons with positions) and ORIGIN (the sequence), ending with a double slash. The EMBL format is similar but uses two letter line codes such as ID, AC, FT and SQ. The PDB format holds a structure: HEADER, TITLE, REMARK, SEQRES, HELIX, SHEET lines, then ATOM lines giving atom number, atom name, residue name, chain, residue number and x, y, z coordinates in angstroms, then END. The newer mmCIF format has replaced it as the main archive format for large structures. FASTQ stores raw sequencing reads: each read takes four lines, an at-sign identifier line, the sequence, a plus sign line, and a quality line with one character per base. The quality is the Phred score Q = -10 log10 P, where P is the chance the base call is wrong. Other formats are SAM and BAM for alignments, GFF for annotation and VCF for variants.",
  why: "Using the correct format is needed for programs to read data, and each format is designed for its own kind of information.",
  history: [
    {"year":"1977","event":"Sanger sequencing is introduced, creating the need to store sequence data."},
    {"year":"1988","event":"Pearson and Lipman publish the FASTA program, whose simple text format became a standard."},
  ],
  now: "FASTQ, SAM/BAM and VCF files are the daily working formats of next generation sequencing pipelines.",
  how: [
    "FASTA: first line starts with the sign > followed by an identifier; the sequence follows in one or more lines.",
    "GenBank: read the header fields, then FEATURES for gene positions, then ORIGIN for the sequence; // marks the end.",
    "PDB: find the ATOM lines and read the x, y, z columns; the chain letter and residue number tell which residue each atom belongs to.",
    "FASTQ: read four lines per read: identifier starting with @, sequence, a + line, and quality characters.",
    "Phred worked example: a base with Q = 30 has error probability P = 10^(-30/10) = 10^-3 = 0.001, so the call is 99.9 percent accurate; Q = 20 means 1 error in 100, 99 percent accurate.",
    "Convert quality letters with Phred+33: the character I has ASCII 73, so Q = 73 - 33 = 40.",
  ],
  production: [
    {"title":"Database search","text":"FASTA files are the input for BLAST and multiple alignment programs."},
    {"title":"Genome projects","text":"FASTQ reads are checked for quality, trimmed and then assembled or mapped."},
    {"title":"Structure viewing","text":"PDB files are opened in viewers such as PyMOL and Jmol to see atoms and bonds."},
  ],
  keyPoints: [
    "FASTA: line 1 starts with > (header), next lines give the sequence; no quality or annotation.",
    "GenBank flat file sections: LOCUS, DEFINITION, ACCESSION, VERSION, SOURCE, REFERENCE, FEATURES, ORIGIN and // at the end.",
    "PDB file: ATOM and HETATM lines hold atom coordinates (x, y, z in angstroms), plus HELIX, SHEET and SEQRES records.",
    "FASTQ: 4 lines per read (@id, sequence, +, quality); Phred Q = -10 log10 P; Q30 = 0.1 percent error.",
    "SAM and BAM store alignments, GFF stores annotation, VCF stores variants, mmCIF is the newer structure format.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "FASTA", '#3B82F6', "Header with > then sequence.", "Plain text, one letter codes.", ">P69905 followed by a protein name.", "Input for BLAST."),
      node('n1', 170, 20, 130, 60, "GenBank", '#EF4444', "Annotated flat file.", "LOCUS to ORIGIN.", "Features give CDS positions.", "Ends with //."),
      node('n2', 20, 110, 130, 60, "PDB", '#F59E0B', "3D structure file.", "ATOM lines with x, y, z.", "ATOM 1 N MET A 1.", "Read chain and residue."),
      node('n3', 170, 110, 130, 60, "FASTQ", '#10B981', "Reads with quality.", "Four lines per read.", "@read1 / ACGT / + / IIII.", "Q = -10 log P."),
      node('n4', 20, 200, 130, 60, "SAM / BAM", '#8B5CF6', "Aligned reads.", "Text and binary forms.", "Read mapped to genome.", "BAM is compressed SAM."),
      node('n5', 170, 200, 130, 60, "GFF / VCF", '#3B82F6', "Annotation and variants.", "Tab separated columns.", "Gene start and end; SNP list.", "Used in genomics."),
    ],
    edges: [],
    steps: [
      { title: "FASTA", text: "Header with > then sequence. Plain text, one letter codes.", highlight: ['n0'] },
      { title: "GenBank", text: "Annotated flat file. LOCUS to ORIGIN.", highlight: ['n1'] },
      { title: "PDB", text: "3D structure file. ATOM lines with x, y, z.", highlight: ['n2'] },
      { title: "FASTQ", text: "Reads with quality. Four lines per read.", highlight: ['n3'] },
      { title: "SAM / BAM", text: "Aligned reads. Text and binary forms.", highlight: ['n4'] },
      { title: "GFF / VCF", text: "Annotation and variants. Tab separated columns.", highlight: ['n5'] },
    ],
  },
};
