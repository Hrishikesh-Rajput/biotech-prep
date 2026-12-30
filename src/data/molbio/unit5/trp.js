import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-trp-operon",
  title: "Trp Operon and Attenuation",
  summary: "Switching off when the product is plentiful.",
  what: "The trp operon of E. coli carries five genes for making the amino acid tryptophan. It is repressible: it runs when tryptophan is scarce and is turned down when tryptophan is plentiful. A second control, attenuation, ends transcription early in a leader region. Attenuation works because translation is coupled to transcription in bacteria.",
  why: "It shows feedback control, which engineers remove to overproduce amino acids.",
  history: [
    {"year":"1960s","event":"Repression of the tryptophan genes is analysed."},
    {"year":"1970s","event":"Charles Yanofsky's group describes attenuation."},
    {"year":"1981","event":"The attenuation mechanism is set out in detail in reviews."},
  ],
  now: "Industrial strains are altered to escape this feedback for tryptophan production.",
  how: [
    "Tryptophan acts as a corepressor.",
    "The repressor binds the operator only with tryptophan.",
    "The leader peptide has two neighbouring Trp codons.",
    "Plenty of tryptophan lets the ribosome move fast, forming a terminator hairpin.",
    "Scarcity stalls the ribosome, forming an antiterminator instead.",
  ],
  production: [
    {"title":"Amino acid industry","text":"Deregulated strains give higher yield."},
    {"title":"Synthetic circuits","text":"Riboswitch-like control is copied."},
    {"title":"Teaching model","text":"Contrasts with the lac operon."},
  ],
  keyPoints: [
    "Genes: trpE, D, C, B, A.",
    "Repressible, not inducible.",
    "Attenuation cannot work this way in eukaryotes.",
  ],
  diagram: {
    width: 320,
    height: 188,
    nodes: [
      node('n0', 50, 10, 220, 40, "High tryptophan", '#3B82F6', "Operon is shut down.", "Corepressor activates the repressor.", "Rich medium.", "Saves energy."),
      node('n1', 50, 74, 220, 40, "Low tryptophan", '#EF4444', "Operon runs.", "Repressor cannot bind.", "Minimal medium.", "Genes are transcribed."),
      node('n2', 50, 138, 220, 40, "Leader region", '#F59E0B', "Decision point.", "Alternative hairpins form.", "Regions 1 to 4.", "3-4 terminates, 2-3 allows."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }],
    steps: [
      { title: "High tryptophan", text: "Operon is shut down. Corepressor activates the repressor.", highlight: ['n0'] },
      { title: "Low tryptophan", text: "Operon runs. Repressor cannot bind.", highlight: ['n1'] },
      { title: "Leader region", text: "Decision point. Alternative hairpins form.", highlight: ['n2'] },
    ],
  },
};
