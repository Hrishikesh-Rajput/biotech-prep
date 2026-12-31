import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bi-sequence-databases",
  title: "Primary Sequence Databases and Accession Numbers",
  summary: "GenBank, EMBL and DDBJ share nucleotide data and give each record a unique accession.",
  what: "Primary databases hold raw experimental sequence data submitted by researchers, with only basic annotation added by the submitter. The three big nucleotide archives are GenBank at NCBI in the USA, the European Nucleotide Archive (ENA) which grew out of the EMBL Data Library at EMBL-EBI in the UK, and DDBJ, the DNA Data Bank of Japan, at Mishima. Together they form the International Nucleotide Sequence Database Collaboration (INSDC). A researcher submits a sequence to any one of them and it is exchanged daily with the other two, so the three hold the same data. Every record gets an accession number, a stable identifier that never changes even if the record is updated. A GenBank accession is one letter plus five digits (for example U12345) or two letters plus six digits (for example AF123456), and a dot and number after it is the version (U12345.2), which rises when the sequence itself is changed. Secondary or derived databases such as RefSeq are curated from primary data: RefSeq gives non-redundant reference records with prefixes like NM_ for mRNA, NP_ for protein and NC_ for chromosome. Primary databases are redundant because several people may submit the same gene, while secondary databases remove duplicates and add expert annotation.",
  why: "A shared, free archive of every published sequence lets anyone repeat, compare and build on earlier work.",
  history: [
    {"year":"1980","event":"The EMBL Data Library at Heidelberg starts collecting DNA sequences."},
    {"year":"1982","event":"GenBank starts at Los Alamos National Laboratory."},
    {"year":"1992","event":"NCBI takes over the running of GenBank."},
  ],
  now: "INSDC databases are huge public archives, and journals require authors to deposit sequences and quote the accession number.",
  how: [
    "A researcher prepares the sequence and details such as organism, gene and publication.",
    "The sequence is submitted to one INSDC member using web tools such as BankIt or Submission Portal at NCBI, Webin at ENA or SAKURA at DDBJ.",
    "The database checks the record and issues an accession number, which is quoted in the paper.",
    "The three members exchange new and updated records every day, so a record is found in all three.",
    "Curators of secondary databases such as RefSeq pick the best record per gene, remove redundancy and add annotation.",
  ],
  production: [
    {"title":"Publishing","text":"Journals ask for an accession number so readers can find the exact sequence."},
    {"title":"Reference genomes","text":"RefSeq gives standard sequences for gene annotation and variant reporting."},
    {"title":"Data mining","text":"Large collections allow gene discovery and comparison between species."},
  ],
  keyPoints: [
    "INSDC = GenBank (NCBI, USA) + ENA/EMBL (EMBL-EBI, UK) + DDBJ (Japan); they exchange data daily.",
    "Primary databases hold submitted raw data (redundant); secondary databases such as RefSeq are curated and non-redundant.",
    "Accession number is permanent; the version number after the dot changes when the sequence changes.",
    "Old GenBank accession: 1 letter + 5 digits or 2 letters + 6 digits; RefSeq prefixes NM_, NR_, NP_, NC_.",
    "The GI number system was retired by NCBI in 2016 in favour of accession.version.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "GenBank", '#3B82F6', "NCBI, USA.", "Searched with Entrez.", "Record U12345.", "Run by NCBI since 1992."),
      node('n1', 170, 20, 130, 60, "ENA / EMBL", '#EF4444', "EMBL-EBI, UK.", "Searched at the EBI.", "Record in EMBL format.", "Started as EMBL Data Library."),
      node('n2', 20, 110, 130, 60, "DDBJ", '#F59E0B', "Mishima, Japan.", "Submit with SAKURA.", "Same data as others.", "Only one in Asia."),
      node('n3', 170, 110, 130, 60, "Daily exchange", '#10B981', "Records shared among three.", "Automatic mirroring.", "One submission, three copies.", "Called INSDC."),
      node('n4', 20, 200, 130, 60, "Accession", '#8B5CF6', "Unique permanent ID.", "Prefix, digits, version.", "AF123456.1", "Version changes with sequence."),
      node('n5', 170, 200, 130, 60, "RefSeq", '#3B82F6', "Curated reference set.", "Non-redundant records.", "NM_ mRNA, NP_ protein.", "A secondary database."),
    ],
    edges: [],
    steps: [
      { title: "GenBank", text: "NCBI, USA. Searched with Entrez.", highlight: ['n0'] },
      { title: "ENA / EMBL", text: "EMBL-EBI, UK. Searched at the EBI.", highlight: ['n1'] },
      { title: "DDBJ", text: "Mishima, Japan. Submit with SAKURA.", highlight: ['n2'] },
      { title: "Daily exchange", text: "Records shared among three. Automatic mirroring.", highlight: ['n3'] },
      { title: "Accession", text: "Unique permanent ID. Prefix, digits, version.", highlight: ['n4'] },
      { title: "RefSeq", text: "Curated reference set. Non-redundant records.", highlight: ['n5'] },
    ],
  },
};
