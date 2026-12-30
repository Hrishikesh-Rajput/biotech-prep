import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mc-fungi",
  title: "Fungi",
  summary: "Moulds, yeasts and mushrooms.",
  what: "Fungi are eukaryotic organisms that absorb food after digesting it outside their cells. Their walls contain chitin. Yeasts are single cells, while moulds grow as threads called hyphae that form a mycelium. They reproduce by spores, budding or fusion.",
  why: "They decompose matter, make antibiotics and foods, and cause some infections.",
  history: [
    {"year":"1857","event":"Pasteur links yeast to alcoholic fermentation."},
    {"year":"1928","event":"Fleming observes penicillin from Penicillium."},
    {"year":"1996","event":"The yeast genome is the first eukaryotic genome completed."},
  ],
  now: "Yeast is a key host for recombinant proteins.",
  how: [
    "Enzymes are secreted onto the food.",
    "Small molecules are absorbed.",
    "Hyphae grow at their tips.",
    "Yeasts reproduce mostly by budding.",
    "Moulds release asexual and sexual spores.",
  ],
  production: [
    {"title":"Food","text":"Bread, soy sauce and mushrooms."},
    {"title":"Medicines","text":"Penicillin and cyclosporine."},
    {"title":"Acids","text":"Aspergillus niger makes citric acid."},
  ],
  keyPoints: [
    "Walls contain chitin and glucans.",
    "Membranes contain ergosterol, the target of antifungals.",
    "Dimorphic fungi switch between yeast and mould forms.",
  ],
  diagram: {
    width: 320,
    height: 252,
    nodes: [
      node('n0', 50, 10, 220, 40, "Spore", '#3B82F6', "Starting unit.", "Spreads by air or water.", "Conidia.", "Germinates when moist."),
      node('n1', 50, 74, 220, 40, "Hypha", '#EF4444', "Feeding thread.", "Grows at the tip.", "Septate or not.", "Absorbs food."),
      node('n2', 50, 138, 220, 40, "Mycelium", '#F59E0B', "Mass of hyphae.", "Penetrates the substrate.", "Bread mould.", "Visible growth."),
      node('n3', 50, 202, 220, 40, "Fruiting body", '#10B981', "Spore maker.", "Raised into the air.", "Mushroom.", "Reproduction."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }],
    steps: [
      { title: "Spore", text: "Starting unit. Spreads by air or water.", highlight: ['n0'] },
      { title: "Hypha", text: "Feeding thread. Grows at the tip.", highlight: ['n1'] },
      { title: "Mycelium", text: "Mass of hyphae. Penetrates the substrate.", highlight: ['n2'] },
      { title: "Fruiting body", text: "Spore maker. Raised into the air.", highlight: ['n3'] },
    ],
  },
};
