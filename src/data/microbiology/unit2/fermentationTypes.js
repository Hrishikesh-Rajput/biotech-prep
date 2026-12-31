import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-fermentation-types",
  title: "Submerged, Surface and Solid-State Fermentation",
  summary: "Three ways to grow microbes: inside a liquid, on a liquid, or on a moist solid.",
  what: "In industry, fermentation means any large-scale process in which microbes grow in a vessel and make a product. It need not be anaerobic. There are three main methods of culture. In submerged fermentation (SmF) the microbe grows inside a stirred liquid medium, and for aerobes sterile air is sparged in. This gives easy mixing, heating, cooling and sampling, so pH and temperature are well controlled. It runs as batch, fed-batch or continuous culture in tanks from 1 L to over 500,000 L, and most antibiotics, amino acids, organic acids, enzymes and ethanol are made this way. In surface fermentation the microbe forms a mat on top of a shallow liquid in trays; oxygen comes from the air above, so the layer must be thin. It is still used for vinegar (Acetobacter) and nata de coco, but needs much space and labour. In solid-state fermentation (SSF) the microbe grows on moist solid particles such as wheat bran, rice husk, bagasse or oil cake, with 30-70 percent moisture but no free-flowing water. Filamentous fungi suit SSF because hyphae penetrate the solid and tolerate low water activity. SSF uses cheap farm waste and little water or energy, but heat removal, mixing and measuring pH or biomass are difficult.",
  why: "The method chosen decides the control, cost, scale and type of organism, so it is the first design choice of any fermentation.",
  history: [
    {"year":"1920s","event":"Surface culture of Aspergillus niger in trays is used to make citric acid."},
    {"year":"1940s","event":"Submerged deep-tank culture is developed for penicillin and replaces surface trays."},
    {"year":"Ancient","event":"Koji (SSF of Aspergillus oryzae on rice and soybean) is used in Asia for centuries to make soy sauce and miso."},
  ],
  now: "Submerged culture dominates industry, while SSF is growing for cheap fungal enzymes, biopesticides and agro-waste valorisation.",
  how: [
    "Submerged: sterile medium in a stirred tank is inoculated and sterile air is sparged; the impeller spreads bubbles through the liquid.",
    "Surface: a shallow layer of medium in trays is inoculated so that a mat forms on top; oxygen diffuses in from the air above.",
    "Solid-state: bran or bagasse is moistened to 30-70 percent, sterilized, inoculated with fungal spores and held in trays, drums or packed beds.",
    "In SSF, air is blown through the gaps between particles to supply oxygen and remove the heat that the growing fungus produces.",
    "After the run, the product is extracted from the liquid (SmF) or leached from the solid with water or buffer (SSF).",
  ],
  production: [
    {"title":"Submerged fermentation","text":"Penicillin, lysine, citric acid, ethanol, recombinant proteins and most large-volume products."},
    {"title":"Surface fermentation","text":"Vinegar (Acetobacter mat) and nata de coco; early citric acid and penicillin before deep tanks."},
    {"title":"Solid-state fermentation","text":"Fungal amylase, protease and cellulase, koji for soy sauce, tempeh, mushroom spawn and fungal biopesticides."},
  ],
  keyPoints: [
    "Submerged = cells grow throughout a stirred liquid; best control and scale-up; most common.",
    "Surface = cells form a mat on top of a liquid; simple but slow and space-hungry; vinegar.",
    "Solid-state = moist solid with no free water; filamentous fungi; cheap agro-waste.",
    "SSF problems are heat build-up, poor mixing and hard measurement of pH and biomass.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Submerged", '#3B82F6', "Cells grow inside a liquid.", "Impeller mixes; air is sparged.", "Penicillin in a stirred tank.", "Best control and scale-up."),
      node('n1', 170, 20, 130, 60, "Surface", '#EF4444', "Cells form a mat on a liquid.", "Oxygen diffuses from the air above.", "Vinegar by Acetobacter.", "Needs trays and much space."),
      node('n2', 20, 110, 130, 60, "Solid-state", '#F59E0B', "Cells grow on moist solid.", "Air passes through gaps; no free water.", "Koji and fungal enzymes.", "Heat removal is the problem."),
      node('n3', 170, 110, 130, 60, "Substrates", '#10B981', "Wheat bran, rice husk, bagasse.", "Moisten to 30-70 percent.", "Oil cake for lipase.", "Cheap farm waste."),
      node('n4', 20, 200, 130, 60, "Organisms", '#8B5CF6', "Fungi suit SSF best.", "Hyphae penetrate solids.", "Aspergillus, Rhizopus.", "Low water activity is tolerated."),
    ],
    edges: [],
    steps: [
      { title: "Submerged", text: "Cells grow inside a liquid. Impeller mixes; air is sparged.", highlight: ['n0'] },
      { title: "Surface", text: "Cells form a mat on a liquid. Oxygen diffuses from the air above.", highlight: ['n1'] },
      { title: "Solid-state", text: "Cells grow on moist solid. Air passes through gaps; no free water.", highlight: ['n2'] },
      { title: "Substrates", text: "Wheat bran, rice husk, bagasse. Moisten to 30-70 percent.", highlight: ['n3'] },
      { title: "Organisms", text: "Fungi suit SSF best. Hyphae penetrate solids.", highlight: ['n4'] },
    ],
  },
};
