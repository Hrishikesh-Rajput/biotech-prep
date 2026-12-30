import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-recombination",
  title: "Recombination and Transposons",
  summary: "DNA that swaps places and jumps.",
  what: "Recombination is the exchange or joining of DNA segments to give new combinations. Homologous recombination occurs between similar sequences, as in meiosis. Site-specific recombination acts at particular short sites. Transposons, often called jumping genes, are DNA elements that can move or copy themselves to new places in a genome.",
  why: "They create variation, repair breaks, spread antibiotic resistance and provide tools for gene engineering.",
  history: [
    {"year":"1940s","event":"Barbara McClintock discovers transposable elements in maize (Nobel Prize 1983)."},
    {"year":"1964","event":"Robin Holliday proposes a model for recombination."},
    {"year":"1980s","event":"The Cre-lox system is developed as a genetic tool."},
  ],
  now: "Cre-lox and transposon systems are used to add, remove or tag genes.",
  how: [
    "A break or nick starts homologous recombination.",
    "A strand invades the matching DNA, helped by RecA in bacteria or Rad51 in eukaryotes.",
    "A crossed structure called a Holliday junction can form and be resolved.",
    "DNA transposons move by cut and paste.",
    "Retrotransposons move through an RNA copy.",
  ],
  production: [
    {"title":"Knockout mice","text":"Homologous recombination replaces a chosen gene."},
    {"title":"Cre-lox","text":"Genes are removed only in chosen tissues."},
    {"title":"Transposon mutagenesis","text":"Random insertions reveal gene function."},
  ],
  keyPoints: [
    "RecA is the key bacterial recombination protein.",
    "Nearly half of human DNA comes from transposable elements.",
    "Transposons carry resistance genes between DNA molecules.",
  ],
  diagram: {
    width: 320,
    height: 188,
    nodes: [
      node('n0', 50, 10, 220, 40, "Pairing", '#3B82F6', "Matching sequences find each other.", "A single strand searches for its partner.", "Meiotic homologues.", "RecA or Rad51."),
      node('n1', 50, 74, 220, 40, "Exchange", '#EF4444', "Strands are swapped.", "Strand invasion and branch movement.", "Holliday junction.", "Crossover or non-crossover."),
      node('n2', 50, 138, 220, 40, "Transposition", '#F59E0B', "An element moves.", "Transposase or reverse transcriptase acts.", "Ac and Ds in maize.", "Does not need long homology."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }],
    steps: [
      { title: "Pairing", text: "Matching sequences find each other. A single strand searches for its partner.", highlight: ['n0'] },
      { title: "Exchange", text: "Strands are swapped. Strand invasion and branch movement.", highlight: ['n1'] },
      { title: "Transposition", text: "An element moves. Transposase or reverse transcriptase acts.", highlight: ['n2'] },
    ],
  },
};
