import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-citric-lactic",
  title: "Citric Acid and Lactic Acid",
  summary: "Two bulk organic acids made by fungus and bacteria and recovered as calcium salts.",
  what: "Citric acid and lactic acid are organic acids made in bulk by submerged fermentation. Citric acid comes from the mould Aspergillus niger grown on molasses; it piles up because the TCA cycle is blocked after citrate when manganese is very low, sugar is high and pH is below 2. Lactic acid comes from homofermentative Lactobacillus delbrueckii (or Rhizopus oryzae for L(+) acid) grown on glucose, molasses or whey; lactate dehydrogenase turns pyruvate into lactic acid and gives back NAD+. Both acids dissolve in water, so they are recovered as calcium salts (calcium citrate, calcium lactate) and then freed with sulphuric acid, which leaves gypsum (CaSO4) as waste. Citric acid needs strong aeration for 5 to 10 days at 28-30 C, while lactic acid is anaerobic for 2 to 4 days at 40-45 C with CaCO3 holding pH near 6. Citric acid is mostly a food acidulant; lactic acid is a food acid and the monomer of the bioplastic PLA.",
  why: "These acids are produced in millions of tonnes and show how a microbe's metabolism is steered to leak one product.",
  history: [
    {"year":"1893","event":"Wehmer finds citric acid made by Penicillium moulds."},
    {"year":"1917","event":"James Currie shows Aspergillus niger makes citric acid from sugar, starting industrial production."},
    {"year":"1881","event":"Lactic acid fermentation is first produced industrially by Charles Avery in the USA."},
  ],
  now: "Citric acid is made at about 2 million tonnes a year and lactic acid feeds the PLA bioplastic market.",
  how: [
    "Citric acid: treat molasses to remove trace metals (Mn2+ below about 5-10 ppb), keep sugar high (14-25 percent) and nitrogen and phosphate low, and inoculate A. niger.",
    "Citric acid pathway: sucrose is split by invertase, glycolysis gives pyruvate, pyruvate carboxylase gives oxaloacetate, and citrate synthase forms citrate which leaves the cell because aconitase is low.",
    "Citric acid recovery: filter off mycelium, add Ca(OH)2 at 90 C so calcium citrate precipitates, add H2SO4 to release citric acid and remove gypsum, then use carbon and ion exchange, evaporate, crystallize and dry.",
    "Lactic acid: ferment glucose, molasses or whey with Lactobacillus at 40-45 C, pH 5.5-6.5 held by CaCO3, anaerobic or microaerophilic, 2-4 days, with yeast extract or corn steep liquor as growth factors.",
    "Lactic acid pathway: glycolysis gives 2 pyruvate and lactate dehydrogenase reduces them with NADH to 2 lactic acid; overall C6H12O6 gives 2 CH3CHOHCOOH, yield 90-95 percent.",
    "Lactic acid recovery: heat the calcium lactate broth and filter with carbon, concentrate and crystallize, acidify with H2SO4, filter gypsum, then carbon, ion exchange and evaporation to a 50-88 percent solution.",
  ],
  production: [
    {"title":"Citric acid uses","text":"Food and drink acidulant and preservative (about 70 percent), effervescent tablets, anticoagulant citrate, detergent builder replacing phosphate, metal cleaning and cosmetics."},
    {"title":"Lactic acid uses","text":"Sourness and preservative in pickles, dairy and bakery, polylactic acid (PLA) bioplastic, Ringer lactate and skin products, leather tanning and ethyl lactate solvent."},
    {"title":"Process facts","text":"Citric acid yield is 70-90 percent of sugar used at over 100 g/L. Pellet mycelium of about 1 mm and a brief aeration stop reduces yield. Gypsum is the by-product of both processes."},
  ],
  keyPoints: [
    "Citric acid: Aspergillus niger, molasses, low Mn2+, high sugar, pH below 2, strongly aerobic, 5-10 days.",
    "Citrate accumulates because aconitase is limited and phosphofructokinase is not inhibited by citrate.",
    "Lactic acid: homofermentative Lactobacillus, lactate dehydrogenase, CaCO3 neutralizer, 40-45 C, anaerobic.",
    "Both acids are recovered as calcium salts followed by H2SO4, giving gypsum waste.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Citric: organism", '#3B82F6', "A. niger on treated molasses, sucrose, NH4 salts.", "28-30 C, pH 5-6 falling below 2, aerobic, pellets.", "Yeasts such as Yarrowia lipolytica also work.", "Name the strain and raw material."),
      node('n1', 170, 20, 130, 60, "Citric: pathway", '#EF4444', "Glycolysis to pyruvate, then acetyl-CoA plus oxaloacetate.", "Citrate synthase makes citrate; aconitase is low.", "Low Mn2+ and Fe, pH below 2 block the cycle.", "Say why citrate accumulates."),
      node('n2', 20, 110, 130, 60, "Citric: recovery", '#F59E0B', "Filter mycelium, add lime at 90 C.", "Calcium citrate then H2SO4, remove gypsum.", "Carbon, ion exchange, crystallize.", "Draw this flow diagram."),
      node('n3', 170, 110, 130, 60, "Lactic: organism", '#10B981', "L. delbrueckii, L. bulgaricus; Rhizopus oryzae gives L(+).", "Glucose, molasses or whey; CaCO3 buffer.", "40-45 C, anaerobic, 2-4 days.", "Use homofermentative strains only."),
      node('n4', 20, 200, 130, 60, "Lactic: pathway", '#8B5CF6', "Glycolysis gives 2 pyruvate.", "Lactate dehydrogenase uses NADH.", "C6H12O6 gives 2 lactic acid.", "Theoretical yield is 100 percent."),
      node('n5', 170, 200, 130, 60, "Lactic: recovery", '#3B82F6', "Calcium lactate is crystallized.", "Acidify with H2SO4 and filter gypsum.", "Carbon, ion exchange, concentrate.", "High purity by esterification."),
    ],
    edges: [],
    steps: [
      { title: "Citric: organism", text: "A. niger on treated molasses, sucrose, NH4 salts. 28-30 C, pH 5-6 falling below 2, aerobic, pellets.", highlight: ['n0'] },
      { title: "Citric: pathway", text: "Glycolysis to pyruvate, then acetyl-CoA plus oxaloacetate. Citrate synthase makes citrate; aconitase is low.", highlight: ['n1'] },
      { title: "Citric: recovery", text: "Filter mycelium, add lime at 90 C. Calcium citrate then H2SO4, remove gypsum.", highlight: ['n2'] },
      { title: "Lactic: organism", text: "L. delbrueckii, L. bulgaricus; Rhizopus oryzae gives L(+). Glucose, molasses or whey; CaCO3 buffer.", highlight: ['n3'] },
      { title: "Lactic: pathway", text: "Glycolysis gives 2 pyruvate. Lactate dehydrogenase uses NADH.", highlight: ['n4'] },
      { title: "Lactic: recovery", text: "Calcium lactate is crystallized. Acidify with H2SO4 and filter gypsum.", highlight: ['n5'] },
    ],
  },
};
