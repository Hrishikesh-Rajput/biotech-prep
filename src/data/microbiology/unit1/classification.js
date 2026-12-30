import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mc-classification",
  title: "Classification of Microorganisms",
  summary: "Sorting microbes into groups.",
  what: "Classification is the arrangement of organisms into groups based on shared features and ancestry. Microbes are placed among Bacteria, Archaea and Eukarya, while viruses are classed separately because they are not cells. Older schemes used shape, staining and metabolism. Modern schemes rely heavily on ribosomal RNA gene sequences.",
  why: "Correct identification guides treatment and research.",
  history: [
    {"year":"1866","event":"Ernst Haeckel proposes the kingdom Protista."},
    {"year":"1969","event":"Robert Whittaker proposes five kingdoms."},
    {"year":"1977","event":"Carl Woese recognises archaea using rRNA; the three domains are named in 1990."},
  ],
  now: "16S rRNA gene sequencing and whole genomes identify bacteria.",
  how: [
    "Observe shape and arrangement.",
    "Apply Gram and other stains.",
    "Test nutrition and enzymes.",
    "Compare rRNA gene sequences.",
    "Name by genus and species in binomial form.",
  ],
  production: [
    {"title":"Clinical labs","text":"Pathogens are identified to choose drugs."},
    {"title":"Industry","text":"Useful strains are deposited in culture collections."},
    {"title":"Ecology","text":"Unculturable microbes are detected from DNA."},
  ],
  keyPoints: [
    "Three domains: Bacteria, Archaea, Eukarya.",
    "Bergey's manual is the standard reference for bacteria.",
    "Archaea lack peptidoglycan.",
  ],
  diagram: {
    width: 320,
    height: 200,
    nodes: [
      node('n0', 20, 20, 130, 60, "Bacteria", '#3B82F6', "Prokaryotes.", "Peptidoglycan walls in most.", "E. coli.", "Ester linked lipids."),
      node('n1', 170, 20, 130, 60, "Archaea", '#EF4444', "Prokaryotes.", "Ether linked lipids.", "Methanogens.", "No peptidoglycan."),
      node('n2', 20, 110, 130, 60, "Eukarya", '#F59E0B', "Nucleated cells.", "Membrane bound organelles.", "Yeast, protozoa.", "80S ribosomes."),
      node('n3', 170, 110, 130, 60, "Viruses", '#10B981', "Not cells.", "Need a host to multiply.", "Bacteriophage.", "DNA or RNA."),
    ],
    edges: [],
    steps: [
      { title: "Bacteria", text: "Prokaryotes. Peptidoglycan walls in most.", highlight: ['n0'] },
      { title: "Archaea", text: "Prokaryotes. Ether linked lipids.", highlight: ['n1'] },
      { title: "Eukarya", text: "Nucleated cells. Membrane bound organelles.", highlight: ['n2'] },
      { title: "Viruses", text: "Not cells. Need a host to multiply.", highlight: ['n3'] },
    ],
  },
};
