import { node } from '../../cellbiology/unit4/node';

export default {
  id: "pt-agrobacterium",
  title: "Agrobacterium, Ti Plasmid, T-DNA Transfer and vir Genes",
  summary: "Nature's gene engineer that moves DNA from bacterium to plant.",
  what: "Agrobacterium tumefaciens is a Gram-negative soil bacterium that causes crown gall, a tumour at the wound site of many dicot plants. It carries a large Ti (tumour-inducing) plasmid of about 200 kb. Two parts of this plasmid matter: the T-DNA (10 to 30 kb), which is copied into the plant, and the vir region (about 35 kb), which holds the virulence genes that do the copying. The T-DNA is marked by a left border (LB) and right border (RB), each an imperfect repeat of 25 bp. Wild T-DNA carries oncogenes for auxin (iaaM, iaaH) and cytokinin (ipt) that make the cells divide into a tumour, and genes for opines (octopine or nopaline), special amino acid derivatives that only the bacterium can eat. Wounded plant cells release phenolics such as acetosyringone with sugars and acidic pH. The sensor kinase VirA detects them and phosphorylates VirG, which switches on the other vir operons. VirD1 and VirD2 nick the border sequences and release a single-stranded T-strand with VirD2 attached to its 5 prime end. VirE2 coats the strand, and the VirB proteins form a type IV secretion channel (like a conjugation pilus) that sends it into the plant cell. Plant proteins carry it to the nucleus, where it integrates at random into the chromosome. Only the 25 bp borders and the vir proteins are needed, so any gene placed between the borders is transferred.",
  why: "It is the most used natural method for making transgenic plants because it gives low copy number and stable integration.",
  history: [
    {"year":"1907","event":"Smith and Townsend show that Agrobacterium causes crown gall."},
    {"year":"1977","event":"Chilton and colleagues find T-DNA inside the plant genome of crown gall tumours."},
    {"year":"1983","event":"The first transgenic plants (tobacco with antibiotic resistance) are made with disarmed Agrobacterium."},
  ],
  now: "Agrobacterium is still the first choice for most dicots and, with improved strains and vectors, for rice, maize and wheat.",
  how: [
    "Wounding releases acetosyringone and sugars from plant cells.",
    "The bacterium attaches to the wounded cell, and VirA and VirG switch on the vir genes.",
    "VirD1 and VirD2 nick the 25 bp borders and release the single-stranded T-strand.",
    "The T-strand coated with VirE2 leaves through the VirB type IV secretion system.",
    "In the plant cell the T-complex enters the nucleus and integrates into the chromosome.",
    "Plant cells now make auxin, cytokinin and opines, so a tumour grows and feeds the bacterium.",
  ],
  production: [
    {"title":"Transgenic crops","text":"Disarmed strains put useful genes into tobacco, tomato, cotton, brinjal and many other crops."},
    {"title":"Gene function studies","text":"Arabidopsis is transformed by floral dip, and T-DNA insertions are used as mutagens."},
    {"title":"Agroinfiltration","text":"Leaves are infiltrated for quick transient expression, for example of vaccine proteins."},
  ],
  keyPoints: [
    "Ti plasmid has T-DNA (between 25 bp borders) and the vir region.",
    "Acetosyringone induces vir genes through VirA and VirG.",
    "VirD2 is the endonuclease and VirE2 is the single-strand binding protein.",
    "The vir genes act in trans, so T-DNA can sit on a different plasmid.",
    "Disarmed Ti has the oncogenes removed but keeps borders and vir genes.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Wound signal", '#3B82F6', "Phenolics such as acetosyringone are released.", "Sugars and acidic pH help.", "Wounded tobacco or tomato leaf.", "Wounds are needed for infection."),
      node('n1', 50, 74, 220, 40, "VirA and VirG", '#EF4444', "Sensor and response regulator pair.", "VirA phosphorylates VirG, which turns on vir operons.", "Two-component system.", "Name the two proteins."),
      node('n2', 50, 138, 220, 40, "Nicking at borders", '#F59E0B', "VirD1 and VirD2 cut at 25 bp repeats.", "Single-stranded T-strand is released.", "T-DNA copy like a conjugation intermediate.", "VirD2 stays on the 5 prime end."),
      node('n3', 50, 202, 220, 40, "T-complex export", '#10B981', "VirE2 coats the strand.", "VirB type IV channel carries it through the membranes.", "Enters the plant cell.", "VirB is the pore."),
      node('n4', 50, 266, 220, 40, "Nuclear integration", '#8B5CF6', "The complex goes to the nucleus.", "Integrates by plant repair enzymes.", "Random site on the chromosome.", "Wild T-DNA causes crown gall."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Wound signal", text: "Phenolics such as acetosyringone are released. Sugars and acidic pH help.", highlight: ['n0'] },
      { title: "VirA and VirG", text: "Sensor and response regulator pair. VirA phosphorylates VirG, which turns on vir operons.", highlight: ['n1'] },
      { title: "Nicking at borders", text: "VirD1 and VirD2 cut at 25 bp repeats. Single-stranded T-strand is released.", highlight: ['n2'] },
      { title: "T-complex export", text: "VirE2 coats the strand. VirB type IV channel carries it through the membranes.", highlight: ['n3'] },
      { title: "Nuclear integration", text: "The complex goes to the nucleus. Integrates by plant repair enzymes.", highlight: ['n4'] },
    ],
  },
};
