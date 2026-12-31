import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gp-transcriptomics",
  title: "Transcriptomics: ESTs, SAGE and Microarrays",
  summary: "How the set of RNAs in a cell is read by cDNA tags, SAGE and DNA chips.",
  what: "The transcriptome is the full set of RNA transcripts made by a cell, tissue or organism at one time and under one condition. Unlike the genome, which is almost the same in every cell, the transcriptome changes with tissue, stage, stress and disease, so it shows which genes are active. An expressed sequence tag (EST) is a short, single-pass sequence of 200 to 800 bases read from one end of a cDNA clone. ESTs were first made in large numbers from human brain cDNA in 1991 and are kept in the dbEST database; they help to find genes, mark exons and design array probes. Serial analysis of gene expression (SAGE) cuts each cDNA with an anchoring enzyme (NlaIII) and a tagging enzyme (BsmFI) to release one short tag of about 10 bases from every transcript. Tags are joined into long chains and sequenced, and the number of times a tag is seen shows how abundant that mRNA is. A DNA microarray is a glass slide with thousands of spots, each spot holding a known DNA probe (cDNA or a synthesised oligonucleotide). Sample RNA is turned into labelled cDNA, hybridised to the slide, washed and scanned, and the signal at each spot is proportional to the amount of matching transcript. In the two-colour method, test and control cDNA are labelled with Cy5 (red) and Cy3 (green) and mixed; the ratio test/control is usually given as log2, so a ratio of 4 is log2 = 2 and a ratio of 0.25 is log2 = -2. Arrays need a known sequence, give relative (not absolute) levels and have background noise, which is why RNA-seq has largely replaced them.",
  why: "Transcriptomics shows which genes are switched on, so it links the genome to cell behaviour and disease.",
  history: [
    {"year":"1991","event":"Adams, Venter and colleagues publish about 600 human brain ESTs and show that partial cDNA reads can find genes quickly."},
    {"year":"1995","event":"Schena, Brown and colleagues print a cDNA microarray, and Velculescu and colleagues describe SAGE."},
    {"year":"1996","event":"Lockhart and colleagues report high-density oligonucleotide arrays, the basis of the Affymetrix GeneChip."},
  ],
  now: "ESTs and SAGE are mostly historical, and microarrays are still used for large cheap cohort studies and clinical gene panels, but RNA-seq is now the standard.",
  how: [
    "Extract total RNA from test and control cells and check its quality; isolate mRNA with an oligo-dT step.",
    "Make cDNA by reverse transcription and label it with fluorescent dyes: Cy5 (red) for the test and Cy3 (green) for the control.",
    "Mix the two labelled samples and hybridise them to the array, where each cDNA binds its matching probe spot.",
    "Wash off unbound cDNA and scan the slide with a laser at two wavelengths to get a red and a green image.",
    "Compute the ratio red/green for each spot and normalise it. Example: red 800 and green 200 gives ratio 4 and log2 = 2, meaning 4-fold up in the test; a spot with ratio 0.25 has log2 = -2, meaning 4-fold down.",
    "Interpret colours: red means up in the test, green means down, yellow means no change; then cluster genes with similar patterns.",
  ],
  production: [
    {"title":"Gene discovery","text":"ESTs revealed new genes and exons and were used to mark transcribed regions of the human genome."},
    {"title":"Cancer classification","text":"Expression arrays separate tumour subtypes and predict outcome, for example the breast cancer panels used in clinics."},
    {"title":"Drug and stress response","text":"Arrays and SAGE compare treated and untreated cells to find genes that respond to a drug or stress."},
  ],
  keyPoints: [
    "EST is a short single-pass cDNA read of 200 to 800 bases; it marks an expressed gene.",
    "SAGE uses a short tag per transcript, and the tag count equals the mRNA level; it needs no prior sequence knowledge.",
    "A microarray needs known probe sequences and gives relative levels; Cy3 is green and Cy5 is red.",
    "Log2 ratio of 2 means 4-fold up and -2 means 4-fold down; yellow spot means no change.",
    "Limits of arrays are cross-hybridisation, limited dynamic range and no new transcripts.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Isolate RNA", '#3B82F6', "Total RNA is taken from test and control samples.", "Check quality, then enrich mRNA with oligo-dT.", "Tumour versus normal tissue.", "Say why RNA quality matters."),
      node('n1', 50, 74, 220, 40, "Label cDNA", '#EF4444', "Reverse transcription makes cDNA with a dye in it.", "Test gets Cy5 (red) and control gets Cy3 (green).", "Dye swap repeats guard against dye bias.", "Name the dyes and their colours."),
      node('n2', 50, 138, 220, 40, "Hybridise to array", '#F59E0B', "Labelled cDNA binds matching probes on the slide.", "Mix both samples, incubate, wash off unbound cDNA.", "Spots hold cDNA or 25-mer oligo probes.", "Probes must be of known sequence."),
      node('n3', 50, 202, 220, 40, "Scan the slide", '#10B981', "A laser excites each dye and a detector records the light.", "Two images (red and green) are made and overlaid.", "Each spot gets a red and a green value.", "Signal is proportional to transcript amount."),
      node('n4', 50, 266, 220, 40, "Analyse the ratio", '#8B5CF6', "Ratio red/green is normalised and converted to log2.", "Cluster genes that behave alike.", "Ratio 4 is log2 = 2; ratio 0.25 is -2.", "Red up, green down, yellow no change."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Isolate RNA", text: "Total RNA is taken from test and control samples. Check quality, then enrich mRNA with oligo-dT.", highlight: ['n0'] },
      { title: "Label cDNA", text: "Reverse transcription makes cDNA with a dye in it. Test gets Cy5 (red) and control gets Cy3 (green).", highlight: ['n1'] },
      { title: "Hybridise to array", text: "Labelled cDNA binds matching probes on the slide. Mix both samples, incubate, wash off unbound cDNA.", highlight: ['n2'] },
      { title: "Scan the slide", text: "A laser excites each dye and a detector records the light. Two images (red and green) are made and overlaid.", highlight: ['n3'] },
      { title: "Analyse the ratio", text: "Ratio red/green is normalised and converted to log2. Cluster genes that behave alike.", highlight: ['n4'] },
    ],
  },
};
