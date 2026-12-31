import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ib-alcohols-solvents",
  title: "Alcohols and Solvents: Ethanol, Butanol-Acetone and Glycerol",
  summary: "Three fermentation routes that turn sugar into fuel, solvent and chemical.",
  what: "Industrial alcohols and solvents are made from sugar by anaerobic or near-anaerobic fermentation, and all three products here come from glycolysis. Ethanol is made mostly by Saccharomyces cerevisiae: glucose goes to pyruvate, pyruvate decarboxylase gives acetaldehyde and CO2, and alcohol dehydrogenase reduces acetaldehyde to ethanol, which regenerates NAD+. The reaction is C6H12O6 to 2 C2H5OH + 2 CO2, so the theoretical yield is 0.511 g ethanol per g glucose, and real plants reach about 90 to 95 percent of it because some sugar goes to cells, glycerol and by-products. Zymomonas mobilis uses the Entner-Doudoroff pathway, makes only 1 ATP per glucose, so less sugar goes to biomass and its ethanol yield and rate are higher, but it has a narrow substrate range. Butanol and acetone come from the ABE fermentation by Clostridium acetobutylicum in two phases: an acid phase making acetate and butyrate, then a solvent phase (pH falls to about 4.5, spores form) in which the acids are re-taken up and converted to acetone, butanol and ethanol in a ratio near 3:6:1. Butanol is toxic to the cells at about 13 g/L, which limits titre and makes recovery costly. Glycerol is made when yeast is forced to divert dihydroxyacetone phosphate to glycerol: in the Neuberg and Steinberg processes sulphite or alkaline conditions trap acetaldehyde so NADH cannot make ethanol, and the cell reduces DHAP to glycerol-3-phosphate and then glycerol. Today most glycerol is a by-product of biodiesel, with osmotolerant yeasts used for special routes. Ethanol is recovered by distillation, which stops at the azeotrope of about 95.6 percent, and molecular sieves then give fuel grade ethanol above 99 percent.",
  why: "These products show how redox balance and pathway choice decide whether a cell makes fuel, solvent or a chemical from the same sugar.",
  history: [
    {"year":"1916","event":"Chaim Weizmann isolates the Clostridium strain that makes acetone and butanol, and it is used in Britain for cordite in the First World War."},
    {"year":"1950s","event":"Cheap petrochemical butanol and acetone make most ABE plants uneconomic, and the process survives only in a few countries."},
    {"year":"1975","event":"Brazil launches Proalcool, using sugarcane ethanol as motor fuel, which becomes the model for bioethanol."},
  ],
  now: "Bioethanol from corn and sugarcane is the largest fermentation product by volume, and new strains and processes are bringing back bio-butanol and crude glycerol uses.",
  how: [
    "Prepare the sugar: cane juice or molasses is used directly, while corn starch is first liquefied and saccharified with amylase and glucoamylase.",
    "Ferment with yeast at about 30 to 35 degrees C, pH 4 to 5, in batch, fed-batch or continuous mode with cell recycle (Melle-Boinot); 1 mol glucose gives 2 mol ethanol and 2 mol CO2.",
    "Yield check: 100 g glucose can give at most 0.511 x 100 = 51.1 g ethanol; if 46 g is made, yield = 46 / 51.1 x 100 = 90 percent of theoretical.",
    "For ABE, use a spore culture on starch or molasses; acid phase makes acetate and butyrate, then the pH drops and the solvent phase converts them to 3 parts acetone, 6 butanol, 1 ethanol.",
    "For glycerol, add sulphite (Neuberg) or run at alkaline pH (Steinberg) so acetaldehyde is trapped and NADH is used to reduce DHAP to glycerol.",
    "Recover by distillation of beer (about 8 to 12 percent ethanol), rectify near 95.6 percent, then dry with molecular sieves; stillage becomes animal feed (DDGS).",
  ],
  production: [
    {"title":"Fuel ethanol","text":"Blended with petrol (E10 or E20) or used neat, from sugarcane in Brazil and from corn in the USA; India blends ethanol from molasses and grain."},
    {"title":"Solvents and chemicals","text":"Butanol is a paint, coating and plastics solvent and a better fuel than ethanol, and acetone is a general solvent."},
    {"title":"Glycerol uses","text":"Glycerol is used in cosmetics, medicine, food and explosives (nitroglycerine), and crude glycerol from biodiesel is now a cheap feedstock."},
  ],
  keyPoints: [
    "Ethanol: glucose gives 2 ethanol + 2 CO2; theoretical yield 0.511 g/g; practical 90 to 95 percent of it.",
    "Z. mobilis uses the Entner-Doudoroff pathway and gives higher ethanol yield than yeast but has a narrow sugar range.",
    "ABE is biphasic (acidogenic then solventogenic); solvent ratio about 3:6:1; butanol toxicity near 13 g/L limits yield.",
    "Glycerol by the Neuberg or Steinberg process traps acetaldehyde with sulphite or alkali so DHAP is reduced to glycerol.",
    "Ethanol-water forms an azeotrope near 95.6 percent, so molecular sieves are needed for absolute alcohol.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Sugar to pyruvate", '#3B82F6', "Glycolysis converts glucose to 2 pyruvate with 2 ATP and 2 NADH.", "Embden-Meyerhof route in yeast; Entner-Doudoroff in Zymomonas.", "Starch hydrolysate or molasses as sugar.", "Write the net glycolysis balance."),
      node('n1', 50, 74, 220, 40, "Pyruvate to ethanol", '#EF4444', "Pyruvate decarboxylase gives acetaldehyde, then alcohol dehydrogenase gives ethanol.", "NADH from glycolysis is reoxidised so glycolysis continues.", "2 ethanol + 2 CO2 per glucose, 0.511 g/g.", "Give the equation and theoretical yield."),
      node('n2', 50, 138, 220, 40, "Glycerol diversion", '#F59E0B', "DHAP is reduced to glycerol-3-phosphate and then to glycerol.", "Sulphite or alkali traps acetaldehyde so NADH needs another sink.", "Neuberg and Steinberg processes.", "Explain why trapping acetaldehyde gives glycerol."),
      node('n3', 50, 202, 220, 40, "ABE acid phase", '#10B981', "Clostridium grows and makes acetate, butyrate, H2 and CO2.", "pH falls as acids build up.", "Exponential growth on starch.", "State what the acids do to pH."),
      node('n4', 50, 266, 220, 40, "ABE solvent phase", '#8B5CF6', "Cells take up acids and make acetone, butanol and ethanol; spores form.", "Acids re-used with CoA transferase.", "Ratio near 3:6:1.", "Quote the ratio and the toxicity limit."),
      node('n5', 50, 330, 220, 40, "Recovery", '#3B82F6', "Distillation of the beer then dehydration.", "Azeotrope at about 95.6 percent; molecular sieves give above 99 percent.", "Stillage sold as feed (DDGS).", "Say why simple distillation stops short of 100 percent."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Sugar to pyruvate", text: "Glycolysis converts glucose to 2 pyruvate with 2 ATP and 2 NADH. Embden-Meyerhof route in yeast; Entner-Doudoroff in Zymomonas.", highlight: ['n0'] },
      { title: "Pyruvate to ethanol", text: "Pyruvate decarboxylase gives acetaldehyde, then alcohol dehydrogenase gives ethanol. NADH from glycolysis is reoxidised so glycolysis continues.", highlight: ['n1'] },
      { title: "Glycerol diversion", text: "DHAP is reduced to glycerol-3-phosphate and then to glycerol. Sulphite or alkali traps acetaldehyde so NADH needs another sink.", highlight: ['n2'] },
      { title: "ABE acid phase", text: "Clostridium grows and makes acetate, butyrate, H2 and CO2. pH falls as acids build up.", highlight: ['n3'] },
      { title: "ABE solvent phase", text: "Cells take up acids and make acetone, butanol and ethanol; spores form. Acids re-used with CoA transferase.", highlight: ['n4'] },
      { title: "Recovery", text: "Distillation of the beer then dehydration. Azeotrope at about 95.6 percent; molecular sieves give above 99 percent.", highlight: ['n5'] },
    ],
  },
};
