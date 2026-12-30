import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mc-pure-culture",
  title: "Pure Culture Techniques",
  summary: "Getting one kind of microbe.",
  what: "A pure culture contains only one kind of microorganism, ideally descended from a single cell. It is obtained by spreading cells so that each grows into a separate colony. The main methods are streak plate, spread plate, pour plate and serial dilution. Aseptic technique prevents contamination throughout.",
  why: "Properties can only be studied reliably when one organism is present.",
  history: [
    {"year":"1878","event":"Joseph Lister obtains a pure culture by dilution."},
    {"year":"1881","event":"Koch describes plate methods on solid media."},
    {"year":"1920s","event":"Micromanipulation allows single cells to be picked."},
  ],
  now: "Industrial strains are kept as pure stocks in freezers.",
  how: [
    "Sterilise the loop.",
    "Streak the sample in sections to thin out cells.",
    "Or dilute in steps and spread on agar.",
    "Incubate until colonies appear.",
    "Pick one colony and streak again.",
  ],
  production: [
    {"title":"Strain banks","text":"Cultures are preserved by freezing or freeze-drying."},
    {"title":"Fermentation","text":"Contamination is avoided by pure inoculum."},
    {"title":"Diagnosis","text":"The pathogen is separated before drug testing."},
  ],
  keyPoints: [
    "A colony forming unit may come from a clump of cells.",
    "Countable plates usually have 30 to 300 colonies.",
    "Pour plates grow colonies inside the agar too.",
  ],
  diagram: {
    width: 320,
    height: 252,
    nodes: [
      node('n0', 50, 10, 220, 40, "Sample", '#3B82F6', "Mixed population.", "Contains many species.", "Soil or swab.", "Needs separation."),
      node('n1', 50, 74, 220, 40, "Dilute or streak", '#EF4444', "Cells spread apart.", "Loop or dilution series.", "Quadrant streak.", "Lower numbers."),
      node('n2', 50, 138, 220, 40, "Incubate", '#F59E0B', "Colonies form.", "Each from one unit.", "24 hours at 37 °C.", "Invert the plate."),
      node('n3', 50, 202, 220, 40, "Subculture", '#10B981', "Pure stock.", "Pick one colony.", "Slant culture.", "Check by staining."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }],
    steps: [
      { title: "Sample", text: "Mixed population. Contains many species.", highlight: ['n0'] },
      { title: "Dilute or streak", text: "Cells spread apart. Loop or dilution series.", highlight: ['n1'] },
      { title: "Incubate", text: "Colonies form. Each from one unit.", highlight: ['n2'] },
      { title: "Subculture", text: "Pure stock. Pick one colony.", highlight: ['n3'] },
    ],
  },
};
