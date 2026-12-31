import { node } from '../../cellbiology/unit4/node';

export default {
  id: "eb-ecosystems-cycles",
  title: "Ecosystems, Food Chains and Biogeochemical Cycles",
  summary: "How living things and their surroundings work as one system, and how carbon, nitrogen, phosphorus and sulfur move round it.",
  what: "An ecosystem is a community of living things (biotic part) together with the non-living surroundings (abiotic part: air, water, soil, light, temperature) that they interact with; the word was coined by A. G. Tansley in 1935. Producers (green plants, algae, cyanobacteria) make food by photosynthesis, consumers (herbivores, carnivores, omnivores) eat other organisms, and decomposers (bacteria and fungi) break dead matter into simple minerals that producers use again. A food chain is one line of eating, for example grass to grasshopper to frog to snake to eagle; many linked chains form a food web. Each step is a trophic level, and only about 10 percent of the energy passes to the next level (Lindeman's ten percent law, 1942), so food chains are short and pyramids of energy are always upright. Energy flows one way (sun to heat) but matter is recycled in biogeochemical cycles, which move elements between living things (bio), air, water and rocks (geo). In the carbon cycle, plants fix CO2 into sugars, respiration, decay and burning of fuels return it, and oceans and carbonates act as stores. In the nitrogen cycle, nitrogen gas (78 percent of air) is converted by nitrogen fixation (Rhizobium, Azotobacter, cyanobacteria, lightning) to ammonia, then ammonification, nitrification (Nitrosomonas turns ammonium to nitrite, Nitrobacter turns nitrite to nitrate) and finally denitrification (Pseudomonas and others turn nitrate back to N2). The phosphorus cycle is sedimentary: phosphate comes from weathering of rocks, is taken up by plants, passes along food chains, and returns by decay or settles in sediments; it has no gas phase, and extra phosphate causes eutrophication. In the sulfur cycle, bacteria such as Desulfovibrio reduce sulfate to hydrogen sulfide, Thiobacillus and photosynthetic sulfur bacteria oxidise sulfide back to sulfate, plants take up sulfate, and burning fossil fuels adds SO2 that gives acid rain.",
  why: "Microbes drive every nutrient cycle, so understanding them explains pollution, fertiliser loss, global warming and why treatment plants work.",
  history: [
    {"year":"1935","event":"A. G. Tansley introduces the term ecosystem."},
    {"year":"1942","event":"Raymond Lindeman publishes the trophic-dynamic concept and the ten percent energy transfer."},
    {"year":"1886","event":"Hellriegel and Wilfarth show that legume root nodules fix nitrogen; Winogradsky later (1890) isolates the nitrifying bacteria."},
  ],
  now: "Human activity (fossil fuels, nitrogen fertiliser, phosphate mining) now changes these cycles faster than nature does, which links directly to climate change and eutrophication.",
  how: [
    "Energy rule: energy at a level = about 10 percent of the level below, so 10000 kJ of grass supports about 1000 kJ of grasshopper and about 100 kJ of frog.",
    "Carbon: CO2 in air is fixed by photosynthesis, passes through food chains, and returns to air by respiration, decay and combustion; part is locked in limestone and fossil fuel.",
    "Nitrogen: N2 to NH3 (fixation) then organic N to NH4+ (ammonification) then NO2- then NO3- (nitrification) then back to N2 (denitrification, anaerobic).",
    "Phosphorus: rock weathering gives phosphate in soil water; plants and animals use it; decay returns it, and runoff carries it to rivers, lakes and sea sediment.",
    "Sulfur: sulfate (SO4 2-) is taken up by plants; decay gives H2S; sulfate reducers make H2S under anoxic conditions and sulfur oxidisers return it to sulfate under oxic conditions.",
  ],
  production: [
    {"title":"Soil fertility","text":"Legume crop rotation and Rhizobium inoculants use natural nitrogen fixation instead of chemical fertiliser."},
    {"title":"Waste treatment","text":"Nitrification and denitrification in sewage plants remove nitrogen using the same bacteria as the natural cycle."},
    {"title":"Pollution control","text":"Knowing the phosphorus cycle explains why detergent phosphate limits and fertiliser control reduce eutrophication."},
  ],
  keyPoints: [
    "Ecosystem = biotic plus abiotic parts; producers, consumers and decomposers are the three functional groups.",
    "Lindeman ten percent law: only about 10 percent of energy passes to the next trophic level; energy flows, matter cycles.",
    "Nitrogen cycle steps: fixation, ammonification, nitrification (Nitrosomonas then Nitrobacter), denitrification (Pseudomonas).",
    "Phosphorus is a sedimentary cycle with no gaseous phase; sulfur cycle uses Desulfovibrio (reduction) and Thiobacillus (oxidation).",
    "Carbon sinks: oceans, forests, soil and fossil fuels; CO2 from burning fuel upsets the balance.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Carbon cycle", '#3B82F6', "CO2 moves between air, plants, animals, soil, ocean and fossil fuel.", "Photosynthesis takes CO2 in; respiration, decay and burning release it.", "Forest uptake against car and factory emission.", "Name two sinks and two sources."),
      node('n1', 170, 20, 130, 60, "Nitrogen cycle", '#EF4444', "Nitrogen gas is turned into usable forms and back again by microbes.", "Fixation, ammonification, nitrification, denitrification.", "Rhizobium in pea nodules; Pseudomonas in waterlogged soil.", "Write the order and the organisms."),
      node('n2', 20, 110, 130, 60, "Phosphorus cycle", '#F59E0B', "Phosphate moves from rock to soil to organisms to sediment.", "Weathering, uptake, decay, runoff; no gas phase.", "Fertiliser runoff causing algal bloom.", "Say it is a sedimentary cycle."),
      node('n3', 170, 110, 130, 60, "Sulfur cycle", '#10B981', "Sulfate and sulfide are interchanged by bacteria.", "Desulfovibrio reduces sulfate to H2S; Thiobacillus oxidises it.", "Rotten egg smell of H2S in swamps.", "Mention acid rain from SO2."),
      node('n4', 20, 200, 130, 60, "Food chain and web", '#8B5CF6', "Energy passes from producer to consumers, losing about 90 percent each step.", "Grass to grasshopper to frog to snake to eagle.", "Ten percent law: 1000 to 100 to 10 to 1 kJ.", "Draw an upright energy pyramid."),
    ],
    edges: [],
    steps: [
      { title: "Carbon cycle", text: "CO2 moves between air, plants, animals, soil, ocean and fossil fuel. Photosynthesis takes CO2 in; respiration, decay and burning release it.", highlight: ['n0'] },
      { title: "Nitrogen cycle", text: "Nitrogen gas is turned into usable forms and back again by microbes. Fixation, ammonification, nitrification, denitrification.", highlight: ['n1'] },
      { title: "Phosphorus cycle", text: "Phosphate moves from rock to soil to organisms to sediment. Weathering, uptake, decay, runoff; no gas phase.", highlight: ['n2'] },
      { title: "Sulfur cycle", text: "Sulfate and sulfide are interchanged by bacteria. Desulfovibrio reduces sulfate to H2S; Thiobacillus oxidises it.", highlight: ['n3'] },
      { title: "Food chain and web", text: "Energy passes from producer to consumers, losing about 90 percent each step. Grass to grasshopper to frog to snake to eagle.", highlight: ['n4'] },
    ],
  },
};
