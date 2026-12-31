import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ib-raw-materials-media",
  title: "Raw Materials and Media Economics",
  summary: "Molasses, corn steep liquor, whey and agro waste as cheap feedstocks.",
  what: "Raw materials are a large part of the cost of a fermentation product, so industry chooses cheap, plentiful, steady-quality feedstocks instead of pure chemicals. Carbon sources include molasses, starch and glucose syrup, whey and lignocellulosic agro waste. Molasses is the dark syrup left after sugar crystallisation from sugar cane or beet; it holds about half sugar by weight, mainly sucrose, and is used for yeast, ethanol and citric acid. Corn steep liquor (CSL) is a by-product of corn wet milling and is a rich cheap source of amino acids, peptides, vitamins and minerals; it was used for penicillin production in the 1940s. Whey is the liquid left after cheese making and holds lactose at about 5 percent, with proteins and salts; it is used for lactose-fermenting yeast, lactic acid and ethanol. Agro waste such as bagasse, straw, husks and wood is lignocellulose that needs pretreatment and enzymes before microbes can use it. Nitrogen comes from soybean meal, ammonium salts, urea and yeast extract; salts and trace metals complete the medium. Media economics also asks whether the material is available all year, how much it costs to transport, whether it varies from batch to batch and whether it carries inhibitors or heavy metals. The cheapest medium that still gives good yield is the best medium.",
  why: "Medium cost often decides whether a bioprocess is profitable against a chemical route.",
  history: [
    {"year":"1940s","event":"Corn steep liquor is found to boost penicillin yield (Moyer and Coghill)."},
    {"year":"1950s","event":"Molasses becomes the standard feedstock for citric acid and baker's yeast."},
    {"year":"1970s","event":"Oil crises increase interest in agro waste and renewable feedstocks for ethanol."},
  ],
  now: "Cheap non-food biomass and waste streams are being tested to cut cost and avoid food versus fuel conflict.",
  how: [
    "List the nutrient needs of the strain: carbon, nitrogen, minerals and growth factors.",
    "Find cheap sources that supply them, for example molasses for carbon and CSL for nitrogen and vitamins.",
    "Check cost per kg of usable sugar, supply, storage, variability and inhibitors.",
    "Test them in shake flasks and then pilot scale and optimise with statistical designs.",
    "Pretreat if needed: dilute molasses, clarify it, or hydrolyse lignocellulose with acid or enzymes.",
  ],
  production: [
    {"title":"Molasses","text":"Feed for baker's yeast, ethanol and citric acid plants."},
    {"title":"Whey","text":"Converted by Kluyveromyces to ethanol or used for lactic acid."},
    {"title":"Agro waste","text":"Straw and bagasse are hydrolysed to sugars for second generation ethanol."},
  ],
  keyPoints: [
    "Molasses is about 50 percent sugar, mostly sucrose; it is cheap but variable and may need treatment.",
    "CSL supplies nitrogen, amino acids, vitamins and minerals.",
    "Whey is rich in lactose; it is a waste with disposal cost, so it is a cheap feedstock.",
    "Lignocellulose needs pretreatment and cellulase before fermentation.",
    "Medium choice balances cost, supply, quality and product yield.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Molasses", '#3B82F6', "Cane or beet syrup.", "Dilute and clarify.", "Yeast and citric acid.", "About half sugar."),
      node('n1', 50, 74, 220, 40, "Corn steep liquor", '#EF4444', "Corn milling by-product.", "Add as N source.", "Penicillin medium.", "Amino acids, vitamins."),
      node('n2', 50, 138, 220, 40, "Whey", '#F59E0B', "Cheese waste.", "Use lactose-fermenting strain.", "Ethanol and lactic acid.", "About 5 percent lactose."),
      node('n3', 50, 202, 220, 40, "Starch syrup", '#10B981', "Hydrolysed starch.", "Amylase gives glucose.", "Enzymes, ethanol.", "High sugar, clean."),
      node('n4', 50, 266, 220, 40, "Agro waste", '#8B5CF6', "Straw, bagasse.", "Pretreat and hydrolyse.", "Second generation ethanol.", "Lignocellulose."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Molasses", text: "Cane or beet syrup. Dilute and clarify.", highlight: ['n0'] },
      { title: "Corn steep liquor", text: "Corn milling by-product. Add as N source.", highlight: ['n1'] },
      { title: "Whey", text: "Cheese waste. Use lactose-fermenting strain.", highlight: ['n2'] },
      { title: "Starch syrup", text: "Hydrolysed starch. Amylase gives glucose.", highlight: ['n3'] },
      { title: "Agro waste", text: "Straw, bagasse. Pretreat and hydrolyse.", highlight: ['n4'] },
    ],
  },
};
