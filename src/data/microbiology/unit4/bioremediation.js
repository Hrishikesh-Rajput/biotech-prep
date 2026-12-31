import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-bioremediation",
  title: "Bioremediation: In Situ and Ex Situ",
  summary: "Using microbes and plants to clean up polluted soil, water and groundwater.",
  what: "Bioremediation is the use of living organisms, mainly microbes (and plants, called phytoremediation), to break down, change or lock up pollutants at a contaminated site. A pollutant that is fully broken down to CO2, water and cell mass is said to be mineralised. Microbes do this because many pollutants are food: Pseudomonas, Alcanivorax and Rhodococcus oxidise oil and aromatic compounds using oxygenase enzymes; Dehalococcoides removes chlorine from solvents such as TCE under anaerobic conditions; metals cannot be destroyed but can be changed to less toxic or insoluble forms (Cr(VI) to Cr(III), Hg2+ to Hg0 by mercuric reductase, U(VI) to U(IV) by Geobacter). Success depends on the right microbes, how available the pollutant is, oxygen, nutrients (rule of thumb C:N:P about 100:10:1), moisture, pH 6 to 8 and temperature 15 to 40 C. In situ methods treat the site where it is: natural attenuation (monitoring only), biostimulation (add nutrients and oxygen to native microbes), bioaugmentation (add selected microbes), bioventing (air into soil above the water table), biosparging (air below the water table) and phytoremediation (plants take up, hold or degrade the pollutant). Ex situ methods excavate or pump out the material: landfarming (thin layers tilled with nutrients), biopiles (aerated heaps), composting and windrows, and slurry bioreactors (soil plus water stirred in a tank). In situ is cheaper and causes little disturbance but is slower with less control; ex situ is faster and easier to control but costs more for digging and transport. Famous cases are biostimulation after the Exxon Valdez oil spill in Alaska (1989) and the oil-eating Pseudomonas of A. Chakrabarty, which led to the 1980 US Supreme Court patent ruling on a living microbe.",
  why: "It cleans oil, solvents, pesticides and metals more cheaply and gently than digging up or burning the contaminated material.",
  history: [
    {"year":"1972","event":"Ananda Chakrabarty combines plasmids to make a multi-plasmid hydrocarbon-degrading Pseudomonas (patent filed)."},
    {"year":"1980","event":"The US Supreme Court (Diamond v. Chakrabarty) allows a patent on a living modified microbe."},
    {"year":"1989","event":"Fertiliser is sprayed on oiled shores after the Exxon Valdez spill to speed natural oil degradation."},
  ],
  now: "Biostimulation, biopiles and phytoremediation are routine for fuel-contaminated land, and engineered microbes remain under strict biosafety rules.",
  how: [
    "Survey the site and run a treatability study of the pollutant and the native microbes.",
    "Choose in situ or ex situ treatment according to depth, volume, pollutant and cost.",
    "Adjust conditions: oxygen or air, nutrients (N and P), moisture, pH and temperature.",
    "Add specialised microbes only if native microbes are absent (bioaugmentation).",
    "Monitor pollutant level, microbial counts and toxicity until the target level is reached.",
  ],
  production: [
    {"title":"Oil spills and refineries","text":"Biostimulation and landfarming clean oil-contaminated shores, tank farms and refinery sludge using Pseudomonas, Alcanivorax and Acinetobacter."},
    {"title":"Solvents and pesticides","text":"Dehalococcoides treats chlorinated solvents in groundwater; Sphingomonas and Mycobacterium degrade PAHs; white-rot fungi degrade dyes, PCBs and TNT."},
    {"title":"Metals and mine sites","text":"Plants such as Indian mustard (Pb, Cd) and Pteris fern (arsenic) are harvested to remove metals; Geobacter immobilises uranium."},
  ],
  keyPoints: [
    "Bioremediation = biological clean-up by microbes or plants; complete breakdown to CO2 and water is mineralisation.",
    "In situ: natural attenuation, biostimulation, bioaugmentation, bioventing, biosparging, phytoremediation.",
    "Ex situ: landfarming, biopile, composting or windrows, slurry bioreactor.",
    "Factors: bioavailability, O2, nutrients (C:N:P about 100:10:1), moisture, pH 6 to 8, temperature; metals are transformed, not destroyed.",
    "Phytoremediation types: phytoextraction, rhizofiltration, phytostabilisation, phytovolatilisation, phytodegradation.",
  ],
  diagram: {
    width: 320,
    height: 444,
    nodes: [
      node('n0', 50, 10, 220, 40, "Principle", '#3B82F6', "Microbes use or transform pollutants with their enzymes.", "Oxygenases, dehalogenases and reductases give CO2, water or insoluble metal.", "Pseudomonas on toluene.", "Define mineralisation."),
      node('n1', 50, 74, 220, 40, "Biostimulation", '#EF4444', "Add nutrients, oxygen or electron acceptors to native microbes.", "Spray N and P fertiliser, supply air.", "Exxon Valdez shoreline, 1989.", "Contrast with bioaugmentation."),
      node('n2', 50, 138, 220, 40, "Bioaugmentation", '#F59E0B', "Add selected or engineered microbes to the site.", "Inoculate a consortium after a treatability test.", "Dehalococcoides for TCE.", "Mention added microbes may not survive."),
      node('n3', 50, 202, 220, 40, "Bioventing and biosparging", '#10B981', "Blow air into soil or groundwater to feed aerobes.", "Low air flow above or below the water table.", "Fuel-contaminated soil.", "Say they are in situ."),
      node('n4', 50, 266, 220, 40, "Phytoremediation", '#8B5CF6', "Plants take up, hold or degrade pollutants.", "Roots and shoots accumulate or root microbes degrade.", "Indian mustard for lead and cadmium.", "Name two types."),
      node('n5', 50, 330, 220, 40, "Landfarming and biopile", '#3B82F6', "Excavated soil is tilled in beds or piled with aeration.", "Thin layers tilled with nutrients; piles with air pipes and a cover.", "Petroleum sludge.", "Give one advantage and one limit."),
      node('n6', 50, 394, 220, 40, "Slurry bioreactor", '#EF4444', "Soil mixed with water and aerated in a tank.", "Stirred, inoculated, controlled.", "Fast treatment of small polluted volume.", "Say it is fastest but costly."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }, { from: 'n5', to: 'n6' }],
    steps: [
      { title: "Principle", text: "Microbes use or transform pollutants with their enzymes. Oxygenases, dehalogenases and reductases give CO2, water or insoluble metal.", highlight: ['n0'] },
      { title: "Biostimulation", text: "Add nutrients, oxygen or electron acceptors to native microbes. Spray N and P fertiliser, supply air.", highlight: ['n1'] },
      { title: "Bioaugmentation", text: "Add selected or engineered microbes to the site. Inoculate a consortium after a treatability test.", highlight: ['n2'] },
      { title: "Bioventing and biosparging", text: "Blow air into soil or groundwater to feed aerobes. Low air flow above or below the water table.", highlight: ['n3'] },
      { title: "Phytoremediation", text: "Plants take up, hold or degrade pollutants. Roots and shoots accumulate or root microbes degrade.", highlight: ['n4'] },
      { title: "Landfarming and biopile", text: "Excavated soil is tilled in beds or piled with aeration. Thin layers tilled with nutrients; piles with air pipes and a cover.", highlight: ['n5'] },
      { title: "Slurry bioreactor", text: "Soil mixed with water and aerated in a tank. Stirred, inoculated, controlled.", highlight: ['n6'] },
    ],
  },
};
