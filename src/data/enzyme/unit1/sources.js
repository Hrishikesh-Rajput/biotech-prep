import { node } from '../../cellbiology/unit4/node';

export default {
  id: "en-sources",
  title: "Sources of Enzymes",
  summary: "Plants, animals and microbes, and why microbes lead.",
  what: "Commercial enzymes come from three kinds of source: plants, animals and microorganisms. Plant sources include papain from papaya latex, bromelain from pineapple stem and malt amylase from germinated barley. Animal sources include trypsin and pancreatic lipase from the pancreas, pepsin from the stomach and rennet (chymosin) from the calf abomasum. Microbial sources are bacteria such as Bacillus, yeasts and moulds such as Aspergillus and Trichoderma. Microbes dominate industry because they grow fast on cheap media, are independent of season and climate, give high yields and are easy to improve by mutation or genetic engineering. They also offer enzymes that work at extreme temperature or pH, for example Taq polymerase from Thermus aquaticus. Enzymes can be extracellular, secreted into the medium and easy to recover (most amylases and proteases), or intracellular, held inside the cell and needing cell disruption (glucose isomerase, asparaginase).",
  why: "The source decides the cost, the yield and the number of purification steps needed.",
  history: [
    {"year":"1894","event":"Jokichi Takamine patents Taka-diastase made from Aspergillus oryzae."},
    {"year":"1988","event":"Heat-stable Taq polymerase is used in PCR."},
    {"year":"1990","event":"Recombinant chymosin made in microbes is approved as the first genetically engineered food enzyme."},
  ],
  now: "Most industrial enzymes are made by Bacillus and Aspergillus strains, many from recombinant hosts.",
  how: [
    "List what is needed: activity, stability at the process pH and temperature, and low cost.",
    "Choose a source: plant or animal tissue for traditional enzymes, microbes for most others.",
    "Screen microbes from soil, hot springs or compost for the needed activity.",
    "Improve the strain by mutation or by cloning the gene into a safe host such as Bacillus subtilis or Aspergillus niger.",
    "Decide if the enzyme is extracellular or intracellular, because this fixes the recovery method.",
  ],
  production: [
    {"title":"Plant enzymes","text":"Papain tenderises meat and clears beer haze; bromelain is used in digestive aids."},
    {"title":"Animal enzymes","text":"Trypsin is used in leather bating and cell culture; chymosin curdles milk for cheese."},
    {"title":"Microbial enzymes","text":"Amylases, proteases and lipases are added to detergents, bread and starch processing."},
  ],
  keyPoints: [
    "Microbes are preferred: fast growth, cheap media, high yield, no seasonal supply, genetic improvement.",
    "Extracellular enzymes are easier to purify because no cell breakage is needed.",
    "Intracellular enzymes need cell disruption and extra purification.",
    "Plant: papain, bromelain, ficin. Animal: trypsin, pepsin, chymosin. Microbial: amylase, protease, lipase.",
    "Thermophiles such as Thermus aquaticus give heat-stable enzymes.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Plant", '#3B82F6', "Papaya, pineapple, fig, malt.", "Enzymes are extracted from latex, stem or seeds.", "Papain, bromelain, ficin.", "Limited by season and land."),
      node('n1', 170, 20, 130, 60, "Animal", '#EF4444', "Pancreas, stomach, liver.", "Obtained as slaughterhouse by-products.", "Trypsin, pepsin, chymosin.", "Supply depends on animals."),
      node('n2', 20, 110, 130, 60, "Microbe", '#F59E0B', "Bacteria, yeasts, moulds.", "Grown in fermenters on cheap media.", "Bacillus amylase, Aspergillus glucoamylase.", "Main commercial source."),
      node('n3', 170, 110, 130, 60, "Extracellular", '#10B981', "Secreted into the broth.", "Remove cells and recover from liquid.", "Amylase, protease.", "Simple and cheap recovery."),
      node('n4', 20, 200, 130, 60, "Intracellular", '#8B5CF6', "Kept inside the cell.", "Break the cell and purify.", "Glucose isomerase, asparaginase.", "Costly recovery."),
    ],
    edges: [],
    steps: [
      { title: "Plant", text: "Papaya, pineapple, fig, malt. Enzymes are extracted from latex, stem or seeds.", highlight: ['n0'] },
      { title: "Animal", text: "Pancreas, stomach, liver. Obtained as slaughterhouse by-products.", highlight: ['n1'] },
      { title: "Microbe", text: "Bacteria, yeasts, moulds. Grown in fermenters on cheap media.", highlight: ['n2'] },
      { title: "Extracellular", text: "Secreted into the broth. Remove cells and recover from liquid.", highlight: ['n3'] },
      { title: "Intracellular", text: "Kept inside the cell. Break the cell and purify.", highlight: ['n4'] },
    ],
  },
};
