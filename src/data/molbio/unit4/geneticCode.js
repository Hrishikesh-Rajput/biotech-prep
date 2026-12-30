import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-genetic-code",
  title: "Genetic Code and Wobble",
  summary: "The dictionary from bases to amino acids.",
  what: "The genetic code is the set of rules by which the base sequence of mRNA is read into the amino acid sequence of a protein. It is read in groups of three bases called codons. There are 64 codons: 61 specify amino acids and three signal stop. The code is degenerate, unambiguous, non-overlapping and nearly universal.",
  why: "It lets scientists predict proteins from genes and design genes for new hosts.",
  history: [
    {"year":"1961","event":"Nirenberg and Matthaei find that UUU codes for phenylalanine."},
    {"year":"1966","event":"The full code is essentially deciphered; Crick proposes the wobble hypothesis."},
    {"year":"1968","event":"Holley, Khorana and Nirenberg receive the Nobel Prize."},
  ],
  now: "Codon optimisation raises the yield of recombinant proteins.",
  how: [
    "AUG starts and codes for methionine.",
    "UAA, UAG and UGA stop translation.",
    "Degenerate means several codons for one amino acid.",
    "Unambiguous means each codon means only one amino acid.",
    "Wobble lets the third codon position pair more loosely.",
  ],
  production: [
    {"title":"Codon optimisation","text":"Genes are rewritten for the host's preferred codons."},
    {"title":"Synthetic biology","text":"Extra amino acids are added using reassigned codons."},
    {"title":"Variant analysis","text":"The code predicts the effect of a mutation."},
  ],
  keyPoints: [
    "Only methionine and tryptophan have a single codon.",
    "Mitochondria use a few different codon meanings.",
    "Wobble means fewer than 61 tRNAs are needed.",
  ],
  diagram: {
    width: 320,
    height: 252,
    nodes: [
      node('n0', 50, 10, 220, 40, "Triplet", '#3B82F6', "Three bases per amino acid.", "Two would give only 16 words.", "AUG.", "4 cubed is 64."),
      node('n1', 50, 74, 220, 40, "Degenerate", '#EF4444', "Spare codons exist.", "Often differ in the third base.", "Six codons for leucine.", "Protects against mutation."),
      node('n2', 50, 138, 220, 40, "Wobble", '#F59E0B', "Loose third pair.", "G can pair with U and inosine with U, C or A.", "Inosine in tRNA.", "Crick 1966."),
      node('n3', 50, 202, 220, 40, "Universal", '#10B981', "Nearly the same everywhere.", "Shared ancestry.", "Human gene read by bacteria.", "Exceptions in mitochondria."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }],
    steps: [
      { title: "Triplet", text: "Three bases per amino acid. Two would give only 16 words.", highlight: ['n0'] },
      { title: "Degenerate", text: "Spare codons exist. Often differ in the third base.", highlight: ['n1'] },
      { title: "Wobble", text: "Loose third pair. G can pair with U and inosine with U, C or A.", highlight: ['n2'] },
      { title: "Universal", text: "Nearly the same everywhere. Shared ancestry.", highlight: ['n3'] },
    ],
  },
};
