import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ib-bioplastics-chemicals",
  title: "Bioplastics, Biosurfactants and Bio-based Chemicals",
  summary: "Polymers, surface-active agents and building-block chemicals made from renewable carbon.",
  what: "Bioplastics are plastics that are bio-based (made from renewable carbon), or biodegradable, or both; the two ideas are different. Bio-polyethylene from sugarcane ethanol is bio-based but not biodegradable, while some fossil-based polyesters are biodegradable. Polylactic acid (PLA) is made by fermenting sugar to lactic acid with Lactobacillus, converting it to the cyclic dimer lactide, and ring-opening polymerisation to PLA; it is clear and stiff, with melting point about 150 to 160 degrees C, and is used for packaging, cups and 3D printing filament; it composts only in industrial conditions at about 58 degrees C. Polyhydroxyalkanoates (PHA) are polyesters stored as granules inside bacteria such as Cupriavidus necator when carbon is in excess but nitrogen or phosphorus is short; polyhydroxybutyrate (PHB) melts at about 175 degrees C and the copolymer PHBV is less brittle. PHAs are truly biodegradable in soil and sea, but cost more because of fermentation and extraction. Other examples are starch blends, PBS and bio-PDO based PTT. Biosurfactants are amphiphilic molecules made by microbes: rhamnolipids (Pseudomonas aeruginosa), sophorolipids (the yeast Starmerella bombicola), surfactin (Bacillus subtilis) and emulsan (Acinetobacter). They lower surface tension (surfactin from 72 to about 27 mN per m), are biodegradable, low in toxicity and work at extremes of pH and salt; they are used in oil recovery, bioremediation, cosmetics and detergents. Bio-based chemicals are building blocks made by fermentation instead of petroleum: succinic acid, lactic acid, 1,3-propanediol, 1,4-butanediol, itaconic acid, farnesene and ethanol. Biodegradability is tested by standards such as EN 13432 and ASTM D6400 for compostable packaging.",
  why: "Plastics from oil persist for centuries; bio-based and biodegradable polymers cut fossil use and waste.",
  history: [
    {"year":"1926","event":"Maurice Lemoigne reports PHB granules in Bacillus megaterium."},
    {"year":"1932","event":"Wallace Carothers makes low-molecular-weight polylactic acid."},
    {"year":"2002","event":"NatureWorks opens a large PLA plant in Nebraska, USA."},
  ],
  now: "PLA and PHA products, bio-PE and bio-PDO fibres are on the market, and rhamnolipid and sophorolipid cleaners are growing.",
  how: [
    "Choose a renewable feed such as sugar, starch hydrolysate, glycerol or waste oil.",
    "Ferment with a suitable microbe to the monomer (lactic acid, succinic acid, 1,3-PDO) or to the polymer itself (PHA).",
    "For PLA: purify lactic acid, make lactide by heating, then polymerise with a tin catalyst by ring opening.",
    "For PHA: grow cells to high density, then limit nitrogen so cells store polymer; break cells and extract the granules with solvent.",
    "Process the polymer into film, fibre or moulded products and test biodegradability.",
  ],
  production: [
    {"title":"Compostable packaging","text":"PLA cups, films and bags, and PHA films for agriculture."},
    {"title":"Green cleaning and oil recovery","text":"Rhamnolipids and sophorolipids in detergents, cosmetics and microbial enhanced oil recovery."},
    {"title":"Textile and chemical building blocks","text":"Bio-PDO makes the polymer PTT for carpets; succinic acid makes solvents and polymers."},
  ],
  keyPoints: [
    "Bio-based is not the same as biodegradable.",
    "PLA: sugar to lactic acid to lactide to PLA; PHA: stored by bacteria under nutrient limitation (PHB melting point about 175 degrees C).",
    "Biosurfactants: rhamnolipid (Pseudomonas), sophorolipid (yeast), surfactin (Bacillus), emulsan (Acinetobacter).",
    "Bio-based chemicals: succinic acid, lactic acid, 1,3-PDO, 1,4-butanediol, itaconic acid.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Sugar feed", '#3B82F6', "Renewable carbon.", "Cane, maize, waste.", "Glucose.", "Start of chain."),
      node('n1', 170, 20, 130, 60, "Lactic acid", '#EF4444', "Monomer for PLA.", "Lactobacillus ferments.", "Optical purity.", "Say it is a monomer."),
      node('n2', 20, 110, 130, 60, "Lactide", '#F59E0B', "Cyclic dimer.", "Heat lactic acid.", "Ring form.", "Intermediate step."),
      node('n3', 170, 110, 130, 60, "PLA polymer", '#10B981', "Polyester plastic.", "Ring-opening polymerisation.", "Cups, filament.", "Industrial compost."),
      node('n4', 20, 200, 130, 60, "PHA granules", '#8B5CF6', "Bacterial storage polymer.", "Excess C, low N.", "PHB, PHBV.", "Soil biodegradable."),
      node('n5', 170, 200, 130, 60, "Biosurfactant", '#3B82F6', "Microbial surface-active agent.", "Ferment oil or sugar.", "Rhamnolipid.", "Name producer."),
    ],
    edges: [],
    steps: [
      { title: "Sugar feed", text: "Renewable carbon. Cane, maize, waste.", highlight: ['n0'] },
      { title: "Lactic acid", text: "Monomer for PLA. Lactobacillus ferments.", highlight: ['n1'] },
      { title: "Lactide", text: "Cyclic dimer. Heat lactic acid.", highlight: ['n2'] },
      { title: "PLA polymer", text: "Polyester plastic. Ring-opening polymerisation.", highlight: ['n3'] },
      { title: "PHA granules", text: "Bacterial storage polymer. Excess C, low N.", highlight: ['n4'] },
      { title: "Biosurfactant", text: "Microbial surface-active agent. Ferment oil or sugar.", highlight: ['n5'] },
    ],
  },
};
