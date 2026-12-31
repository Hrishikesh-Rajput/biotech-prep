import { node } from '../../cellbiology/unit4/node';

export default {
  id: "eb-phytoremediation",
  title: "Phytoremediation",
  summary: "Using plants to remove, hold, degrade or release pollutants: extraction, rhizofiltration, stabilization, volatilization.",
  what: "Phytoremediation is the use of green plants and their associated microbes to clean soil, water or air, and it is solar powered, cheap and good-looking, but slow and limited to the root zone. In phytoextraction (phytoaccumulation), roots take up metals which move to harvestable shoots, and the plant is later harvested and disposed of or used for metal recovery. Hyperaccumulators are plants that store very high metal levels in shoots, usually more than 0.1 percent of dry weight (1000 mg per kg) for most metals, 1 percent for zinc and manganese, and 0.01 percent for cadmium. Rhizofiltration uses roots of plants grown in water (hydroponically) to adsorb, absorb and precipitate metals from polluted water, as sunflower was used for caesium and strontium radionuclides in a pond at Chernobyl. Phytostabilization uses tolerant plants and soil additives to hold metals in the root zone and prevent erosion and leaching, without removing them. Phytovolatilization takes up pollutants such as selenium, mercury or volatile organics and releases them through leaves as less toxic volatile forms. Plants can also degrade organics by phytodegradation inside the plant and by rhizodegradation, where roots feed soil microbes through exudates.",
  why: "It treats large, shallow, lightly polluted areas at low cost with little disturbance and public support.",
  history: [
    {"year":"1983","event":"Chaney proposes using hyperaccumulator plants to clean metal-contaminated soil."},
    {"year":"1990s","event":"The term phytoremediation is used and field trials start; Raskin and others study Brassica juncea for lead."},
    {"year":"1996","event":"Sunflowers are used on a Chernobyl pond for rhizofiltration of radionuclides."},
  ],
  now: "Research aims to speed phytoremediation with fast-growing biomass crops, genetic engineering and helper microbes.",
  how: [
    "Choose plants that tolerate the pollutant and have large, deep roots or high biomass.",
    "Grow them on the site, with fertiliser and chelating agents such as EDTA if needed to raise metal uptake.",
    "The roots take up, hold, degrade or volatilise the pollutant depending on the process.",
    "Harvest shoots (for extraction) and dispose of or burn them to recover metals (phytomining).",
    "Repeat the crop until the soil reaches the target level.",
  ],
  production: [
    {"title":"Metal-polluted farmland","text":"Thlaspi (Noccaea) caerulescens takes up zinc and cadmium; Pteris vittata (brake fern) takes up arsenic."},
    {"title":"Polluted water","text":"Rhizofiltration with sunflower or Indian mustard roots removes metals and radionuclides."},
    {"title":"Mine waste and spills","text":"Phytostabilisation with grasses holds tailings; poplars take up solvents and release them."},
  ],
  keyPoints: [
    "Four types: phytoextraction, rhizofiltration, phytostabilization, phytovolatilization; also phytodegradation and rhizodegradation.",
    "Hyperaccumulators hold more than 0.1 percent (1000 mg per kg) of most metals in dry shoots.",
    "Phytostabilization does not remove the metal; it only immobilises it.",
    "Advantages: cheap, solar driven; limits: slow, shallow, harvested plant waste.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Phytoextraction", '#3B82F6', "Metals move to shoots.", "Roots take up, shoots are harvested.", "Indian mustard for lead.", "Needs a hyperaccumulator."),
      node('n1', 50, 74, 220, 40, "Rhizofiltration", '#EF4444', "Roots clean water.", "Hydroponic roots adsorb and precipitate metals.", "Sunflower at Chernobyl.", "Water treatment."),
      node('n2', 50, 138, 220, 40, "Phytostabilization", '#F59E0B', "Metals held in place.", "Roots and additives lock metals; plants stop erosion.", "Grass on mine tailings.", "No removal."),
      node('n3', 50, 202, 220, 40, "Phytovolatilization", '#10B981', "Pollutant released as gas.", "Uptake and transpiration to the air.", "Selenium and mercury.", "Move to air, not removal."),
      node('n4', 50, 266, 220, 40, "Phytodegradation", '#8B5CF6', "Breakdown by plants.", "Plant enzymes and root microbes degrade organics.", "Poplar and TCE.", "Rhizodegradation too."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Phytoextraction", text: "Metals move to shoots. Roots take up, shoots are harvested.", highlight: ['n0'] },
      { title: "Rhizofiltration", text: "Roots clean water. Hydroponic roots adsorb and precipitate metals.", highlight: ['n1'] },
      { title: "Phytostabilization", text: "Metals held in place. Roots and additives lock metals; plants stop erosion.", highlight: ['n2'] },
      { title: "Phytovolatilization", text: "Pollutant released as gas. Uptake and transpiration to the air.", highlight: ['n3'] },
      { title: "Phytodegradation", text: "Breakdown by plants. Plant enzymes and root microbes degrade organics.", highlight: ['n4'] },
    ],
  },
};
