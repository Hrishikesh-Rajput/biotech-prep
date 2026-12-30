import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mc-industrial",
  title: "Industrial Microbiology",
  summary: "Making products with microbes.",
  what: "Industrial microbiology uses microorganisms to make useful products on a large scale. The microbes grow in vessels called fermenters or bioreactors under controlled conditions. Work before growth is called upstream processing and recovery of the product is downstream processing. Good strains are selected or engineered for high yield.",
  why: "Antibiotics, enzymes, vitamins and many chemicals come from microbes.",
  history: [
    {"year":"1916","event":"Acetone-butanol fermentation is scaled up."},
    {"year":"1943","event":"Large-scale submerged penicillin production begins."},
    {"year":"1982","event":"Human insulin from engineered bacteria is approved."},
  ],
  now: "Microbes make medicines, enzymes, amino acids and biofuels.",
  how: [
    "Screen and improve a strain.",
    "Prepare sterile medium.",
    "Grow the inoculum in stages.",
    "Ferment with control of temperature, pH and oxygen.",
    "Separate and purify the product.",
  ],
  production: [
    {"title":"Antibiotics","text":"Penicillium rubens (formerly P. chrysogenum)."},
    {"title":"Amino acids","text":"Corynebacterium glutamicum makes glutamate."},
    {"title":"Enzymes","text":"Bacillus and Aspergillus supply proteases and amylases."},
  ],
  keyPoints: [
    "Primary metabolites form during growth.",
    "Secondary metabolites form later.",
    "Batch, fed-batch and continuous are the main modes.",
  ],
  diagram: {
    width: 320,
    height: 252,
    nodes: [
      node('n0', 50, 10, 220, 40, "Strain", '#3B82F6', "The producer.", "Screening and improvement.", "High-yield Penicillium.", "Kept as stock."),
      node('n1', 50, 74, 220, 40, "Upstream", '#EF4444', "Preparation.", "Medium, sterilisation, inoculum.", "Corn steep liquor.", "Before fermentation."),
      node('n2', 50, 138, 220, 40, "Fermenter", '#F59E0B', "Production.", "Stirring, air and control.", "Stirred tank.", "Aseptic."),
      node('n3', 50, 202, 220, 40, "Downstream", '#10B981', "Recovery.", "Filter, extract, purify.", "Crystal penicillin.", "Often costly."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }],
    steps: [
      { title: "Strain", text: "The producer. Screening and improvement.", highlight: ['n0'] },
      { title: "Upstream", text: "Preparation. Medium, sterilisation, inoculum.", highlight: ['n1'] },
      { title: "Fermenter", text: "Production. Stirring, air and control.", highlight: ['n2'] },
      { title: "Downstream", text: "Recovery. Filter, extract, purify.", highlight: ['n3'] },
    ],
  },
};
