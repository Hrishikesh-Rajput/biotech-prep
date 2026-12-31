import { node } from '../../cellbiology/unit4/node';

export default {
  id: "eb-ex-situ",
  title: "Ex Situ Bioremediation Methods",
  summary: "Treating excavated soil or pumped water elsewhere: landfarming, biopiles, bioreactors, composting.",
  what: "Ex situ bioremediation moves the contaminated soil, sludge or water to another place for treatment, so conditions can be controlled more closely and treatment is usually faster. Landfarming spreads excavated soil in a thin layer on a prepared bed with a liner and leachate collection, and tills it regularly to give oxygen; nutrients and water are added as needed. Biopiles (biocells) are heaped soil piles with a network of perforated pipes through which air is blown or drawn, with nutrient and moisture addition and often a cover to control runoff and emissions. Composting mixes polluted soil with bulking agents such as straw, wood chips or manure so that the heat of microbial activity raises the temperature; it can be done in windrows turned by machines, aerated static piles or enclosed vessels. Bioreactors treat soil as a slurry (soil mixed with water) in a stirred tank, or treat contaminated water in fixed-film or suspended-growth reactors; mixing improves contact and bioavailability and the rate is high, but cost is also high. Ex situ methods need excavation, space and handling, which raise cost and may release volatile pollutants. Soil should be tested first for pollutant, moisture, pH and metals that can inhibit microbes.",
  why: "They give the fastest and most controllable treatment, and suit small, highly polluted or shallow sites.",
  history: [
    {"year":"1900s","event":"Landfarming came into use in the oil industry to treat refinery oily sludge."},
    {"year":"1980s","event":"Slurry bioreactors and soil biopiles are developed for creosote and fuel sites."},
    {"year":"1990s","event":"Composting is shown to treat explosives such as TNT in contaminated soil."},
  ],
  now: "Biopiles and landfarms treat petroleum soils, and slurry reactors and composting handle harder wastes such as PAHs and explosives.",
  how: [
    "Excavate the soil and screen out stones and debris.",
    "Choose the method: spread and till (landfarm), build an aerated pile (biopile), mix with bulking agent (compost), or slurry it (bioreactor).",
    "Add nutrients and water, and supply air by tilling, pipes or stirring.",
    "Control leachate, runoff and vapours with liners, covers and gas treatment.",
    "Sample regularly for the pollutant, then return or dispose of the clean soil.",
  ],
  production: [
    {"title":"Refinery sludge","text":"Landfarming degrades oily sludge in thin tilled layers."},
    {"title":"Fuel-polluted soil","text":"Biopiles treat diesel soil in a few months with forced aeration."},
    {"title":"Difficult wastes","text":"Slurry reactors and composting treat PAHs, wood-preserving wastes and explosives."},
  ],
  keyPoints: [
    "Landfarming is tilled thin layers; biopiles have forced aeration; composting needs a bulking agent and gives heat; bioreactors use slurry.",
    "Ex situ is faster and more controlled but costlier because of excavation.",
    "A liner and leachate collection are needed in landfarming and biopiles.",
    "Bioreactors give the best mixing and bioavailability.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Landfarming", '#3B82F6', "Thin tilled soil bed.", "Till for O2, add nutrients and water.", "Refinery oily sludge.", "Needs a liner."),
      node('n1', 50, 74, 220, 40, "Biopiles", '#EF4444', "Aerated soil heap.", "Perforated pipes blow or draw air; nutrients added.", "Diesel-polluted soil.", "Forced aeration."),
      node('n2', 50, 138, 220, 40, "Composting", '#F59E0B', "Hot, mixed waste.", "Mix with bulking agent; turn or aerate; heat to 40 to 65 degrees C.", "TNT in soil with straw and manure.", "Bulking agent is added."),
      node('n3', 50, 202, 220, 40, "Slurry bioreactor", '#10B981', "Soil and water stirred in a tank.", "Mixing, aeration and nutrients give high rate.", "PAH-polluted soil.", "Fast but costly."),
      node('n4', 50, 266, 220, 40, "Water reactors", '#8B5CF6', "Treat pumped groundwater.", "Fixed-film or suspended-growth reactor.", "Biofilter on a trickling bed.", "Compare with in situ."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Landfarming", text: "Thin tilled soil bed. Till for O2, add nutrients and water.", highlight: ['n0'] },
      { title: "Biopiles", text: "Aerated soil heap. Perforated pipes blow or draw air; nutrients added.", highlight: ['n1'] },
      { title: "Composting", text: "Hot, mixed waste. Mix with bulking agent; turn or aerate; heat to 40 to 65 degrees C.", highlight: ['n2'] },
      { title: "Slurry bioreactor", text: "Soil and water stirred in a tank. Mixing, aeration and nutrients give high rate.", highlight: ['n3'] },
      { title: "Water reactors", text: "Treat pumped groundwater. Fixed-film or suspended-growth reactor.", highlight: ['n4'] },
    ],
  },
};
