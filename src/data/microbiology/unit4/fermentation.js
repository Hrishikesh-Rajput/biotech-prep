import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mc-fermentation",
  title: "Fermentation",
  summary: "Energy without an external electron acceptor.",
  what: "Fermentation is an energy-yielding process in which an organic molecule accepts the electrons from NADH. It usually happens without oxygen and gives far less ATP than respiration. The aim for the cell is to regenerate NAD+ so glycolysis can continue. The end products differ between organisms.",
  why: "It gives bread, curd, alcohol, solvents and helps identify bacteria.",
  history: [
    {"year":"1857","event":"Pasteur shows fermentation is caused by living microbes."},
    {"year":"1897","event":"Eduard Buchner shows cell-free yeast extract ferments sugar."},
    {"year":"1916","event":"Chaim Weizmann's acetone-butanol process is used at industrial scale."},
  ],
  now: "In industry the word also means any large-scale microbial culture.",
  how: [
    "Glucose is converted to pyruvate.",
    "Pyruvate or its product accepts electrons.",
    "Lactic acid bacteria make lactate.",
    "Yeast makes ethanol and carbon dioxide.",
    "Mixed acid fermentation gives several acids.",
  ],
  production: [
    {"title":"Dairy","text":"Curd and yoghurt."},
    {"title":"Beverages","text":"Alcoholic drinks."},
    {"title":"Solvents","text":"Acetone and butanol from Clostridium."},
  ],
  keyPoints: [
    "Net yield is usually 2 ATP per glucose.",
    "Homofermenters make mainly lactic acid.",
    "Methyl red and Voges-Proskauer tests use fermentation products.",
  ],
  diagram: {
    width: 320,
    height: 200,
    nodes: [
      node('n0', 20, 20, 130, 60, "Alcoholic", '#3B82F6', "Ethanol and CO2.", "Via acetaldehyde.", "Saccharomyces.", "Bread rises."),
      node('n1', 170, 20, 130, 60, "Lactic", '#EF4444', "Lactate.", "Pyruvate reduced.", "Lactobacillus.", "Curd."),
      node('n2', 20, 110, 130, 60, "Mixed acid", '#F59E0B', "Several acids.", "Branches from pyruvate.", "E. coli.", "MR positive."),
      node('n3', 170, 110, 130, 60, "Butanediol", '#10B981', "Neutral product.", "Via acetoin.", "Enterobacter.", "VP positive."),
    ],
    edges: [],
    steps: [
      { title: "Alcoholic", text: "Ethanol and CO2. Via acetaldehyde.", highlight: ['n0'] },
      { title: "Lactic", text: "Lactate. Pyruvate reduced.", highlight: ['n1'] },
      { title: "Mixed acid", text: "Several acids. Branches from pyruvate.", highlight: ['n2'] },
      { title: "Butanediol", text: "Neutral product. Via acetoin.", highlight: ['n3'] },
    ],
  },
};
