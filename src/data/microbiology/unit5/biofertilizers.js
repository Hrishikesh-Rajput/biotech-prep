import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mc-biofertilizers",
  title: "Biofertilisers and Biopesticides",
  summary: "Microbes helping farms.",
  what: "Biofertilisers are preparations of living microbes that increase the supply of nutrients to plants. Biopesticides are organisms or natural products that control pests and diseases. They are usually more specific than chemicals. Their success depends on strain quality, storage and field conditions.",
  why: "They support soil health and reduce chemical use.",
  history: [
    {"year":"1895","event":"A Rhizobium inoculant called Nitragin is patented."},
    {"year":"1901","event":"The bacterium later named Bacillus thuringiensis is found in diseased silkworms."},
    {"year":"1996","event":"Bt crops are grown commercially on a large scale."},
  ],
  now: "Encouraged in organic and integrated farming.",
  how: [
    "Select an effective strain.",
    "Multiply it in a fermenter.",
    "Mix with a carrier such as peat or lignite.",
    "Apply to seed, seedling or soil.",
    "The microbe colonises and acts.",
  ],
  production: [
    {"title":"Rhizobium","text":"For pulses."},
    {"title":"Bt","text":"Against insect larvae."},
    {"title":"Trichoderma","text":"Against fungal plant disease."},
  ],
  keyPoints: [
    "Azolla with Anabaena helps rice fields.",
    "Bt toxin crystals act in the insect gut.",
    "Phosphate-solubilising bacteria free bound phosphorus.",
  ],
  diagram: {
    width: 320,
    height: 200,
    nodes: [
      node('n0', 20, 20, 130, 60, "Rhizobium", '#3B82F6', "Nitrogen for legumes.", "Root nodules.", "Pulses.", "Seed treatment."),
      node('n1', 170, 20, 130, 60, "Azotobacter", '#EF4444', "Free-living fixer.", "Lives in soil.", "Cereals.", "Aerobic."),
      node('n2', 20, 110, 130, 60, "Mycorrhiza", '#F59E0B', "Phosphorus uptake.", "Fungus extends roots.", "Glomus.", "Symbiosis."),
      node('n3', 170, 110, 130, 60, "Bt", '#10B981', "Insect control.", "Crystal protein.", "Caterpillars.", "Specific."),
    ],
    edges: [],
    steps: [
      { title: "Rhizobium", text: "Nitrogen for legumes. Root nodules.", highlight: ['n0'] },
      { title: "Azotobacter", text: "Free-living fixer. Lives in soil.", highlight: ['n1'] },
      { title: "Mycorrhiza", text: "Phosphorus uptake. Fungus extends roots.", highlight: ['n2'] },
      { title: "Bt", text: "Insect control. Crystal protein.", highlight: ['n3'] },
    ],
  },
};
