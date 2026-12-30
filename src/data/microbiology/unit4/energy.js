import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mc-energy",
  title: "Energy Metabolism",
  summary: "How microbes make ATP.",
  what: "Metabolism is the sum of chemical reactions in a cell. Catabolism breaks molecules down and releases energy, and anabolism uses energy to build. Bacteria make ATP by substrate-level phosphorylation, oxidative phosphorylation or photophosphorylation. Respiration passes electrons to an outside acceptor, which is oxygen in aerobic respiration.",
  why: "Fermentation products and growth yields depend on how energy is made.",
  history: [
    {"year":"1930s","event":"The Embden-Meyerhof-Parnas pathway is worked out."},
    {"year":"1937","event":"Hans Krebs describes the citric acid cycle."},
    {"year":"1961","event":"Peter Mitchell proposes chemiosmosis."},
  ],
  now: "Metabolic engineering redirects carbon to products.",
  how: [
    "Glucose is split to pyruvate.",
    "Alternative routes are Entner-Doudoroff and pentose phosphate.",
    "Pyruvate enters the TCA cycle.",
    "Electron transport pumps protons across the membrane.",
    "ATP synthase uses the proton gradient.",
  ],
  production: [
    {"title":"Biofuels","text":"Pathways are engineered for alcohol."},
    {"title":"Microbial fuel cells","text":"Electrons are collected as current."},
    {"title":"Wastewater","text":"Microbes oxidise organic matter."},
  ],
  keyPoints: [
    "Bacteria carry electron transport in the cell membrane.",
    "Anaerobic respiration uses nitrate or sulphate.",
    "Aerobic yield is often quoted up to 38 ATP in bacteria; real yields are lower.",
  ],
  diagram: {
    width: 320,
    height: 252,
    nodes: [
      node('n0', 50, 10, 220, 40, "Glycolysis", '#3B82F6', "Glucose to pyruvate.", "Ten enzyme steps.", "EMP pathway.", "Net 2 ATP."),
      node('n1', 50, 74, 220, 40, "TCA cycle", '#EF4444', "Acetyl groups oxidised.", "Makes NADH and FADH2.", "In cytoplasm of bacteria.", "Gives CO2."),
      node('n2', 50, 138, 220, 40, "Electron chain", '#F59E0B', "Electrons flow.", "Protons are pumped.", "Cell membrane.", "Oxygen or nitrate accepts."),
      node('n3', 50, 202, 220, 40, "ATP synthase", '#10B981', "ATP is made.", "Protons flow back.", "Rotating enzyme.", "Chemiosmosis."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }],
    steps: [
      { title: "Glycolysis", text: "Glucose to pyruvate. Ten enzyme steps.", highlight: ['n0'] },
      { title: "TCA cycle", text: "Acetyl groups oxidised. Makes NADH and FADH2.", highlight: ['n1'] },
      { title: "Electron chain", text: "Electrons flow. Protons are pumped.", highlight: ['n2'] },
      { title: "ATP synthase", text: "ATP is made. Protons flow back.", highlight: ['n3'] },
    ],
  },
};
