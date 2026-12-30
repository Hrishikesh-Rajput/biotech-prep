import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mc-nutrition",
  title: "Microbial Nutrition",
  summary: "What microbes need and how they get it.",
  what: "Microbial nutrition is the supply and use of the chemicals and energy that microbes need to grow. They require carbon, nitrogen, phosphorus, sulphur, water, minerals and sometimes growth factors. They are grouped by their source of energy and of carbon. Phototrophs use light, chemotrophs use chemicals, autotrophs fix carbon dioxide and heterotrophs use organic carbon.",
  why: "Knowing the needs lets us grow useful microbes and starve harmful ones.",
  history: [
    {"year":"1880s","event":"Sergei Winogradsky studies chemolithotrophy."},
    {"year":"1888","event":"Martinus Beijerinck isolates nitrogen-fixing root nodule bacteria."},
    {"year":"1940s","event":"Growth factor needs are used in microbiological assays."},
  ],
  now: "Industrial media are optimised for cost and yield.",
  how: [
    "Identify the energy source: light or chemical.",
    "Identify the carbon source.",
    "Supply macronutrients and trace elements.",
    "Add growth factors such as vitamins for fastidious organisms.",
  ],
  production: [
    {"title":"Media design","text":"Molasses and corn steep liquor feed fermentations."},
    {"title":"Vitamin assays","text":"Growth measures vitamin amount."},
    {"title":"Bioremediation","text":"Nutrients are added to speed clean-up."},
  ],
  keyPoints: [
    "Most pathogens are chemoheterotrophs.",
    "Autotroph means self-feeding on carbon dioxide.",
    "Agar is not a nutrient for most bacteria.",
  ],
  diagram: {
    width: 320,
    height: 200,
    nodes: [
      node('n0', 20, 20, 130, 60, "Photoautotroph", '#3B82F6', "Light and CO2.", "Photosynthesis.", "Cyanobacteria.", "Releases O2."),
      node('n1', 170, 20, 130, 60, "Photoheterotroph", '#EF4444', "Light and organic carbon.", "Light energy only.", "Purple non-sulphur bacteria.", "Uncommon."),
      node('n2', 20, 110, 130, 60, "Chemoautotroph", '#F59E0B', "Inorganic chemicals and CO2.", "Oxidises ammonia or sulphur.", "Nitrosomonas.", "Soil cycles."),
      node('n3', 170, 110, 130, 60, "Chemoheterotroph", '#10B981', "Organic food.", "Respiration or fermentation.", "E. coli.", "Includes pathogens."),
    ],
    edges: [],
    steps: [
      { title: "Photoautotroph", text: "Light and CO2. Photosynthesis.", highlight: ['n0'] },
      { title: "Photoheterotroph", text: "Light and organic carbon. Light energy only.", highlight: ['n1'] },
      { title: "Chemoautotroph", text: "Inorganic chemicals and CO2. Oxidises ammonia or sulphur.", highlight: ['n2'] },
      { title: "Chemoheterotroph", text: "Organic food. Respiration or fermentation.", highlight: ['n3'] },
    ],
  },
};
