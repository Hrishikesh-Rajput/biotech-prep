import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mc-growth-factors",
  title: "Factors Affecting Growth",
  summary: "Temperature, pH, oxygen and salt.",
  what: "Microbial growth depends on physical and chemical conditions as well as food. Each organism has a minimum, optimum and maximum temperature. Organisms also differ in the pH, oxygen level and water activity they need. Those that thrive in harsh conditions are called extremophiles.",
  why: "Food preservation and fermentation both work by controlling these factors.",
  history: [
    {"year":"1860s","event":"Pasteur describes life without oxygen in fermentation."},
    {"year":"1969","event":"Thomas Brock reports Thermus aquaticus from hot springs."},
    {"year":"1980s","event":"Acid-tolerant Helicobacter pylori is linked to ulcers."},
  ],
  now: "Extremophile enzymes are used in industry.",
  how: [
    "Psychrophiles grow in cold, mesophiles at moderate and thermophiles at high temperatures.",
    "Acidophiles, neutrophiles and alkaliphiles differ by pH.",
    "Aerobes use oxygen; anaerobes may be harmed by it.",
    "Facultative anaerobes grow with or without oxygen.",
    "Halophiles need high salt.",
  ],
  production: [
    {"title":"Preservation","text":"Salt, sugar, acid and cold slow spoilage."},
    {"title":"Taq polymerase","text":"Comes from a thermophile."},
    {"title":"Fermenters","text":"Temperature, pH and oxygen are controlled."},
  ],
  keyPoints: [
    "Most human pathogens are mesophiles.",
    "Obligate anaerobes often lack protective enzymes.",
    "Fungi tolerate lower water activity than most bacteria.",
  ],
  diagram: {
    width: 320,
    height: 200,
    nodes: [
      node('n0', 20, 20, 130, 60, "Temperature", '#3B82F6', "Sets reaction speed.", "Enzymes work best at the optimum.", "37 °C for pathogens.", "Cardinal temperatures."),
      node('n1', 170, 20, 130, 60, "pH", '#EF4444', "Affects enzymes.", "Cells keep inside near neutral.", "Lactobacillus likes acid.", "Buffers in media."),
      node('n2', 20, 110, 130, 60, "Oxygen", '#F59E0B', "Needed or toxic.", "Catalase and SOD protect.", "Clostridium is anaerobic.", "Five groups."),
      node('n3', 170, 110, 130, 60, "Water and salt", '#10B981', "Affects osmosis.", "High solutes draw water out.", "Halobacterium.", "Water activity."),
    ],
    edges: [],
    steps: [
      { title: "Temperature", text: "Sets reaction speed. Enzymes work best at the optimum.", highlight: ['n0'] },
      { title: "pH", text: "Affects enzymes. Cells keep inside near neutral.", highlight: ['n1'] },
      { title: "Oxygen", text: "Needed or toxic. Catalase and SOD protect.", highlight: ['n2'] },
      { title: "Water and salt", text: "Affects osmosis. High solutes draw water out.", highlight: ['n3'] },
    ],
  },
};
