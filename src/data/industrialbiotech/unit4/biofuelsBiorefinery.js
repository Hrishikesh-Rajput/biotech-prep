import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ib-biofuels-biorefinery",
  title: "Biofuels and the Biorefinery Concept",
  summary: "Turning biomass into fuels, chemicals and power in one integrated plant.",
  what: "A biofuel is a fuel made from recent biological material (biomass) instead of fossil carbon. The main types are bioethanol (yeast ferments sugars from sugarcane juice, molasses or starch), biodiesel (vegetable oil or fat reacted with methanol to give fatty acid methyl esters, FAME, plus glycerol), biogas (methane about 55 to 65 percent and CO2, made by anaerobic digestion) and biobutanol (acetone-butanol-ethanol fermentation by Clostridium). Biofuels are grouped in generations: first generation uses food crops (sugarcane, maize, oilseeds), second generation uses non-food lignocellulose such as straw and bagasse, third generation uses algae, and fourth generation uses engineered organisms. Lignocellulose has cellulose (about 35 to 50 percent), hemicellulose (20 to 35 percent) and lignin (10 to 25 percent), so it needs pretreatment, then enzymes (cellulases) to free sugars, then fermentation. A biorefinery is a plant that, like a petroleum refinery, converts biomass into many products: fuels, power and heat, and chemicals, so that waste of one step is the feed of the next. Platform routes are the sugar platform (sugars to ethanol, organic acids), the syngas platform (gasification to CO and H2) and the biogas platform; lignin and glycerol are valuable by-products. The aim is zero waste, higher profit per tonne of biomass, and lower net CO2, since the CO2 released was fixed by the plant earlier. Theoretical ethanol yield follows C6H12O6 to 2 C2H5OH + 2 CO2, that is 0.511 g ethanol per g glucose (92 / 180). Detailed fermentation engineering of fuels is dealt with in environmental biotechnology; here the focus is the integrated concept.",
  why: "Biorefineries replace single-product plants with multi-product plants, which improves economics and reduces imports of crude oil.",
  history: [
    {"year":"1900","event":"Rudolf Diesel runs an engine on peanut oil at the Paris World Fair."},
    {"year":"1975","event":"Brazil launches the Proalcool programme for sugarcane ethanol fuel."},
    {"year":"2018","event":"India issues the National Policy on Biofuels, promoting ethanol blending and second generation fuels."},
  ],
  now: "Indian sugar mills and distilleries are adding ethanol units, and second generation plants using paddy straw and bagasse are being set up.",
  how: [
    "Collect and prepare biomass (cut, dry, mill) from crops, residues or wastes.",
    "Pretreat lignocellulose with steam, dilute acid or alkali to open the lignin and expose cellulose.",
    "Saccharify with cellulase enzymes to release glucose and xylose.",
    "Ferment sugars with yeast to ethanol, or with other microbes to acids and solvents; recover product by distillation.",
    "Use residues: lignin burnt for power, biogas from slops, glycerol from biodiesel sold as a chemical.",
    "Worked example: 1000 kg glucose gives at most 1000 x 0.511 = 511 kg ethanol. If the real yield is 90 percent of theory, the plant gets 0.9 x 511 = 460 kg of ethanol.",
  ],
  production: [
    {"title":"Fuel blending","text":"Ethanol is blended with petrol (E10, E20 means 10 or 20 percent ethanol) and biodiesel with diesel (B5, B20)."},
    {"title":"Integrated sugar mill","text":"Cane gives sugar, molasses for ethanol, bagasse for power and press mud as manure."},
    {"title":"Platform chemicals","text":"Sugars and glycerol are converted to lactic acid, succinic acid and 1,3-propanediol in a biorefinery."},
  ],
  keyPoints: [
    "Biofuels: bioethanol, biodiesel (transesterification gives FAME + glycerol), biogas (about 55 to 65 percent methane), biobutanol.",
    "Generations: 1st food crops, 2nd lignocellulose, 3rd algae, 4th engineered organisms.",
    "Lignocellulose = cellulose + hemicellulose + lignin; steps: pretreatment, saccharification, fermentation.",
    "Biorefinery = many products (fuel, power, chemicals) from biomass; theoretical ethanol yield 0.511 g per g glucose.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Biomass feed", '#3B82F6', "Crops, residues, wastes.", "Collect, mill, store.", "Bagasse, straw.", "Name feedstocks."),
      node('n1', 170, 20, 130, 60, "Pretreatment", '#EF4444', "Opens the lignin shield.", "Steam, acid or alkali.", "Steam explosion.", "Say why it is needed."),
      node('n2', 20, 110, 130, 60, "Saccharification", '#F59E0B', "Cellulose to sugars.", "Cellulase enzymes.", "Glucose, xylose.", "Name the enzyme."),
      node('n3', 170, 110, 130, 60, "Fermentation", '#10B981', "Sugars to products.", "Yeast or bacteria.", "Ethanol, acids.", "Give equation."),
      node('n4', 20, 200, 130, 60, "Fuels and power", '#8B5CF6', "Main outputs.", "Distil ethanol; burn lignin.", "E20 petrol.", "Mention blending."),
      node('n5', 170, 200, 130, 60, "Chemicals", '#3B82F6', "Value added outputs.", "Convert platform sugars.", "Lactic, succinic acid.", "Link to bioplastics."),
    ],
    edges: [],
    steps: [
      { title: "Biomass feed", text: "Crops, residues, wastes. Collect, mill, store.", highlight: ['n0'] },
      { title: "Pretreatment", text: "Opens the lignin shield. Steam, acid or alkali.", highlight: ['n1'] },
      { title: "Saccharification", text: "Cellulose to sugars. Cellulase enzymes.", highlight: ['n2'] },
      { title: "Fermentation", text: "Sugars to products. Yeast or bacteria.", highlight: ['n3'] },
      { title: "Fuels and power", text: "Main outputs. Distil ethanol; burn lignin.", highlight: ['n4'] },
      { title: "Chemicals", text: "Value added outputs. Convert platform sugars.", highlight: ['n5'] },
    ],
  },
};
