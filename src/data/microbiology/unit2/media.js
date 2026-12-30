import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mc-media",
  title: "Culture Media",
  summary: "Food prepared for growing microbes.",
  what: "A culture medium is a preparation of nutrients used to grow microorganisms in the laboratory. It may be liquid, semi-solid or solid, and agar is the usual solidifying agent. Media can be defined, with every chemical known, or complex, with extracts of unknown exact composition. Selective and differential media help pick out particular organisms.",
  why: "Without suitable media most microbes cannot be isolated or studied.",
  history: [
    {"year":"1881","event":"Koch uses solid media to obtain pure cultures."},
    {"year":"1882","event":"Fanny Hesse suggests agar as a gelling agent."},
    {"year":"1887","event":"Julius Petri introduces the Petri dish."},
  ],
  now: "Ready-made and chromogenic media speed diagnosis.",
  how: [
    "Weigh the ingredients and dissolve them.",
    "Adjust the pH.",
    "Sterilise by autoclaving.",
    "Pour plates or tubes without contamination.",
    "Inoculate and incubate.",
  ],
  production: [
    {"title":"Diagnostics","text":"MacConkey agar separates gut bacteria."},
    {"title":"Food testing","text":"Selective media detect Salmonella."},
    {"title":"Fermentation","text":"Seed cultures grow in rich broth."},
  ],
  keyPoints: [
    "Agar melts near 100 °C and sets near 40 °C.",
    "Blood agar is enriched and shows haemolysis.",
    "MacConkey is both selective and differential.",
  ],
  diagram: {
    width: 320,
    height: 200,
    nodes: [
      node('n0', 20, 20, 130, 60, "Nutrient agar", '#3B82F6', "General purpose.", "Peptone and beef extract.", "Many bacteria.", "Complex medium."),
      node('n1', 170, 20, 130, 60, "Blood agar", '#EF4444', "Enriched.", "Added blood.", "Streptococci.", "Shows haemolysis."),
      node('n2', 20, 110, 130, 60, "Mannitol salt", '#F59E0B', "Selective.", "High salt.", "Staphylococci.", "Yellow if mannitol fermented."),
      node('n3', 170, 110, 130, 60, "MacConkey", '#10B981', "Selective and differential.", "Bile salts and lactose.", "E. coli pink.", "Gram-negatives grow."),
    ],
    edges: [],
    steps: [
      { title: "Nutrient agar", text: "General purpose. Peptone and beef extract.", highlight: ['n0'] },
      { title: "Blood agar", text: "Enriched. Added blood.", highlight: ['n1'] },
      { title: "Mannitol salt", text: "Selective. High salt.", highlight: ['n2'] },
      { title: "MacConkey", text: "Selective and differential. Bile salts and lactose.", highlight: ['n3'] },
    ],
  },
};
