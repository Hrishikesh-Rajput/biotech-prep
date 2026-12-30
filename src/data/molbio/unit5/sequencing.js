import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-sequencing",
  title: "DNA Sequencing",
  summary: "Reading the order of bases.",
  what: "DNA sequencing is finding the exact order of the bases A, T, G and C in a DNA molecule. The classic Sanger method uses chain-terminating nucleotides. Newer methods read millions of fragments at once or read single long molecules. Computers then assemble the reads and compare them with known sequences.",
  why: "Sequencing underlies diagnosis, outbreak tracking and genome research.",
  history: [
    {"year":"1977","event":"Sanger's group and Maxam and Gilbert publish sequencing methods."},
    {"year":"1987","event":"Automated fluorescent sequencers become available."},
    {"year":"2005","event":"High-throughput next-generation sequencing platforms appear."},
  ],
  now: "Used in cancer testing, rare disease diagnosis and pathogen surveillance.",
  how: [
    "In Sanger sequencing a dideoxynucleotide lacks the 3' OH and stops the chain.",
    "Fragments of all lengths are separated by capillary electrophoresis.",
    "Each of the four terminators carries a different colour.",
    "Sequencing by synthesis records each base as it is added.",
    "Nanopore sequencing reads current changes as DNA passes a pore.",
  ],
  production: [
    {"title":"Clinical testing","text":"Gene variants guide treatment."},
    {"title":"Virus tracking","text":"Variants are identified quickly."},
    {"title":"Crop breeding","text":"Useful genes are located."},
  ],
  keyPoints: [
    "Sanger is still used to confirm single genes.",
    "ddNTPs cause chain termination.",
    "Short reads are accurate; long reads help with repeats.",
  ],
  diagram: {
    width: 320,
    height: 252,
    nodes: [
      node('n0', 50, 10, 220, 40, "Template", '#3B82F6', "DNA to be read.", "Prepared and often amplified.", "A PCR product.", "Needs a primer."),
      node('n1', 50, 74, 220, 40, "Synthesis", '#EF4444', "Copies are made.", "Some chains stop at ddNTPs.", "Fluorescent terminators.", "No 3' OH."),
      node('n2', 50, 138, 220, 40, "Separation", '#F59E0B', "Sorted by length.", "Capillary gel to one-base resolution.", "Coloured peaks.", "Shortest comes first."),
      node('n3', 50, 202, 220, 40, "Read", '#10B981', "Sequence is called.", "Software reads the colours.", "A chromatogram.", "Read 5' to 3'."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }],
    steps: [
      { title: "Template", text: "DNA to be read. Prepared and often amplified.", highlight: ['n0'] },
      { title: "Synthesis", text: "Copies are made. Some chains stop at ddNTPs.", highlight: ['n1'] },
      { title: "Separation", text: "Sorted by length. Capillary gel to one-base resolution.", highlight: ['n2'] },
      { title: "Read", text: "Sequence is called. Software reads the colours.", highlight: ['n3'] },
    ],
  },
};
