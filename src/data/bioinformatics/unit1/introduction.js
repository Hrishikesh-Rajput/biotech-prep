import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bi-introduction",
  title: "Introduction to Bioinformatics",
  summary: "Using computers and statistics to store, analyse and interpret biological data.",
  what: "Bioinformatics is the field that uses computer science, mathematics and statistics to collect, store, organise, analyse and interpret biological data, mostly DNA, RNA and protein sequences and structures. Its scope covers building databases, comparing sequences, finding genes, predicting protein structure, studying evolution, and designing drugs. Computational biology is a close term and often means developing models and algorithms, while bioinformatics stresses managing and applying the data. The field grew because sequencing produced more data than people could read by hand. The central dogma gives the data types: DNA is transcribed to RNA, and RNA is translated to protein, so bioinformatics works at the DNA level (genomics), RNA level (transcriptomics) and protein level (proteomics). Early landmarks are the protein sequence collection of Margaret Dayhoff, the first alignment algorithm of Needleman and Wunsch, and the first public sequence databases of the 1980s. Data keeps growing very fast, roughly doubling every year or two in the early database years, so storage, search speed and good annotation are constant challenges. Bioinformatics tools are mostly free web servers and databases, which makes them easy for any student to use.",
  why: "It turns huge raw sequence data into knowledge about genes, disease and evolution that cannot be got by experiment alone.",
  history: [
    {"year":"1965","event":"Margaret Dayhoff publishes the Atlas of Protein Sequence and Structure, the first collection of protein sequences."},
    {"year":"1970","event":"Needleman and Wunsch publish the first dynamic programming method to align two sequences."},
    {"year":"1982","event":"GenBank starts as a public repository of DNA sequences (the EMBL Data Library began in 1980)."},
  ],
  now: "Next generation sequencing, AI structure prediction and cloud computing make bioinformatics a part of almost every biology project.",
  how: [
    "Step 1: biological data are produced by experiments such as sequencing, mass spectrometry or X-ray crystallography.",
    "Step 2: the data are deposited in public databases with a unique accession number and annotation.",
    "Step 3: researchers retrieve data and compare them using alignment, BLAST, gene finding or structure tools.",
    "Step 4: results are interpreted with statistics, for example an E-value, and visualised as trees, plots or 3D models.",
    "Step 5: new predictions are tested in the laboratory and the new data go back into the databases.",
  ],
  production: [
    {"title":"Medicine","text":"Finding disease genes, variants and drug targets, and designing drugs by computer."},
    {"title":"Agriculture","text":"Identifying useful genes and markers to breed better crops and animals."},
    {"title":"Evolution and ecology","text":"Building family trees of species and identifying organisms from DNA barcodes."},
  ],
  keyPoints: [
    "Bioinformatics = biology + computer science + statistics; scope includes databases, sequence analysis, structure prediction, genomics and drug design.",
    "Central dogma (Crick, 1958): DNA to RNA to protein; each level gives its own type of data and databases.",
    "Dayhoff (1965) made the first protein sequence collection; Needleman and Wunsch (1970) gave the first alignment algorithm; GenBank started in 1982 (EMBL Data Library in 1980).",
    "Sequence data grew exponentially, which led to the need for databases, search tools and the Internet-based sharing of data.",
    "Human genome project: draft published in 2001, finished in 2003, about 3 billion base pairs.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Data generation", '#3B82F6', "Sequencing, structure and expression experiments.", "Machines produce reads, spectra or coordinates.", "Sanger sequencing, NGS, X-ray crystallography.", "Name the main data types."),
      node('n1', 50, 74, 220, 40, "Storage", '#EF4444', "Public databases hold the data.", "Each record gets an accession number.", "GenBank, UniProt, PDB.", "Know one database per data type."),
      node('n2', 50, 138, 220, 40, "Analysis", '#F59E0B', "Software compares and interprets data.", "Alignment, BLAST, gene prediction.", "BLAST finds similar sequences.", "Link tool to question."),
      node('n3', 50, 202, 220, 40, "Interpretation", '#10B981', "Statistics and visualisation give meaning.", "E-value, trees, 3D models.", "Phylogenetic tree of species.", "Mention validation."),
      node('n4', 50, 266, 220, 40, "Application", '#8B5CF6', "Results guide experiments.", "Targets, markers, drug leads.", "A new drug target.", "New data return to the databases."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Data generation", text: "Sequencing, structure and expression experiments. Machines produce reads, spectra or coordinates.", highlight: ['n0'] },
      { title: "Storage", text: "Public databases hold the data. Each record gets an accession number.", highlight: ['n1'] },
      { title: "Analysis", text: "Software compares and interprets data. Alignment, BLAST, gene prediction.", highlight: ['n2'] },
      { title: "Interpretation", text: "Statistics and visualisation give meaning. E-value, trees, 3D models.", highlight: ['n3'] },
      { title: "Application", text: "Results guide experiments. Targets, markers, drug leads.", highlight: ['n4'] },
    ],
  },
};
