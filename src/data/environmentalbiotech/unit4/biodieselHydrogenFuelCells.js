import { node } from '../../cellbiology/unit4/node';

export default {
  id: "eb-biodiesel-hydrogen-fuel-cells",
  title: "Biodiesel, Biohydrogen, Microbial Fuel Cells and Algal Biofuels",
  summary: "More microbial and plant-based energy routes.",
  what: "Biodiesel is a mixture of fatty acid methyl esters (FAME) made by transesterification of vegetable oils or animal fats with methanol, using NaOH or KOH as catalyst; glycerol is the by-product. Feedstocks include Jatropha, Pongamia (karanja), used cooking oil and microalgal oil, and in India non-edible oils are preferred so food is not affected. Biohydrogen is hydrogen made by microbes: dark fermentation by Clostridium and Enterobacter, photofermentation by purple non-sulphur bacteria such as Rhodobacter using nitrogenase, and biophotolysis by green algae and cyanobacteria using hydrogenase. A microbial fuel cell (MFC) has an anode chamber where exoelectrogenic bacteria such as Geobacter and Shewanella oxidise organic matter and pass electrons to the anode; electrons flow through an external circuit to the cathode while protons cross a membrane, and oxygen is reduced to water. Algal biofuels come from microalgae such as Chlorella and Botryococcus braunii that store lipids and grow fast on sunlight, CO2 and wastewater nutrients. Biofuels are grouped as first generation (food crops), second generation (non-food and waste biomass) and third generation (algae).",
  why: "These routes give cleaner fuels and electricity from waste and sunlight without competing with food.",
  history: [
    {"year":"1911","event":"M. C. Potter shows that bacteria growing on organic matter can generate electricity."},
    {"year":"1937","event":"A Belgian patent describes making fuel esters from palm oil by transesterification."},
    {"year":"1939","event":"Hans Gaffron finds that green algae can make hydrogen in light."},
  ],
  now: "India's National Policy on Biofuels (2018) promotes biodiesel from non-edible oils and used cooking oil.",
  how: [
    "Biodiesel: filter and dry oil, mix with methanol (about 6:1 mole ratio) and NaOH, heat near 60 °C and stir.",
    "Triglyceride + 3 CH3OH gives 3 methyl esters + glycerol; settle, remove glycerol, wash and dry the ester.",
    "Dark fermentation: glucose gives acetate + CO2 + hydrogen (C6H12O6 + 2 H2O gives 2 CH3COOH + 2 CO2 + 4 H2, the theoretical maximum of 4 H2 per glucose).",
    "MFC: bacteria oxidise waste at the anode, electrons flow through the circuit, protons pass the membrane, and at the cathode O2 + 4 H+ + 4 e- gives 2 H2O.",
    "Algae: grow in open raceway ponds or closed photobioreactors, harvest, break cells, extract lipid and convert to biodiesel.",
  ],
  production: [
    {"title":"Biodiesel","text":"Blends with diesel lower smoke and sulphur emission and run buses and generators."},
    {"title":"Waste to power","text":"MFCs treat wastewater while giving small amounts of electricity and can power sensors."},
    {"title":"Algal systems","text":"Algae clean wastewater, capture CO2 and give oil, feed and chemicals."},
  ],
  keyPoints: [
    "Transesterification: oil + methanol with alkali gives FAME + glycerol (glycerol about 10 percent of oil by weight).",
    "Hydrogenases are oxygen sensitive, which limits biophotolysis.",
    "Exoelectrogens such as Geobacter and Shewanella transfer electrons to the anode.",
    "Third generation biofuels use algae and need no farmland.",
    "Biohydrogen burns to water only, so it is a zero carbon fuel at point of use.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Biodiesel", '#3B82F6', "Esters from oil.", "Transesterification with methanol.", "Jatropha, cooking oil.", "Glycerol by-product."),
      node('n1', 170, 20, 130, 60, "Dark ferment.", '#EF4444', "Hydrogen without light.", "Clostridium on sugars.", "Needs organic waste.", "Max 4 H2 per glucose."),
      node('n2', 20, 110, 130, 60, "Photo ferment.", '#F59E0B', "Hydrogen in light.", "Nitrogenase of Rhodobacter.", "Uses organic acids.", "Needs light."),
      node('n3', 170, 110, 130, 60, "Biophotolysis", '#10B981', "Water split by algae.", "Hydrogenase makes H2.", "Chlamydomonas.", "O2 inhibits."),
      node('n4', 20, 200, 130, 60, "Fuel cell", '#8B5CF6', "Electricity from waste.", "Anode bacteria and cathode O2.", "Wastewater MFC.", "Label anode, PEM, cathode."),
      node('n5', 170, 200, 130, 60, "Algal fuel", '#3B82F6', "Lipid rich microalgae.", "Pond or reactor culture.", "Botryococcus.", "Third generation."),
    ],
    edges: [],
    steps: [
      { title: "Biodiesel", text: "Esters from oil. Transesterification with methanol.", highlight: ['n0'] },
      { title: "Dark ferment.", text: "Hydrogen without light. Clostridium on sugars.", highlight: ['n1'] },
      { title: "Photo ferment.", text: "Hydrogen in light. Nitrogenase of Rhodobacter.", highlight: ['n2'] },
      { title: "Biophotolysis", text: "Water split by algae. Hydrogenase makes H2.", highlight: ['n3'] },
      { title: "Fuel cell", text: "Electricity from waste. Anode bacteria and cathode O2.", highlight: ['n4'] },
      { title: "Algal fuel", text: "Lipid rich microalgae. Pond or reactor culture.", highlight: ['n5'] },
    ],
  },
};
