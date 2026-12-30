import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mc-soil",
  title: "Soil Microbiology and Nutrient Cycles",
  summary: "Microbes that recycle elements.",
  what: "Soil holds a great variety of bacteria, fungi, algae and protozoa. They decompose dead matter and release nutrients for plants. They drive the cycles of carbon, nitrogen, sulphur and phosphorus. The region around roots, rich in microbes, is called the rhizosphere.",
  why: "Soil fertility and the global balance of elements depend on them.",
  history: [
    {"year":"1890","event":"Winogradsky isolates nitrifying bacteria."},
    {"year":"1904","event":"Lorenz Hiltner introduces the term rhizosphere."},
    {"year":"1943","event":"Streptomycin is found in a soil actinomycete."},
  ],
  now: "Metagenomics reveals microbes that cannot yet be grown.",
  how: [
    "Decomposers break down litter.",
    "Ammonification releases ammonia from protein.",
    "Nitrification turns ammonia to nitrite and then nitrate.",
    "Denitrification returns nitrogen gas to air.",
    "Mycorrhizal fungi help roots take up phosphorus.",
  ],
  production: [
    {"title":"Composting","text":"Waste becomes manure."},
    {"title":"Antibiotic search","text":"Streptomyces from soil."},
    {"title":"Bioremediation","text":"Degrading oil and pesticides."},
  ],
  keyPoints: [
    "Nitrosomonas then Nitrobacter carry out classic nitrification.",
    "Some Nitrospira can do both steps.",
    "Actinomycetes give soil its earthy smell.",
  ],
  diagram: {
    width: 320,
    height: 252,
    nodes: [
      node('n0', 50, 10, 220, 40, "Fixation", '#3B82F6', "N2 to ammonia.", "Nitrogenase.", "Rhizobium.", "Brings N in."),
      node('n1', 50, 74, 220, 40, "Ammonification", '#EF4444', "Organic N to ammonia.", "Decomposers.", "Bacillus.", "Recycles."),
      node('n2', 50, 138, 220, 40, "Nitrification", '#F59E0B', "Ammonia to nitrate.", "Two oxidation steps.", "Nitrosomonas, Nitrobacter.", "Aerobic."),
      node('n3', 50, 202, 220, 40, "Denitrification", '#10B981', "Nitrate to N2.", "Anaerobic respiration.", "Pseudomonas.", "Loses N."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }],
    steps: [
      { title: "Fixation", text: "N2 to ammonia. Nitrogenase.", highlight: ['n0'] },
      { title: "Ammonification", text: "Organic N to ammonia. Decomposers.", highlight: ['n1'] },
      { title: "Nitrification", text: "Ammonia to nitrate. Two oxidation steps.", highlight: ['n2'] },
      { title: "Denitrification", text: "Nitrate to N2. Anaerobic respiration.", highlight: ['n3'] },
    ],
  },
};
