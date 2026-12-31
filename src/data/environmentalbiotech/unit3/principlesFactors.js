import { node } from '../../cellbiology/unit4/node';

export default {
  id: "eb-principles-factors",
  title: "Principles and Factors of Bioremediation",
  summary: "How microbes clean pollutants and what limits them: bioavailability, nutrients and electron acceptors.",
  what: "Bioremediation is the use of living organisms, mostly microbes, to break down or transform pollutants into less harmful forms such as carbon dioxide, water, biomass and harmless salts. It works because many microbes use pollutants as food (a carbon and energy source) or change them by cometabolism, where the pollutant is attacked by an enzyme made for another substrate and the microbe gets no energy. Natural attenuation (intrinsic bioremediation) is cleanup by native microbes with no human help, while engineered bioremediation adds air, nutrients or microbes to speed it up. The rate depends on bioavailability, which is the fraction of a pollutant that microbes can actually reach; oily or strongly sorbed compounds stuck to soil particles are poorly available, and ageing makes this worse. Microbes also need nutrients, mainly nitrogen and phosphorus, in a balance of about C:N:P = 100:10:1 for hydrocarbon wastes. Energy is gained by passing electrons to a terminal electron acceptor. Oxygen is the best acceptor (aerobic respiration); when it is used up, microbes use nitrate, then Fe(III) and Mn(IV), then sulfate, then carbon dioxide (methanogenesis), each giving less energy. Other factors are pH (best near 6 to 8), temperature (best about 15 to 30 degrees C for mesophiles), moisture (about 40 to 80 percent of the water holding capacity of soil), soil texture and toxicity of the pollutant or of co-contaminants such as heavy metals.",
  why: "Knowing the limiting factor tells the engineer what to add (air, nutrients, water or microbes) to make cleanup fast and cheap.",
  history: [
    {"year":"1940s","event":"ZoBell shows that many marine microbes can use petroleum hydrocarbons as food."},
    {"year":"1970s","event":"Raymond patents the first field use of nutrients and bacteria to clean up gasoline-contaminated groundwater."},
    {"year":"1989","event":"After the Exxon Valdez spill in Alaska, fertilizer was sprayed on shores and oil removal rose, making bioremediation widely known."},
  ],
  now: "Bioremediation is now a standard, low-cost option for oil, solvent and pesticide sites, often used after site tests show which factor limits microbial growth.",
  how: [
    "Characterise the site: pollutant type, concentration, soil, water, and the native microbes present.",
    "Test treatability in the lab to find the limiting factor (for example oxygen, nitrogen, phosphorus or moisture).",
    "Adjust conditions: supply oxygen or another electron acceptor, add nutrients, correct pH and moisture, and use surfactants if bioavailability is low.",
    "If native microbes cannot degrade the pollutant, add suitable microbes (bioaugmentation).",
    "Monitor pollutant loss, CO2 produced, oxygen used and microbial counts until the clean-up target is met.",
  ],
  production: [
    {"title":"Oil spills","text":"Nutrient addition (biostimulation) on shorelines removes hydrocarbons faster than natural attenuation."},
    {"title":"Fuel-contaminated soil and groundwater","text":"Supplying oxygen or nitrate lets native microbes consume benzene, toluene, ethylbenzene and xylenes (BTEX)."},
    {"title":"Industrial sites","text":"Treatability tests choose the cheapest method, as bioremediation often costs less than excavation and burning."},
  ],
  keyPoints: [
    "Bioremediation uses microbes to convert pollutants to CO2, water, biomass and salts; cometabolism gives no energy to the cell.",
    "Bioavailability is the main limit; ageing and sorption reduce it, and surfactants can raise it.",
    "Nutrient ratio for hydrocarbons is about C:N:P = 100:10:1.",
    "Electron acceptor order by energy: oxygen, nitrate, Fe(III), sulfate, CO2.",
    "Best conditions: pH 6 to 8, 15 to 30 degrees C, moisture 40 to 80 percent of water holding capacity.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Pollutant", '#3B82F6', "The carbon source or target to be removed.", "Microbes oxidise it for energy and growth, or cometabolise it.", "Petrol, diesel, solvents.", "Define cometabolism."),
      node('n1', 50, 74, 220, 40, "Bioavailability", '#EF4444', "Fraction of pollutant that microbes can reach.", "Low in oily, sorbed or aged contamination; raised by mixing and surfactants.", "Hydrophobic PAHs stuck to clay.", "A key limiting factor."),
      node('n2', 50, 138, 220, 40, "Nutrients", '#F59E0B', "N and P needed for new cells.", "Add fertiliser to reach C:N:P of 100:10:1.", "Urea, ammonium nitrate, phosphate.", "Remember 100:10:1."),
      node('n3', 50, 202, 220, 40, "Electron acceptor", '#10B981', "Final receiver of electrons in respiration.", "O2 first, then nitrate, Fe(III), sulfate, CO2.", "Air for aerobic, nitrate for anoxic aquifers.", "Know the sequence."),
      node('n4', 50, 266, 220, 40, "Physical conditions", '#8B5CF6', "Environment for the enzymes.", "Keep pH 6 to 8, 15 to 30 degrees C, moist soil.", "Lime to raise acidic soil pH.", "Give ranges."),
      node('n5', 50, 330, 220, 40, "Toxicity and microbes", '#3B82F6', "Too much pollutant or metals kill cells.", "Dilute, mix, or remove inhibitors; use adapted microbes.", "High metal level stops oil degraders.", "Link to bioaugmentation."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Pollutant", text: "The carbon source or target to be removed. Microbes oxidise it for energy and growth, or cometabolise it.", highlight: ['n0'] },
      { title: "Bioavailability", text: "Fraction of pollutant that microbes can reach. Low in oily, sorbed or aged contamination; raised by mixing and surfactants.", highlight: ['n1'] },
      { title: "Nutrients", text: "N and P needed for new cells. Add fertiliser to reach C:N:P of 100:10:1.", highlight: ['n2'] },
      { title: "Electron acceptor", text: "Final receiver of electrons in respiration. O2 first, then nitrate, Fe(III), sulfate, CO2.", highlight: ['n3'] },
      { title: "Physical conditions", text: "Environment for the enzymes. Keep pH 6 to 8, 15 to 30 degrees C, moist soil.", highlight: ['n4'] },
      { title: "Toxicity and microbes", text: "Too much pollutant or metals kill cells. Dilute, mix, or remove inhibitors; use adapted microbes.", highlight: ['n5'] },
    ],
  },
};
