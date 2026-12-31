// Unit 4 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'eb-u4-exam',
  title: 'Exam: Unit 4',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"The main gas in biogas is","options":["methane","carbon monoxide","hydrogen","nitrogen"],"answer":0,"why":"About 55 to 70 percent is CH4."},
      {"q":"The last stage of anaerobic digestion is","options":["hydrolysis","acidogenesis","acetogenesis","methanogenesis"],"answer":3,"why":"Order: hydrolysis, acidogenesis, acetogenesis, methanogenesis."},
      {"q":"Theoretical ethanol yield from glucose is about","options":["1.0 g per g","0.25 g per g","0.51 g per g","2.0 g per g"],"answer":2,"why":"C6H12O6 gives 2 ethanol + 2 CO2."},
      {"q":"Biodiesel is made by","options":["fermentation of glucose","transesterification of oil with methanol","anaerobic digestion","pyrolysis of coal"],"answer":1,"why":"Gives FAME and glycerol."},
      {"q":"The by-product of biodiesel production is","options":["glycerol","ethanol","methane","acetone"],"answer":0,"why":"Triglyceride + 3 methanol gives 3 FAME + glycerol."},
      {"q":"Bacteria that transfer electrons to the anode of a microbial fuel cell are called","options":["methanogens","nitrifiers","halophiles","exoelectrogens"],"answer":3,"why":"Geobacter and Shewanella are examples."},
      {"q":"Microalgae used as third generation biofuel feedstock are grown","options":["only on sugarcane fields","only in the dark","without needing farmland","only in soil"],"answer":2,"why":"They use sunlight, CO2 and wastewater nutrients."},
      {"q":"The bacterium most used in bioleaching of copper ores is","options":["Escherichia coli","Acidithiobacillus ferrooxidans","Bacillus subtilis","Rhizobium leguminosarum"],"answer":1,"why":"An acidophilic iron and sulphur oxidiser."},
      {"q":"In indirect bioleaching the oxidant that attacks the metal sulphide is","options":["ferric iron","ferrous iron","methane","hydrogen"],"answer":0,"why":"Bacteria regenerate Fe3+ from Fe2+."},
      {"q":"Biosorption differs from bioaccumulation because it is","options":["dependent on living metabolism","only done by plants","only done in the dark","passive and can use dead biomass"],"answer":3,"why":"Metals bind to cell wall groups."},
      {"q":"Bacillus thuringiensis is used as a","options":["biofertilizer","biosorbent","biopesticide","biofuel organism"],"answer":2,"why":"Its cry proteins kill insect larvae."},
      {"q":"Azolla is a useful biofertilizer because it hosts","options":["Rhizobium","Anabaena azollae","Frankia","Azotobacter"],"answer":1,"why":"A nitrogen fixing cyanobacterium."},
      {"q":"Under the EIA Notification 2006 projects are placed in","options":["Category A and Category B","Category X and Y","Class I to V","Schedule 1 only"],"answer":0,"why":"A is centre appraised, B is state appraised."},
      {"q":"The Environment (Protection) Act of India was passed in","options":["1974","1981","2002","1986"],"answer":3,"why":"After the Bhopal gas tragedy of 1984."},
      {"q":"One carbon credit is equal to","options":["one kg of methane","one litre of ethanol","one tonne of CO2 equivalent","one tonne of coal"],"answer":2,"why":"Used in carbon trading."},
    ],
    theory: [
      {"marks":2,"q":"Name the four stages of biogas production.","points":["hydrolysis","acidogenesis","acetogenesis","methanogenesis"],"more":{"what":"Steps of anaerobic digestion.","where":"In biogas digesters.","how":"Polymers to sugars, acids, acetate, methane.","real":"Rural energy and sludge treatment."}},
      {"marks":5,"q":"Explain bioleaching of copper.","points":["Acidithiobacillus ferrooxidans","Fe2+ to Fe3+","ferric attacks CuS","heap leaching","cementation or SX-EW"],"more":{"what":"Microbial dissolving of metal from ore.","where":"Mines with low grade ore.","how":"Direct and indirect mechanisms with acid pH 1.5 to 2.5.","real":"Copper and gold biomining."}},
      {"marks":5,"q":"Describe the working of a microbial fuel cell.","points":["anode chamber","exoelectrogens oxidise waste","electron flow","proton exchange membrane","cathode oxygen reduction to water","power and wastewater treatment"],"more":{"what":"A bioelectrochemical device.","where":"Wastewater and sediments.","how":"Electrons go through the external circuit.","real":"Low power sensors and clean up."}},
      {"marks":5,"q":"Write short notes on biofertilizers and biopesticides.","points":["Rhizobium","Azotobacter","Azolla Anabaena","phosphate solubilisers","Bt","NPV","Trichoderma","advantages over chemicals"],"more":{"what":"Living inputs for crops.","where":"Farms and paddy.","how":"Nitrogen fixation and toxins kill pests.","real":"Lower pollution and cost."}},
      {"marks":10,"q":"Describe the steps of environmental impact assessment and the main Indian environmental laws.","points":["screening","scoping","baseline","prediction","mitigation EMP","public hearing","appraisal","decision","monitoring","EIA 2006 category A and B","Water Act 1974","Air Act 1981","EPA 1986"],"more":{"what":"Planning tool to predict project effects.","where":"Dams, mines and factories.","how":"Stepwise study with public input and legal clearance.","real":"Environmental clearance of industry."}},
      {"marks":10,"q":"Compare biogas, bioethanol, biodiesel and biohydrogen as biofuels and discuss climate benefits.","points":["feedstock","organism","process","product","generations","reduced carbon emission","carbon credit","cleaner production"],"more":{"what":"Renewable fuels made from biomass.","where":"Farms, cities and industry.","how":"Digestion, fermentation, transesterification and photobiological routes.","real":"Bio-CNG, E20, biodiesel blends and hydrogen research."}},
    ],
  },
};
