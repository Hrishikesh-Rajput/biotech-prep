// Unit 3 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'eb-u3-exam',
  title: 'Exam: Unit 3',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"Cometabolism means","options":["growth of microbes on the pollutant as sole carbon source","removal of metals by plants","use of oxygen as electron acceptor","attack on a pollutant by an enzyme made for another substrate, with no energy gain"],"answer":3,"why":"The cell gets no energy from the pollutant."},
      {"q":"The usual nutrient ratio for hydrocarbon bioremediation is C:N:P =","options":["10:100:1","1:10:100","100:10:1","50:50:1"],"answer":2,"why":"Carbon is far more than N and P."},
      {"q":"After oxygen, the next preferred electron acceptor in the energy order is","options":["sulfate","nitrate","carbon dioxide","hydrogen"],"answer":1,"why":"Order: O2, nitrate, Fe(III), sulfate, CO2."},
      {"q":"Bioavailability is best described as","options":["the fraction of pollutant microbes can reach","total pollutant present","microbial count","pH of soil"],"answer":0,"why":"Sorbed or aged pollutant is less available."},
      {"q":"Bioventing supplies air to the","options":["saturated zone below the water table","surface of the sea","inside a bioreactor","unsaturated zone above the water table"],"answer":3,"why":"Low flow of air through vent wells."},
      {"q":"Biosparging injects air into the","options":["vadose zone","leachate pond","saturated zone","biopile only"],"answer":2,"why":"Air is injected below the water table."},
      {"q":"Adding selected microbes to a polluted site is called","options":["biostimulation","bioaugmentation","bioventing","landfarming"],"answer":1,"why":"Biostimulation adds nutrients instead."},
      {"q":"Dehalococcoides is used to convert chlorinated ethenes finally to","options":["ethene","chloroform","methane","carbon tetrachloride"],"answer":0,"why":"Complete reductive dechlorination."},
      {"q":"Landfarming differs from a biopile because it uses","options":["forced aeration through pipes","stirred slurry","plants","tilling of thin soil layers"],"answer":3,"why":"Tilling provides oxygen."},
      {"q":"A slurry bioreactor treats soil","options":["in a thin bed","inside a pile","mixed with water in a stirred tank","as a vegetative cover"],"answer":2,"why":"Mixing raises contact and rate."},
      {"q":"Bulking agents are used in","options":["rhizofiltration","composting","biosparging","phytovolatilization"],"answer":1,"why":"They give structure and air space."},
      {"q":"Phytoremediation using roots in water to remove metals is","options":["rhizofiltration","phytostabilization","phytoextraction","phytovolatilization"],"answer":0,"why":"Hydroponic roots adsorb metals."},
      {"q":"A hyperaccumulator usually holds more than what percent of most metals in dry shoots?","options":["10","0.001","50","0.1"],"answer":3,"why":"About 1000 mg per kg."},
      {"q":"Catechol ring cleavage by catechol 2,3-dioxygenase is called","options":["ortho cleavage","beta oxidation","meta cleavage","dechlorination"],"answer":2,"why":"The ring is cut next to the hydroxyl groups."},
      {"q":"The mer operon enables bacteria to","options":["degrade PCBs","reduce Hg(II) to volatile Hg(0)","oxidise alkanes","make rhamnolipid"],"answer":1,"why":"MerA is mercuric reductase."},
    ],
    theory: [
      {"marks":2,"q":"Define bioremediation and name two main types by site of treatment.","points":["use of microbes or plants to degrade or transform pollutants","in situ treats on site","ex situ moves the material","products CO2, water, biomass"],"more":{"what":"Cleanup using living organisms.","where":"Soil, groundwater, water and air.","how":"Microbes convert pollutants to harmless products.","real":"Oil and solvent sites."}},
      {"marks":5,"q":"Explain the factors that affect bioremediation.","points":["bioavailability","nutrients C:N:P 100:10:1","electron acceptors O2 nitrate sulfate","pH 6 to 8","temperature 15 to 30 C","moisture","toxicity"],"more":{"what":"Conditions that control microbial rate.","where":"At every polluted site.","how":"Test the limiting factor and correct it.","real":"Faster cheaper cleanup."}},
      {"marks":5,"q":"Differentiate bioventing, biosparging, biostimulation and bioaugmentation.","points":["bioventing air in vadose zone","biosparging air below water table","biostimulation adds nutrients","bioaugmentation adds microbes","native vs added organisms"],"more":{"what":"In situ methods.","where":"Contaminated soil and groundwater.","how":"Oxygen, nutrients or microbes are supplied through wells.","real":"Petrol plume cleanup."}},
      {"marks":5,"q":"Describe the four ex situ methods: landfarming, biopiles, composting and bioreactors.","points":["landfarming tilled thin layer","biopile aerated pipes","composting bulking agent and heat","slurry bioreactor stirred","liners and leachate control"],"more":{"what":"Treatment of excavated material.","where":"Treatment sites and plants.","how":"Excavate, adjust conditions, aerate, monitor.","real":"Oily sludge and PAH soil."}},
      {"marks":10,"q":"Describe phytoremediation and its types with examples, advantages and limits.","points":["phytoextraction","rhizofiltration","phytostabilization","phytovolatilization","phytodegradation","hyperaccumulator 0.1 percent","Indian mustard, sunflower, Pteris vittata","cheap but slow and shallow"],"more":{"what":"Use of plants to clean pollutants.","where":"Soil, water and air.","how":"Uptake, accumulation, stabilisation, release or degradation.","real":"Metal-polluted land."}},
      {"marks":10,"q":"Describe the microbial degradation of hydrocarbons, pesticides, PCBs and heavy metals, with the role of biosurfactants and GEMs.","points":["alkane to fatty acid","aromatic to catechol","2,4-D tfd","atrazine atz","parathion opd","PCB bph","Hg mer","biosurfactants rhamnolipid","Chakrabarty GEM","HK44"],"more":{"what":"Pathways of pollutant removal.","where":"Soil and water.","how":"Oxygenase, dehalogenase, reduction, precipitation, surfactant action.","real":"Cleaning oil, pesticides, PCB and metals."}},
    ],
  },
};
