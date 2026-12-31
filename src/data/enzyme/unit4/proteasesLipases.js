import { node } from '../../cellbiology/unit4/node';

export default {
  id: "en-proteases-lipases",
  title: "Proteases and Lipases in Industry",
  summary: "Detergents, leather, cheese, baking and biodiesel with protease and lipase flow charts.",
  what: "Proteases hydrolyse peptide bonds and lipases hydrolyse ester bonds in fats, and together they make up a large part of industrial enzyme sales. Detergent proteases such as subtilisin from Bacillus species work at alkaline pH 9 to 11 and remove protein stains like blood and egg. In leather making, alkaline proteases help soaking, dehairing and bating, and they replace part of the toxic sodium sulphide. In cheese making, chymosin (rennin) cuts kappa-casein between Phe105 and Met106, so the milk curdles into curd and whey. In baking, fungal protease and amylase soften the dough, and lipases improve dough strength and crumb. Lipases work at an oil-water interface and, in low water, they run backwards to make esters, so immobilized Candida antarctica lipase B can make biodiesel by transesterifying oil with methanol into fatty acid methyl esters and glycerol.",
  why: "Protease and lipase processes replace harsh chemicals, save energy and give better products.",
  history: [
    {"year":"1960","event":"Novo introduces Alcalase, a Bacillus subtilisin, for biological detergents."},
    {"year":"1988","event":"Lipolase, a fungal lipase from Thermomyces lanuginosus, is the first detergent lipase."},
    {"year":"1990","event":"Recombinant chymosin made in microbes is approved for cheese making in the USA."},
  ],
  now: "Recombinant chymosin gives most of the cheese rennet, and lipase biodiesel is studied as a low-energy route.",
  how: [
    "Detergent: mix the alkaline protease granules with the detergent powder, and at the wash the enzyme breaks protein stains into soluble peptides.",
    "Leather: soak the hides, then use alkaline protease for dehairing and a trypsin-like protease for bating, which softens the skin.",
    "Cheese: warm the milk, add chymosin to cut kappa-casein, and let the casein micelles clot, then cut the curd and drain the whey.",
    "Biodiesel: mix oil with methanol and immobilized lipase and add the methanol in steps because too much methanol inactivates the enzyme.",
    "Separate the layers to get the methyl ester biodiesel on top and glycerol below.",
    "Worked equation: 1 triglyceride plus 3 CH3OH gives 3 fatty acid methyl esters plus 1 glycerol.",
  ],
  production: [
    {"title":"Detergents","text":"Proteases, lipases, amylases and cellulases remove stains at low wash temperature."},
    {"title":"Food","text":"Chymosin for cheese, protease and lipase in baking, papain for meat tenderising and beer chill-proofing."},
    {"title":"Leather and fuel","text":"Enzymatic dehairing and bating cut chemical waste, and lipase biodiesel handles oils rich in free fatty acids."},
  ],
  keyPoints: [
    "Subtilisin is an alkaline serine protease and is the main detergent protease.",
    "Chymosin cuts kappa-casein at the Phe105-Met106 bond to clot milk.",
    "Lipase acts at the oil-water interface and in low water does esterification and transesterification.",
    "Biodiesel is a fatty acid methyl ester; glycerol is the by-product.",
    "Methanol is added in steps because it can inactivate the lipase.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Detergent protease", '#3B82F6', "Alkaline subtilisin.", "Active at pH 9 to 11 and in surfactant.", "Removes blood and egg stains.", "Added as granules to prevent dust."),
      node('n1', 50, 74, 220, 40, "Leather protease", '#EF4444', "Dehairing and bating enzymes.", "Loosen hair and soften skin.", "Replaces some sodium sulphide.", "Less polluted water."),
      node('n2', 50, 138, 220, 40, "Cheese chymosin", '#F59E0B', "Clots milk.", "Cuts kappa-casein at Phe105-Met106.", "Recombinant chymosin.", "Curd then whey."),
      node('n3', 50, 202, 220, 40, "Baking enzymes", '#10B981', "Protease, amylase and lipase.", "Soften gluten and feed yeast.", "Bread dough.", "Better volume and crumb."),
      node('n4', 50, 266, 220, 40, "Biodiesel lipase", '#8B5CF6', "Transesterification of oil.", "Oil plus methanol with immobilized lipase.", "Candida antarctica lipase B.", "Gives methyl esters and glycerol."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Detergent protease", text: "Alkaline subtilisin. Active at pH 9 to 11 and in surfactant.", highlight: ['n0'] },
      { title: "Leather protease", text: "Dehairing and bating enzymes. Loosen hair and soften skin.", highlight: ['n1'] },
      { title: "Cheese chymosin", text: "Clots milk. Cuts kappa-casein at Phe105-Met106.", highlight: ['n2'] },
      { title: "Baking enzymes", text: "Protease, amylase and lipase. Soften gluten and feed yeast.", highlight: ['n3'] },
      { title: "Biodiesel lipase", text: "Transesterification of oil. Oil plus methanol with immobilized lipase.", highlight: ['n4'] },
    ],
  },
};
