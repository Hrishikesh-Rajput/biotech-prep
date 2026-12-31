// Study tips and mnemonics for Unit 1.
export default {
  'bi-introduction': {
    tips: [
      "Make a timeline with five dates: 1965 Dayhoff, 1970 Needleman-Wunsch, 1982 GenBank, 1990 BLAST, 2003 genome completed.",
      "Remember the data levels as DNA gives genomics, RNA gives transcriptomics, protein gives proteomics.",
      "In a short answer define the field first, then list scope in three or four words.",
    ],
    mnemonics: [
      {"text":"DAGBS: Data, Algorithms, Genes, Biology, Statistics","meaning":"The ingredients of bioinformatics."},
    ],
  },
  'bi-sequence-databases': {
    tips: [
      "Remember the three letters G, E, D for GenBank, EMBL, DDBJ and the country: USA, Europe, Japan.",
      "Write the difference primary versus secondary in two columns: raw and redundant against curated and non-redundant.",
      "Practise reading an accession: AF123456.2 means prefix AF, number 123456, version 2.",
    ],
    mnemonics: [
      {"text":"GED: GenBank, EMBL, DDBJ","meaning":"The three INSDC partners."},
    ],
  },
  'bi-protein-structure-databases': {
    tips: [
      "Draw a map with the question in the centre and the database name for each branch.",
      "Learn one example ID for each database; examiners like examples.",
      "Remember reviewed means Swiss-Prot and unreviewed means TrEMBL.",
    ],
    mnemonics: [
      {"text":"UPPK: UniProt, PDB, Pfam, KEGG","meaning":"Sequence, structure, family, pathway."},
    ],
  },
  'bi-file-formats': {
    tips: [
      "Make a table of the format name, first character or word, and the data type.",
      "Remember FASTQ as FASTA plus Quality; it has four lines per read.",
      "Practise the Phred conversion: Q10 is 10 percent error, Q20 is 1 percent, Q30 is 0.1 percent.",
    ],
    mnemonics: [
      {"text":"FGPQ: FASTA, GenBank, PDB, FASTQ","meaning":"Sequence, record, structure, reads."},
    ],
  },
  'bi-data-retrieval': {
    tips: [
      "Practise three queries with the same term using AND, OR and NOT and see how the count changes.",
      "Remember AND narrows the result, OR widens it, NOT removes unwanted records.",
      "Draw the retrieval workflow as a flow chart with query, filter, record and download.",
    ],
    mnemonics: [
      {"text":"SEE: Search, Examine, Export","meaning":"The retrieval steps."},
    ],
  },
};
