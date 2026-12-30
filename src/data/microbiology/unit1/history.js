import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mc-history",
  title: "History and Scope of Microbiology",
  summary: "How the unseen world was discovered.",
  what: "Microbiology is the study of organisms and agents too small to be seen clearly with the naked eye. It covers bacteria, archaea, fungi, algae, protozoa and viruses. It asks how they live, grow, cause disease and help us. Its methods of sterilising and growing pure cultures are the base of biotechnology.",
  why: "Microbes recycle nutrients, cause infections and make foods, medicines and enzymes.",
  history: [
    {"year":"1670s","event":"Antonie van Leeuwenhoek observes microbes with simple microscopes."},
    {"year":"1796","event":"Edward Jenner tests cowpox vaccination against smallpox."},
    {"year":"1860s","event":"Louis Pasteur's swan-neck flask work argues against spontaneous generation."},
    {"year":"1882","event":"Robert Koch identifies the tuberculosis bacterium."},
    {"year":"1928","event":"Alexander Fleming observes the action of penicillin."},
  ],
  now: "It is used in medicine, food, agriculture, environment and industry.",
  how: [
    "Collect a sample from the source.",
    "Observe it with a microscope and stains.",
    "Grow and purify organisms on media.",
    "Identify them by biochemical and genetic tests.",
  ],
  production: [
    {"title":"Medicine","text":"Diagnosis, antibiotics and vaccines."},
    {"title":"Food","text":"Curd, bread, cheese and food safety testing."},
    {"title":"Industry","text":"Enzymes, organic acids and vitamins."},
  ],
  keyPoints: [
    "Leeuwenhoek is often called the father of microbiology.",
    "Pasteur and Koch built the germ theory.",
    "Jenner began vaccination.",
  ],
  diagram: {
    width: 320,
    height: 252,
    nodes: [
      node('n0', 50, 10, 220, 40, "Leeuwenhoek", '#3B82F6', "First observations.", "Ground his own lenses.", "Called them animalcules.", "1670s."),
      node('n1', 50, 74, 220, 40, "Pasteur", '#EF4444', "Germ theory support.", "Swan-neck flasks and heat.", "Pasteurisation.", "Disproved spontaneous generation."),
      node('n2', 50, 138, 220, 40, "Koch", '#F59E0B', "Linked germ to disease.", "Pure cultures and postulates.", "Anthrax and TB.", "Medical microbiology."),
      node('n3', 50, 202, 220, 40, "Fleming", '#10B981', "Antibiotic discovery.", "Noticed a mould stopping bacteria.", "Penicillium.", "1928."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }],
    steps: [
      { title: "Leeuwenhoek", text: "First observations. Ground his own lenses.", highlight: ['n0'] },
      { title: "Pasteur", text: "Germ theory support. Swan-neck flasks and heat.", highlight: ['n1'] },
      { title: "Koch", text: "Linked germ to disease. Pure cultures and postulates.", highlight: ['n2'] },
      { title: "Fleming", text: "Antibiotic discovery. Noticed a mould stopping bacteria.", highlight: ['n3'] },
    ],
  },
};
