import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-genome",
  title: "Genome Organization",
  summary: "How genetic material is arranged in prokaryotes and eukaryotes.",
  what: "A genome is the complete set of genetic information of an organism, including its genes and the DNA between them. Genome organization describes how this DNA is arranged and packed. Prokaryotes usually have one circular chromosome with little spare DNA and often carry plasmids. Eukaryotes have several linear chromosomes packed with histones, and much of their DNA does not code for protein.",
  why: "The arrangement affects how genes are switched on and how they are cloned and sequenced.",
  history: [
    {"year":"1977","event":"The first complete DNA genome, of virus phi X174, is sequenced; split genes are also found."},
    {"year":"1995","event":"The first genome of a free-living organism, Haemophilus influenzae, is published."},
    {"year":"2001","event":"Draft human genome sequences are published."},
  ],
  now: "Genome sequencing guides medicine, outbreak tracking and crop breeding.",
  how: [
    "Bacterial DNA is supercoiled in the nucleoid.",
    "Related bacterial genes are often grouped in operons.",
    "Eukaryotic DNA forms nucleosomes: about 147 base pairs around a histone octamer.",
    "Eukaryotic genes often contain exons and introns.",
    "Repetitive DNA includes satellites and transposable elements.",
  ],
  production: [
    {"title":"Plasmid vectors","text":"Bacterial plasmids carry cloned genes."},
    {"title":"DNA profiling","text":"Short tandem repeats identify people."},
    {"title":"Personal medicine","text":"Genome data helps choose treatments."},
  ],
  keyPoints: [
    "The C-value paradox: genome size does not match organism complexity.",
    "Human genome: about 3.1 billion base pairs per haploid set.",
    "About 1 to 2 percent of human DNA codes for protein.",
  ],
  diagram: {
    width: 320,
    height: 200,
    nodes: [
      node('n0', 20, 20, 130, 60, "Prokaryote", '#3B82F6', "Compact genome.", "One circular chromosome, few introns.", "E. coli, about 4.6 million bp.", "Operons are common."),
      node('n1', 170, 20, 130, 60, "Eukaryote", '#EF4444', "Large genome.", "Linear chromosomes in a nucleus.", "Humans, 23 pairs.", "Introns and repeats."),
      node('n2', 20, 110, 130, 60, "Plasmid", '#F59E0B', "Small extra DNA.", "Replicates on its own.", "Antibiotic resistance genes.", "Used as vectors."),
      node('n3', 170, 110, 130, 60, "Nucleosome", '#10B981', "Unit of chromatin.", "DNA wraps an octamer of H2A, H2B, H3 and H4.", "Beads on a string.", "H1 binds the linker."),
    ],
    edges: [],
    steps: [
      { title: "Prokaryote", text: "Compact genome. One circular chromosome, few introns.", highlight: ['n0'] },
      { title: "Eukaryote", text: "Large genome. Linear chromosomes in a nucleus.", highlight: ['n1'] },
      { title: "Plasmid", text: "Small extra DNA. Replicates on its own.", highlight: ['n2'] },
      { title: "Nucleosome", text: "Unit of chromatin. DNA wraps an octamer of H2A, H2B, H3 and H4.", highlight: ['n3'] },
    ],
  },
};
