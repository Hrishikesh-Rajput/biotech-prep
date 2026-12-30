import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-replication-enzymes",
  title: "Replication Enzymes and Proteins",
  summary: "The team that copies DNA.",
  what: "Replication enzymes are the proteins that together open the double helix, start new chains, extend them and seal the gaps. No single enzyme can do the whole job. They act at a replication fork as a large complex often called the replisome. DNA polymerase is central, but it can only add to an existing 3' end.",
  why: "These enzymes are the tools of PCR, cloning and sequencing, and the targets of many drugs.",
  history: [
    {"year":"1956","event":"Kornberg isolates DNA polymerase I."},
    {"year":"1967","event":"DNA ligase is discovered by several groups."},
    {"year":"1976","event":"A heat-stable polymerase is purified from Thermus aquaticus."},
  ],
  now: "Engineered polymerases are sold for accurate, fast and long PCR.",
  how: [
    "Helicase separates strands.",
    "Single-strand binding proteins stop them pairing again.",
    "Topoisomerase removes supercoils.",
    "Primase makes RNA primers.",
    "A sliding clamp holds polymerase on the DNA.",
    "Ligase seals the nicks.",
  ],
  production: [
    {"title":"PCR kits","text":"Heat-stable polymerases copy DNA in tubes."},
    {"title":"Cloning","text":"Ligase joins a gene into a vector."},
    {"title":"Antibiotics","text":"Quinolones block bacterial gyrase."},
  ],
  keyPoints: [
    "E. coli pol III does most synthesis; pol I removes primers.",
    "Proofreading uses 3' to 5' exonuclease activity.",
    "Gyrase is a type II topoisomerase.",
  ],
  diagram: {
    width: 320,
    height: 252,
    nodes: [
      node('n0', 50, 10, 220, 40, "Helicase", '#3B82F6', "Opens the helix.", "Uses ATP to move along a strand.", "DnaB.", "Creates the fork."),
      node('n1', 50, 74, 220, 40, "Primase", '#EF4444', "Starts chains.", "Makes a short RNA.", "DnaG.", "Polymerase cannot start alone."),
      node('n2', 50, 138, 220, 40, "Polymerase", '#F59E0B', "Extends chains.", "Adds dNTPs 5' to 3' and proofreads.", "Pol III.", "Needs template, primer, dNTPs and Mg2+."),
      node('n3', 50, 202, 220, 40, "Ligase", '#10B981', "Seals nicks.", "Forms a phosphodiester bond.", "T4 DNA ligase.", "Joins Okazaki fragments."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }],
    steps: [
      { title: "Helicase", text: "Opens the helix. Uses ATP to move along a strand.", highlight: ['n0'] },
      { title: "Primase", text: "Starts chains. Makes a short RNA.", highlight: ['n1'] },
      { title: "Polymerase", text: "Extends chains. Adds dNTPs 5' to 3' and proofreads.", highlight: ['n2'] },
      { title: "Ligase", text: "Seals nicks. Forms a phosphodiester bond.", highlight: ['n3'] },
    ],
  },
};
