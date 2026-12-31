import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-biofertilizers",
  title: "Biofertilizers: Rhizobium, Azotobacter, PSB",
  summary: "Living microbes put on seed or soil to supply nitrogen and phosphorus to crops.",
  what: "Biofertilizers are preparations of living (or dormant) microbes that, when applied to seed, plant or soil, colonise the root zone and raise the supply or availability of nutrients such as nitrogen and phosphorus. They supply microbes, not nutrients, so they are not chemical fertilisers. Rhizobium (with Bradyrhizobium and Sinorhizobium) is a symbiotic bacterium that forms nodules on legume roots; each species infects only certain hosts (its cross-inoculation group, e.g. Bradyrhizobium japonicum with soybean). In nodulation the root releases flavonoids, the bacteria switch on nod genes and make Nod factors that curl the root hair, an infection thread carries bacteria into the root, cortical cells divide, and bacteria become nitrogen-fixing bacteroids inside symbiosomes. The enzyme nitrogenase (nif genes) reduces N2 + 8H+ + 8e- + 16 ATP to 2 NH3 + H2, but oxygen destroys it, so the plant makes leghaemoglobin, the red protein that binds oxygen and keeps free O2 very low (active nodules are pink inside). Azotobacter (A. chroococcum) is a free-living, strictly aerobic fixer used for non-legumes such as wheat, rice, cotton and vegetables; it protects nitrogenase by very fast respiration, the Shethna Fe-S protein and a slime capsule, and it also releases auxins and gibberellins. Phosphate-solubilising bacteria (PSB: Bacillus megaterium, Pseudomonas striata, also the fungus Aspergillus awamori) release phosphate from insoluble calcium, iron and aluminium phosphates by secreting organic acids (gluconic, citric) and phosphatases. A carrier-based product is made by growing a broth culture in a fermenter and mixing it with a sterile carrier such as lignite or peat neutralised to pH 6.5 to 7; it is applied as seed treatment, seedling root dip or soil mix. Other biofertilizers are Azospirillum, blue-green algae and Azolla for rice, and mycorrhizal fungi.",
  why: "Biofertilizers cut the cost and pollution of chemical fertiliser and keep soil fertile in a cheap, renewable way.",
  history: [
    {"year":"1886","event":"Hellriegel and Wilfarth show that legume root nodules fix atmospheric nitrogen."},
    {"year":"1888","event":"Beijerinck isolates the root-nodule bacteria from legumes (the first Rhizobium culture)."},
    {"year":"1901","event":"Beijerinck discovers Azotobacter, the first free-living aerobic nitrogen fixer."},
  ],
  now: "Carrier-based and liquid biofertilizers are sold under quality standards in India (Fertilizer Control Order, 1985) and support organic farming.",
  how: [
    "Select an efficient strain and keep it on yeast extract mannitol agar slants (Jensen or Ashby medium for Azotobacter).",
    "Grow a starter culture, then a fermenter broth of 10^8 to 10^9 cells per mL, aerated at 28 to 30 C for 3 to 5 days.",
    "Sterilise the carrier (lignite or peat) and neutralise it with CaCO3 to pH 6.5 to 7.",
    "Mix the broth with the carrier (about 40 to 50 percent moisture), pack in 200 g polythene bags, seal and label.",
    "Quality control: viable count, contamination, pH and moisture; store cool, shelf life about 6 months.",
    "Use: mix a packet with a gum or jaggery slurry and 10 kg seed and shade-dry, or dip rice seedlings for 30 minutes, or mix with compost in the furrow; do not mix with fungicide.",
  ],
  production: [
    {"title":"Pulse and oilseed crops","text":"Rhizobium seed inoculation of gram, pea, soybean and groundnut can give a large nitrogen gain (about 50 to 200 kg N per hectare for good legumes)."},
    {"title":"Cereals and vegetables","text":"Azotobacter and Azospirillum add a small amount of nitrogen plus growth hormones and raise yield by about 10 to 20 percent."},
    {"title":"Phosphorus saving","text":"PSB used with rock phosphate and compost release soluble phosphate and reduce the need for superphosphate; Azolla and blue-green algae do the same job for nitrogen in paddy fields."},
  ],
  keyPoints: [
    "Biofertilizer = living microbes that improve nutrient supply; Rhizobium (symbiotic, legumes), Azotobacter (free-living, aerobic, non-legumes), PSB (solubilise phosphate).",
    "Nodulation steps: flavonoids, nod genes, Nod factor, root-hair curling, infection thread, nodule primordium, bacteroids, nitrogenase plus leghaemoglobin.",
    "N2 + 8H+ + 8e- + 16 ATP gives 2 NH3 + H2; nitrogenase is killed by O2 and leghaemoglobin keeps oxygen low.",
    "PSB act by organic acids (gluconic, citric) and phosphatases; carrier = lignite or peat at pH 6.5 to 7.",
    "Production: strain, mother culture, fermenter, mix with carrier, pack, quality control; applied by seed treatment, root dip or soil.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Types of biofertilizer", '#3B82F6', "Groups by role: nitrogen fixers, phosphate solubilisers, mobilisers.", "Match microbe to crop and nutrient.", "Rhizobium for pulses, Azotobacter for cotton, PSB for all crops.", "List one example of each group."),
      node('n1', 50, 74, 220, 40, "Nodulation in legumes", '#EF4444', "Rhizobium infects a legume root and forms a nodule.", "Flavonoids, Nod factor, root-hair curl, infection thread, nodule.", "Soybean with Bradyrhizobium.", "Write the steps in order."),
      node('n2', 50, 138, 220, 40, "Nitrogenase and leghaemoglobin", '#F59E0B', "Nitrogenase turns N2 to NH3; leghaemoglobin protects it from oxygen.", "N2 + 8H+ + 8e- + 16 ATP gives 2 NH3 + H2.", "Pink colour inside a working nodule.", "Give the equation and the role of leghaemoglobin."),
      node('n3', 50, 202, 220, 40, "Azotobacter", '#10B981', "Free-living aerobic fixer for non-legumes.", "Protects nitrogenase by fast respiration, Shethna protein, slime.", "Wheat, rice, cotton, vegetables.", "Name the three protection methods."),
      node('n4', 50, 266, 220, 40, "Phosphate solubilisers", '#8B5CF6', "Bacteria and fungi that free insoluble phosphate.", "Organic acids and phosphatases dissolve Ca, Fe and Al phosphates.", "Bacillus megaterium, Pseudomonas striata.", "Say acids chelate the metal and free phosphate."),
      node('n5', 50, 330, 220, 40, "Carrier-based production", '#3B82F6', "Culture is mixed with a sterile neutral carrier and packed.", "Fermenter, lignite or peat at pH 6.5 to 7, 200 g packets, QC.", "Seed treatment with 200 g per 10 kg seed.", "Draw the production flow chart."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Types of biofertilizer", text: "Groups by role: nitrogen fixers, phosphate solubilisers, mobilisers. Match microbe to crop and nutrient.", highlight: ['n0'] },
      { title: "Nodulation in legumes", text: "Rhizobium infects a legume root and forms a nodule. Flavonoids, Nod factor, root-hair curl, infection thread, nodule.", highlight: ['n1'] },
      { title: "Nitrogenase and leghaemoglobin", text: "Nitrogenase turns N2 to NH3; leghaemoglobin protects it from oxygen. N2 + 8H+ + 8e- + 16 ATP gives 2 NH3 + H2.", highlight: ['n2'] },
      { title: "Azotobacter", text: "Free-living aerobic fixer for non-legumes. Protects nitrogenase by fast respiration, Shethna protein, slime.", highlight: ['n3'] },
      { title: "Phosphate solubilisers", text: "Bacteria and fungi that free insoluble phosphate. Organic acids and phosphatases dissolve Ca, Fe and Al phosphates.", highlight: ['n4'] },
      { title: "Carrier-based production", text: "Culture is mixed with a sterile neutral carrier and packed. Fermenter, lignite or peat at pH 6.5 to 7, 200 g packets, QC.", highlight: ['n5'] },
    ],
  },
};
