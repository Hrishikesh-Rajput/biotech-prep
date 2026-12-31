import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ib-organic-acids",
  title: "Organic Acids: Citric, Lactic, Acetic and Gluconic",
  summary: "Four acids made by fungi and bacteria, compared by organism, yield and recovery.",
  what: "Organic acids are primary-like products made in large amounts when the cell is pushed to release an intermediate. Citric acid is made by Aspergillus niger in a partly deregulated TCA cycle: glucose goes by glycolysis to pyruvate, pyruvate carboxylase and pyruvate dehydrogenase supply oxaloacetate and acetyl-CoA, and citrate synthase makes citrate. Citrate accumulates because the medium has high sugar (about 140 to 220 g/L), very low manganese and iron (trace metals are removed or limited), low nitrogen and phosphate, pH below 2, high aeration and 25 to 30 degrees C; the low pH stops oxalate and gluconate by-products. The equation C6H12O6 + 1.5 O2 to C6H8O7 + 2 H2O gives a theoretical yield of about 1.07 g anhydrous citric acid per g glucose, and industrial plants reach well above 80 percent of theoretical. Lactic acid is made by homofermentative Lactobacillus (L. delbrueckii, 40 to 45 degrees C) by glucose to 2 lactate, a theoretical yield of 1 g/g; calcium carbonate holds the pH near 6 and gives calcium lactate, and Rhizopus oryzae can make pure L-lactate for polylactic acid. Heterofermentative strains give only about 50 percent lactate plus ethanol or acetate and CO2. Acetic acid (vinegar) is an oxidative fermentation: Acetobacter or Komagataeibacter oxidise ethanol to acetic acid with oxygen, C2H5OH + O2 to CH3COOH + H2O, theoretical yield 60/46 = 1.30 g/g, in the Orleans (slow surface), trickling generator or submerged Frings acetator process, and a stop in aeration kills the cells. Gluconic acid is made from glucose by glucose oxidase of Aspergillus niger (or Gluconobacter oxydans), glucose + O2 giving gluconolactone and H2O2, which catalase splits; the lactone hydrolyses to gluconate, and a pH of 5.5 to 6.5 is held with CaCO3 or NaOH, with a yield close to the theoretical 1.09 g/g. The yield formula is yield percent = product / (substrate x theoretical yield) x 100.",
  why: "Organic acids are one of the largest fermentation markets, and they show how nutrient limitation and pH steer a cell to over-produce one intermediate.",
  history: [
    {"year":"1881","event":"Charles Avery starts the first commercial lactic acid fermentation in the USA."},
    {"year":"1917","event":"James Currie in the USA shows that Aspergillus niger makes citric acid in a sugar medium of low pH."},
    {"year":"1923","event":"Pfizer starts commercial citric acid fermentation, replacing extraction from lemon juice."},
  ],
  now: "Citric acid, now above 2 million tonnes a year and mostly made in China, serves food and detergents, while lactic acid demand is growing for polylactic acid bioplastic.",
  how: [
    "Choose the strain and medium: A. niger on molasses (treated to remove iron) or glucose syrup, with limiting Mn and N and a starting pH of about 3 to 5.",
    "Run submerged fermentation with strong aeration for 5 to 10 days at 25 to 30 degrees C; the pH drops below 2 as citrate builds up.",
    "For lactic acid use Lactobacillus under anaerobic conditions at about 45 degrees C with CaCO3 to neutralise; for gluconic acid keep air high and neutralise with CaCO3 or NaOH.",
    "Recover citrate by lime precipitation as calcium citrate, then add H2SO4 to release citric acid and remove CaSO4 (gypsum); purify by carbon, ion exchange and crystallisation.",
    "Yield worked example: 1000 kg sucrose can give at most 1.12 x 1000 = 1120 kg citric acid (anhydrous); if 700 kg is made, yield = 700 / 1120 x 100 = 62.5 percent.",
    "Second example: 100 g glucose, lactic theoretical 1 g/g, 90 g lactic acid made, yield = 90 / (100 x 1) x 100 = 90 percent.",
  ],
  production: [
    {"title":"Food and drink","text":"Citric acid is the main acidulant of soft drinks and sweets; lactic acid acts as a preservative and flavour; vinegar is table acid."},
    {"title":"Industry and detergents","text":"Citrate replaces phosphates in detergents; sodium gluconate is a sequestrant and a set retarder in concrete; glucono-delta-lactone is a tofu coagulant."},
    {"title":"Bioplastics","text":"L-lactic acid is polymerised to polylactic acid, a compostable plastic."},
  ],
  keyPoints: [
    "Citric acid: A. niger, low Mn and Fe, high sugar, pH below 2, high aeration, theoretical about 1.07 g/g.",
    "Lactic acid: homofermentative Lactobacillus gives 2 lactate per glucose (1 g/g); heterofermentative gives about 50 percent.",
    "Acetic acid: oxidative, Acetobacter on ethanol, theoretical 1.30 g/g; submerged process needs continuous aeration.",
    "Gluconic acid: glucose oxidase of A. niger, H2O2 split by catalase, pH 5.5 to 6.5 with CaCO3 or NaOH.",
    "Yield percent = product / (substrate x theoretical yield) x 100.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Glucose to pyruvate", '#3B82F6', "Glycolysis in the fungal or bacterial cell.", "Sugar supply high for citric, any sugar for lactic.", "140 to 220 g/L sugar for A. niger.", "Name the starting sugar for each acid."),
      node('n1', 50, 74, 220, 40, "Citric: TCA overflow", '#EF4444', "Citrate synthase makes citrate from oxaloacetate and acetyl-CoA.", "Low Mn and Fe and low pH stop further steps and by-products.", "A. niger gives over 80 percent of theoretical.", "List four conditions for citrate accumulation."),
      node('n2', 50, 138, 220, 40, "Lactic: fermentation", '#F59E0B', "Lactate dehydrogenase reduces pyruvate to lactate.", "Homofermentative gives 2 lactate per glucose; CaCO3 holds pH.", "L. delbrueckii at 45 degrees C.", "Compare homo and heterofermentative yield."),
      node('n3', 50, 202, 220, 40, "Acetic: ethanol oxidation", '#10B981', "Alcohol dehydrogenase and aldehyde dehydrogenase oxidise ethanol.", "Needs oxygen at all times; Orleans, trickling, or Frings acetator.", "Vinegar at 4 to 5 percent, higher in acetators.", "Give the yield 60/46 = 1.30."),
      node('n4', 50, 266, 220, 40, "Gluconic: oxidation", '#8B5CF6', "Glucose oxidase makes gluconolactone and H2O2.", "Catalase breaks H2O2; lactone hydrolyses to gluconate.", "A. niger with CaCO3 at pH 5.5 to 6.5.", "Write the reaction and the role of catalase."),
      node('n5', 50, 330, 220, 40, "Recovery and yield", '#3B82F6', "Calcium citrate precipitation then H2SO4; crystallisation.", "Gypsum by-product; compute yield percent.", "Citric acid 62.5 percent example from sucrose.", "Use the yield formula with units."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Glucose to pyruvate", text: "Glycolysis in the fungal or bacterial cell. Sugar supply high for citric, any sugar for lactic.", highlight: ['n0'] },
      { title: "Citric: TCA overflow", text: "Citrate synthase makes citrate from oxaloacetate and acetyl-CoA. Low Mn and Fe and low pH stop further steps and by-products.", highlight: ['n1'] },
      { title: "Lactic: fermentation", text: "Lactate dehydrogenase reduces pyruvate to lactate. Homofermentative gives 2 lactate per glucose; CaCO3 holds pH.", highlight: ['n2'] },
      { title: "Acetic: ethanol oxidation", text: "Alcohol dehydrogenase and aldehyde dehydrogenase oxidise ethanol. Needs oxygen at all times; Orleans, trickling, or Frings acetator.", highlight: ['n3'] },
      { title: "Gluconic: oxidation", text: "Glucose oxidase makes gluconolactone and H2O2. Catalase breaks H2O2; lactone hydrolyses to gluconate.", highlight: ['n4'] },
      { title: "Recovery and yield", text: "Calcium citrate precipitation then H2SO4; crystallisation. Gypsum by-product; compute yield percent.", highlight: ['n5'] },
    ],
  },
};
