import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-biofuels",
  title: "Bioethanol, Biogas, Biodiesel and Fuel Cells",
  summary: "Fuels and electricity made by yeast, methanogens, lipases or electricity-making bacteria.",
  what: "Biofuels are fuels made from biomass or by living organisms; they are renewable and nearly carbon neutral. First-generation fuels use food crops, second-generation use wastes such as straw and bagasse and non-food oils (Jatropha, Pongamia), and third-generation use microalgae. Bioethanol is made when yeast (Saccharomyces cerevisiae) or Zymomonas mobilis ferments sugar without oxygen: C6H12O6 gives 2 C2H5OH + 2 CO2, a theoretical yield of 0.51 g ethanol per g glucose. Feedstocks are sugarcane juice and molasses, starch (maize, cassava, after amylase and glucoamylase) and lignocellulose (after pretreatment and cellulase); the beer has 8 to 12 percent ethanol, distillation gives 95.6 percent and molecular-sieve dehydration gives 99.5 percent fuel ethanol for blending with petrol (E10, E20). Biogas is made by anaerobic digestion of dung and wastes in four stages: hydrolysis, acidogenesis, acetogenesis and methanogenesis, ending with methanogenic archaea (Methanosarcina, Methanobacterium); it holds 55 to 65 percent methane and 35 to 45 percent CO2, works best at 30 to 40 C, pH 6.8 to 7.4 and C:N of 20 to 30:1, and is made in KVIC floating-drum or Janata and Deenbandhu fixed-dome plants that also give manure. Biodiesel is made by transesterification: triglyceride + 3 methanol gives 3 fatty acid methyl esters (FAME) + glycerol, with NaOH or KOH at 55 to 65 C; oleaginous yeast and microalgae supply oil, and immobilised lipase (Candida antarctica) can replace the chemical catalyst. A microbial fuel cell (MFC) has an anaerobic anode where exoelectrogens (Geobacter, Shewanella) oxidise organic matter and pass electrons to the anode, a proton exchange membrane, and an oxygen-reducing cathode; electrons flow through an external circuit as current. Anode: acetate gives 2 CO2 + 7 H+ + 8 e-; cathode: O2 + 4 H+ + 4 e- gives 2 H2O. Power is low, so MFCs suit sensors and wastewater treatment.",
  why: "Microbial fuels cut oil imports and carbon emissions and turn farm and city waste into energy.",
  history: [
    {"year":"1860s","event":"Pasteur shows that yeast makes ethanol from sugar by fermentation."},
    {"year":"1897","event":"The first biogas plant for lighting is built at Matunga, Bombay (Exeter in England also used sewage gas in 1895)."},
    {"year":"1911","event":"Potter shows that bacteria at an electrode can produce electric current (the first microbial fuel cell)."},
  ],
  now: "India promotes ethanol blending and biodiesel from non-edible oils under the National Policy on Biofuels (2018), and compressed biogas is used in vehicles.",
  how: [
    "Bioethanol: feedstock, hydrolysis to sugar (amylase or cellulase), yeast fermentation at 30 to 35 C and pH 4 to 5 for 48 to 72 h, distillation to 95.6 percent, dehydration to 99.5 percent.",
    "Biogas: feed dung slurry (dung to water 1:1, solids 8 to 10 percent) into a sealed digester; hydrolysis, acid formation, acetate formation and methane formation; gas rises into the dome or drum and slurry leaves as manure; retention 30 to 50 days.",
    "Biodiesel: filter oil, mix with methanol (6:1 mole ratio) and NaOH at 55 to 65 C for 1 to 2 h, settle, remove glycerol, wash and dry the FAME.",
    "Fuel cell: bacteria at the anode oxidise acetate, electrons travel through the external wire, protons cross the membrane, oxygen is reduced to water at the cathode.",
    "Worked ethanol example: 90 g glucose (0.5 mol) gives 2 x 0.5 = 1 mol ethanol = 46 g, which is 0.51 g per g glucose.",
  ],
  production: [
    {"title":"Transport fuels","text":"Ethanol blended in petrol (E10, E20) and biodiesel blended in diesel (B5 to B20) lower CO and particulate emissions."},
    {"title":"Rural energy","text":"Biogas plants give cooking gas, lighting, engine power and rich manure for villages and dairies."},
    {"title":"Waste to energy","text":"Distillery effluent, food waste and sewage sludge give biogas; MFCs generate small power while treating wastewater and act as BOD sensors."},
  ],
  keyPoints: [
    "Bioethanol: yeast, C6H12O6 gives 2 C2H5OH + 2 CO2, 0.51 g/g yield; distil to 95.6 percent, dehydrate to 99.5 percent.",
    "Biogas stages: hydrolysis, acidogenesis, acetogenesis, methanogenesis; 55 to 65 percent CH4; 30 to 40 C; C:N 20 to 30:1; KVIC and Janata designs.",
    "Biodiesel: triglyceride + 3 CH3OH gives 3 FAME + glycerol (transesterification); NaOH catalyst; lipase option.",
    "MFC: exoelectrogens (Geobacter, Shewanella) at the anode, proton exchange membrane, O2 reduction at the cathode; power is low.",
    "Generations: first (food crops), second (lignocellulose, Jatropha), third (algae).",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Bioethanol", '#3B82F6', "Ethanol from sugar by yeast, without oxygen.", "Feedstock, hydrolysis, fermentation, distillation, dehydration.", "Sugarcane molasses in India, maize in USA.", "Write C6H12O6 equation and 0.51 g/g."),
      node('n1', 50, 74, 220, 40, "Biogas stages", '#EF4444', "Four-step anaerobic digestion to methane.", "Hydrolysis, acidogenesis, acetogenesis, methanogenesis.", "Cow dung in a Janata plant.", "Name the microbes of the last stage."),
      node('n2', 50, 138, 220, 40, "Biogas plant", '#F59E0B', "Digester with inlet, gas dome and outlet.", "Floating drum (KVIC) or fixed dome (Janata, Deenbandhu).", "Village cooking gas and slurry manure.", "Draw the fixed-dome plant."),
      node('n3', 50, 202, 220, 40, "Biodiesel", '#10B981', "FAME made from oil by transesterification.", "Oil plus methanol and NaOH at 55 to 65 C; glycerol settles out.", "Jatropha, Pongamia, used cooking oil.", "Write the reaction."),
      node('n4', 50, 266, 220, 40, "Microbial fuel cell", '#8B5CF6', "Bacteria turn organic matter into electricity.", "Anode oxidation, PEM, cathode oxygen reduction.", "Geobacter on acetate; wastewater power.", "Label anode, PEM and cathode."),
      node('n5', 50, 330, 220, 40, "Biofuel generations", '#3B82F6', "Classes by raw material.", "First: food crops; second: waste and non-food oils; third: algae.", "Sugarcane, straw, Chlorella.", "Give one example of each."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Bioethanol", text: "Ethanol from sugar by yeast, without oxygen. Feedstock, hydrolysis, fermentation, distillation, dehydration.", highlight: ['n0'] },
      { title: "Biogas stages", text: "Four-step anaerobic digestion to methane. Hydrolysis, acidogenesis, acetogenesis, methanogenesis.", highlight: ['n1'] },
      { title: "Biogas plant", text: "Digester with inlet, gas dome and outlet. Floating drum (KVIC) or fixed dome (Janata, Deenbandhu).", highlight: ['n2'] },
      { title: "Biodiesel", text: "FAME made from oil by transesterification. Oil plus methanol and NaOH at 55 to 65 C; glycerol settles out.", highlight: ['n3'] },
      { title: "Microbial fuel cell", text: "Bacteria turn organic matter into electricity. Anode oxidation, PEM, cathode oxygen reduction.", highlight: ['n4'] },
      { title: "Biofuel generations", text: "Classes by raw material. First: food crops; second: waste and non-food oils; third: algae.", highlight: ['n5'] },
    ],
  },
};
