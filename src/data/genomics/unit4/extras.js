// Study tips and mnemonics for Unit 4.
export default {
  'gp-multi-omics': {
    tips: [
      "Draw a ladder of layers from genome at the top to phenotype at the bottom and write the tool beside each.",
      "Keep a pair of lines: NMR is reproducible but less sensitive; MS is sensitive but needs standards.",
      "Remember that one layer never tells the whole story; give the mRNA versus protein example.",
    ],
    mnemonics: [
      {"text":"G-E-T-P-M-P","meaning":"Genome, Epigenome, Transcriptome, Proteome, Metabolome, Phenome."},
    ],
  },
  'gp-network-analysis': {
    tips: [
      "Practise drawing a small graph and calculating its average degree by counting 2E over N.",
      "Draw a hub with many spokes and a scale-free degree plot beside it.",
      "Learn two motifs by name with one function each: negative autoregulation speeds the response and the feed-forward loop filters short signals.",
    ],
    mnemonics: [
      {"text":"NEMO","meaning":"Nodes, Edges, Modules, Observations of hubs."},
    ],
  },
  'gp-pharmacogenomics': {
    tips: [
      "Make a four-row table of gene, drug, effect and action for CYP2D6, CYP2C19, TPMT and HLA-B*57:01.",
      "Split drugs into prodrug and active drug; the same poor metaboliser gives opposite problems.",
      "Draw the flow from sample to dose and write one example beside each step.",
    ],
    mnemonics: [
      {"text":"Dr PPP","meaning":"Diagnostic, Prognostic, Predictive, Pharmacodynamic - the four biomarker types."},
    ],
  },
  'gp-metagenomics-agri': {
    tips: [
      "Write one line each for amplicon and shotgun: what you learn, cost and limit.",
      "Draw the workflow with sample at the top and a use at the bottom, and add the tool beside each step.",
      "Remember the year pairs: 1995 H. influenzae, 1998 term metagenome, 2004 Sargasso Sea.",
    ],
    mnemonics: [
      {"text":"SELF-QTA","meaning":"Sample, Extract, Library, Filter, then Quality-checked Taxonomy and Annotation."},
    ],
  },
  'gp-ethics-data': {
    tips: [
      "Match each database with its data type: sequences, proteins, mass spectra, regulatory elements.",
      "List the four ethical issues and give one safeguard for each.",
      "Draw the data flow from participant to reuse and mark where consent and de-identification happen.",
    ],
    mnemonics: [
      {"text":"FAIR","meaning":"Findable, Accessible, Interoperable, Reusable."},
    ],
  },
};
