import { node } from '../../cellbiology/unit4/node';

export default {
  id: "eb-biogas-bioethanol",
  title: "Biogas and Bioethanol",
  summary: "Fuels made from wastes and plant sugars by microbes.",
  what: "Biogas and bioethanol are two renewable fuels made by microbes from biomass, so they cut waste and fossil fuel use together. Biogas is a mixture of about 55 to 70 percent methane and 30 to 45 percent carbon dioxide with traces of hydrogen sulphide, made when mixed microbes digest organic waste without oxygen. Typical feedstocks are cattle dung, sewage sludge, crop residues, food waste and water hyacinth. Digestion has four stages: hydrolysis, acidogenesis, acetogenesis and methanogenesis, and the methanogens are archaea such as Methanobacterium and Methanosarcina. Bioethanol is made when yeast, mainly Saccharomyces cerevisiae, ferments sugars to ethanol and carbon dioxide. Feedstocks are sugar crops (sugarcane juice, molasses), starch crops (maize, cassava) and lignocellulosic waste (straw, bagasse) that needs pretreatment and cellulase before fermentation. Products are biogas for cooking and power, digested slurry as rich manure, and ethanol that is blended with petrol.",
  why: "They turn waste into clean energy, cut methane release from dumps and lower the carbon emitted by fuels.",
  history: [
    {"year":"1808","event":"Humphry Davy produces methane from cattle manure."},
    {"year":"1859","event":"First biogas digester in India is built at a leper colony in Bombay."},
    {"year":"1975","event":"Brazil starts the Proalcool programme to blend ethanol into fuel."},
  ],
  now: "India blends ethanol with petrol (E20 target) and runs millions of family biogas plants and bio-CNG units.",
  how: [
    "Collect and prepare feedstock: mix cattle dung with water in about 1:1 ratio for a household plant.",
    "Feed the slurry into an airtight digester kept at 30 to 40 °C (mesophilic) for about 30 to 40 days.",
    "Microbes hydrolyse polymers, make fatty acids, then acetate, H2 and CO2, and methanogens form CH4 (CH3COOH gives CH4 + CO2).",
    "Collect gas in a floating drum or fixed dome (KVIC, Janata and Deenbandhu models); remove digested slurry as manure.",
    "Ethanol: mill and hydrolyse feedstock to sugars, ferment with yeast at 30 °C for 1 to 3 days (C6H12O6 gives 2 C2H5OH + 2 CO2).",
    "Distil to about 95 percent ethanol, then dehydrate with molecular sieves to over 99 percent for blending. Example: 100 g glucose gives at most about 51 g ethanol (yield 0.51 g per g).",
  ],
  production: [
    {"title":"Rural energy","text":"A family biogas plant gives cooking gas and manure, and replaces firewood and LPG."},
    {"title":"Waste treatment","text":"Sewage plants and dairies digest sludge and effluent to cut pollution and produce power."},
    {"title":"Transport fuel","text":"Ethanol is blended with petrol; purified biogas (bio-CNG) fuels vehicles."},
  ],
  keyPoints: [
    "Biogas is mainly methane (55 to 70 percent) plus CO2; methanogens are strict anaerobic archaea.",
    "Four stages: hydrolysis, acidogenesis, acetogenesis, methanogenesis.",
    "Theoretical ethanol yield from glucose is 0.511 g per g (two ethanol and two CO2 per glucose).",
    "Ethanol and water form an azeotrope near 95 percent, so molecular sieves are needed for anhydrous ethanol.",
    "Lignocellulosic (second generation) ethanol uses waste but needs costly pretreatment.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Feedstock", '#3B82F6', "Dung, sludge, crop waste, sugar or starch.", "Collect, shred and mix with water.", "Cattle dung, molasses.", "Name feedstock for each fuel."),
      node('n1', 50, 74, 220, 40, "Pretreatment", '#EF4444', "Make polymers digestible.", "Mill, steam, acid or cellulase.", "Starch to glucose.", "Needed for cellulosic ethanol."),
      node('n2', 50, 138, 220, 40, "Digestion or fermentation", '#F59E0B', "Anaerobic microbial conversion.", "Methanogens or yeast act on substrate.", "CH4 or ethanol.", "Four biogas stages."),
      node('n3', 50, 202, 220, 40, "Separation", '#10B981', "Collect product.", "Gas holder or distillation.", "Floating drum, still.", "Azeotrope near 95 percent."),
      node('n4', 50, 266, 220, 40, "Products and slurry", '#8B5CF6', "Fuel plus by-products.", "Burn gas, blend ethanol, use slurry as manure.", "Bio-CNG, E20.", "Mention manure value."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Feedstock", text: "Dung, sludge, crop waste, sugar or starch. Collect, shred and mix with water.", highlight: ['n0'] },
      { title: "Pretreatment", text: "Make polymers digestible. Mill, steam, acid or cellulase.", highlight: ['n1'] },
      { title: "Digestion or fermentation", text: "Anaerobic microbial conversion. Methanogens or yeast act on substrate.", highlight: ['n2'] },
      { title: "Separation", text: "Collect product. Gas holder or distillation.", highlight: ['n3'] },
      { title: "Products and slurry", text: "Fuel plus by-products. Burn gas, blend ethanol, use slurry as manure.", highlight: ['n4'] },
    ],
  },
};
