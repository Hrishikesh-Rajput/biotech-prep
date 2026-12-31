import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-sterilization-kinetics",
  title: "Sterilization of Media and Air; Death Kinetics",
  summary: "Killing every microbe, including spores, and how fast they die.",
  what: "Contamination can ruin a whole batch, so medium, vessel and air must be sterile. The aim is a very low chance of contamination, for example 1 batch in 1000. Moist heat is standard because it denatures proteins and nucleic acids; the usual condition is 121 C for 15-30 min. In batch sterilization the medium is heated in the fermenter by steam, which is simple but slow and over-heats nutrients. In continuous sterilization the medium passes through a heat exchanger or steam injector, a holding tube and a cooler at 130-150 C for 30-120 s; this high-temperature short-time (HTST) method kills spores with less nutrient damage. Heat-sensitive parts are filter-sterilized (0.22 micrometre). Air is sterilized by filtration: a depth filter of fibre or glass wool followed by a 0.2 micrometre membrane cartridge. Death is first order: dN/dt = -kN, which gives ln(N0/N) = kt, where N0 and N are viable cells or spores at the start and after time t (min) and k is the death rate constant (per min). The decimal reduction time is D = 2.303/k, the time for a 90 percent kill; the z-value is the temperature rise that cuts D ten-fold, about 10 C for spores. Spores of Geobacillus stearothermophilus are the design organism.",
  why: "Spores survive ordinary boiling, so correct time and temperature are needed to protect every batch without wrecking the medium.",
  history: [
    {"year":"1860s","event":"Louis Pasteur shows that heating destroys the microbes that spoil wine and broth."},
    {"year":"1879","event":"Charles Chamberland invents the pressure steam sterilizer, the ancestor of the autoclave."},
    {"year":"1920","event":"Bigelow develops the thermal death time concept for canned food."},
  ],
  now: "Continuous HTST sterilizers and sterile air filters are standard in all aerobic plants.",
  how: [
    "Calculate the target: N0 spores per mL must be cut to a very small N, often 10 to the minus 3 per batch.",
    "Use ln(N0/N) = kt to find the holding time, with k measured at that temperature.",
    "Sterilize the medium by batch (121 C, 15-30 min) or continuously (130-150 C, 30-120 s), then cool it.",
    "Sterilize air by compressing, cooling, passing a depth filter and a 0.2 micrometre membrane; filter the exhaust gas too.",
    "Worked example: N0 = 10 to the 6 spores/mL falls to N = 100 after 10 min at 121 C. ln(10000) = 9.21 = k x 10, so k = 0.921 per min and D = 2.303/0.921 = 2.5 min. To reach 10 to the minus 3, t = ln(10 to the 9)/0.921 = 20.72/0.921 = 22.5 min.",
  ],
  production: [
    {"title":"Penicillin plants","text":"Continuous steam injection sterilizes the medium."},
    {"title":"Aerobic fermenters","text":"Sterile air filters are fitted to every air inlet and exhaust."},
    {"title":"Autoclave validation","text":"Spore indicators confirm that sterilization worked."},
  ],
  keyPoints: [
    "Moist heat at 121 C for 15-30 min; continuous HTST at 130-150 C for 30-120 s.",
    "Air is sterilized by a depth filter and then a 0.2 micrometre membrane.",
    "Death is first order: ln(N0/N) = kt; D = 2.303/k; z is about 10 C for spores.",
    "Spores are the design organisms because they are the most heat resistant.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Batch sterilizer", '#3B82F6', "Steam heats medium in the tank.", "Hold 121 C, 15-30 min, then cool.", "Small and medium tanks.", "Slow, nutrient damage."),
      node('n1', 50, 74, 220, 40, "Continuous HTST", '#EF4444', "Heat exchanger, holding tube.", "130-150 C for 30-120 s.", "Large volumes.", "Less nutrient damage."),
      node('n2', 50, 138, 220, 40, "Depth filter", '#F59E0B', "Fibre or glass wool bed.", "Traps cells by impaction.", "Air pre-filter.", "Not absolute."),
      node('n3', 50, 202, 220, 40, "Membrane filter", '#10B981', "0.2 micrometre cartridge.", "Acts as a sieve.", "Sterile air, liquids.", "Blocks if wet."),
      node('n4', 50, 266, 220, 40, "Death kinetics", '#8B5CF6', "First-order death.", "ln(N0/N) = kt.", "k = 0.921 per min.", "Give units of k."),
      node('n5', 50, 330, 220, 40, "D and z values", '#3B82F6', "D = time for 90 percent kill.", "z cuts D ten-fold.", "z about 10 C.", "D = 2.303/k."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Batch sterilizer", text: "Steam heats medium in the tank. Hold 121 C, 15-30 min, then cool.", highlight: ['n0'] },
      { title: "Continuous HTST", text: "Heat exchanger, holding tube. 130-150 C for 30-120 s.", highlight: ['n1'] },
      { title: "Depth filter", text: "Fibre or glass wool bed. Traps cells by impaction.", highlight: ['n2'] },
      { title: "Membrane filter", text: "0.2 micrometre cartridge. Acts as a sieve.", highlight: ['n3'] },
      { title: "Death kinetics", text: "First-order death. ln(N0/N) = kt.", highlight: ['n4'] },
      { title: "D and z values", text: "D = time for 90 percent kill. z cuts D ten-fold.", highlight: ['n5'] },
    ],
  },
};
