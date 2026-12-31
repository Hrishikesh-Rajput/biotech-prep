import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bi-data-retrieval",
  title: "Data Retrieval: Entrez, SRS and ExPASy",
  summary: "Searching databases with Entrez, SRS and ExPASy using keywords, field tags and Boolean operators.",
  what: "Data retrieval means finding the exact records you need in the large databases. Entrez is the integrated search system of NCBI that searches many linked databases at once, such as PubMed, Nucleotide, Protein, Gene, Structure and Taxonomy, and shows related records through links. SRS, the Sequence Retrieval System, was developed at EMBL by Etzold and colleagues in the 1990s to search and link many flat file databases through one interface, and it has been mostly replaced by newer web tools. ExPASy is the web portal of the Swiss Institute of Bioinformatics (SIB) which gives access to UniProt, PROSITE, SWISS-MODEL and tools such as ProtParam and Translate. Searches work with search syntax: you type keywords, use Boolean operators AND, OR, NOT, put exact phrases in quotes, use the wildcard star, and restrict a term to a field with a tag such as human[Organism] or BRCA1[Gene] in Entrez, or gene:BRCA1 AND organism_id:9606 in UniProt. A direct search with an accession number takes you straight to the record. Programs can also use the Entrez Programming Utilities (E-utilities) such as esearch, efetch and elink, or libraries like Biopython.",
  why: "Good search strategy finds the right record quickly instead of thousands of irrelevant ones.",
  history: [
    {"year":"1991","event":"NCBI builds Entrez to link sequence and literature databases."},
    {"year":"1993","event":"The ExPASy server goes online from Switzerland as an early biology web server."},
    {"year":"1997","event":"NCBI makes PubMed freely available on the web."},
  ],
  now: "Entrez, UniProt and EBI Search are used daily, and scripts using E-utilities download thousands of records automatically.",
  how: [
    "Decide what you want: a sequence, a gene, a protein or an article.",
    "Pick the database in Entrez, such as Nucleotide or Protein, or open UniProt or ExPASy.",
    "Build the query with keywords, Boolean operators and field tags, for example BRCA1[Gene] AND human[Organism] NOT mRNA.",
    "Use the filters on the results page and check the summary; open the best record, or use links to related databases.",
    "Download the record in a format such as FASTA or GenBank, or send it to BLAST.",
    "For many records use E-utilities: esearch returns record IDs for a query, efetch downloads the records in the chosen format, elink finds linked records, esummary gives short summaries.",
  ],
  production: [
    {"title":"Gene studies","text":"Retrieve all known sequences of a gene from different species for comparison."},
    {"title":"Literature work","text":"Link a sequence record directly to the PubMed articles that describe it."},
    {"title":"Automation","text":"Scripts use E-utilities to download many records for large analyses."},
  ],
  keyPoints: [
    "Entrez is the NCBI cross-database search system; it covers PubMed, Nucleotide, Protein, Gene, Structure and others.",
    "SRS was the EMBL system for searching and linking many databases; ExPASy is the SIB portal for UniProt, PROSITE and protein tools.",
    "Search syntax: Boolean operators AND, OR, NOT; quotation marks for phrases; wildcard star; field tags like [Organism], [Gene], [Author].",
    "E-utilities: esearch finds IDs, efetch downloads records, elink gives links, esummary gives summaries.",
    "An accession number gives the most direct and accurate retrieval of a record.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Define the need", '#3B82F6', "What data and which organism.", "Write keywords first.", "Human BRCA1 mRNA.", "Decide database type."),
      node('n1', 50, 74, 220, 40, "Choose database", '#EF4444', "Nucleotide, Protein, Gene.", "Select in Entrez or open UniProt.", "Protein for P53.", "Match database to question."),
      node('n2', 50, 138, 220, 40, "Build query", '#F59E0B', "Keywords and tags.", "AND, OR, NOT, quotes, tags.", "BRCA1[Gene] AND human[Organism].", "Know Boolean logic."),
      node('n3', 50, 202, 220, 40, "Filter results", '#10B981', "Narrow the hit list.", "Use filters and summary.", "Choose RefSeq only.", "Reviewed gives better quality."),
      node('n4', 50, 266, 220, 40, "Open record", '#8B5CF6', "Read the entry.", "Check accession and features.", "NM_007294.", "Note the version number."),
      node('n5', 50, 330, 220, 40, "Download or link", '#3B82F6', "Save or move on.", "FASTA or GenBank format; links to BLAST.", "Send to BLAST.", "Mention E-utilities."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Define the need", text: "What data and which organism. Write keywords first.", highlight: ['n0'] },
      { title: "Choose database", text: "Nucleotide, Protein, Gene. Select in Entrez or open UniProt.", highlight: ['n1'] },
      { title: "Build query", text: "Keywords and tags. AND, OR, NOT, quotes, tags.", highlight: ['n2'] },
      { title: "Filter results", text: "Narrow the hit list. Use filters and summary.", highlight: ['n3'] },
      { title: "Open record", text: "Read the entry. Check accession and features.", highlight: ['n4'] },
      { title: "Download or link", text: "Save or move on. FASTA or GenBank format; links to BLAST.", highlight: ['n5'] },
    ],
  },
};
