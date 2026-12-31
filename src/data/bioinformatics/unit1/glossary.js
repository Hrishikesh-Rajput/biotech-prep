export default [
  { term: "Accession number", aliases: ["accession"], def: "A permanent unique identifier given to a database record, followed by a version number after a dot when the sequence changes." },
  { term: "INSDC", aliases: [], def: "The International Nucleotide Sequence Database Collaboration of GenBank, ENA/EMBL and DDBJ, which exchange data daily." },
  { term: "RefSeq", aliases: ["reference sequence"], def: "A curated, non-redundant NCBI collection of reference sequences with prefixes such as NM_ and NP_." },
  { term: "Primary database", aliases: [], def: "A database that stores raw experimental data as submitted by researchers." },
  { term: "Secondary database", aliases: ["derived database"], def: "A database built from primary data by curation or analysis, such as Pfam or RefSeq." },
  { term: "Swiss-Prot", aliases: [], def: "The manually reviewed, non-redundant part of UniProt." },
  { term: "Phred score", aliases: ["Phred quality score"], def: "A quality value Q = -10 log10 P that gives the chance that a base call is wrong." },
  { term: "FASTQ", aliases: [], def: "A text format with four lines per read that stores the sequence together with its quality scores." },
  { term: "Entrez", aliases: [], def: "The NCBI search system that searches and links many databases at once." },
  { term: "E-utilities", aliases: ["Entrez Programming Utilities"], def: "NCBI programs such as esearch and efetch that let scripts search and download records." },
];
