import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bp-introduction",
  title: "Introduction to Bioprocess Engineering",
  summary: "From raw material to product, upstream and downstream.",
  what: "Bioprocess engineering applies chemical engineering ideas to processes that use living cells or enzymes to make useful products. A bioprocess starts with raw materials such as molasses, starch or corn steep liquor. These are made into a sterile medium and fed to a bioreactor (fermenter) that holds the cells. Everything before and including the reactor is called upstream processing: media preparation, sterilisation, inoculum build-up and the fermentation itself. Everything after the reactor is downstream processing: separating cells, breaking cells if needed, concentrating, purifying and finishing the product. Products include biomass (baker's yeast, single cell protein), primary metabolites (ethanol, citric acid, amino acids), secondary metabolites (penicillin), enzymes, vaccines and recombinant proteins such as insulin. The engineer designs, scales up and controls the whole chain so that the product is made safely, at the right quality and at an acceptable cost.",
  why: "It turns a laboratory culture into a reliable large-scale industrial process.",
  history: [
    {"year":"1857","event":"Pasteur shows that fermentation is carried out by living microbes."},
    {"year":"1897","event":"Buchner shows that a cell-free yeast extract can ferment sugar."},
    {"year":"1940s","event":"Deep-tank aerated fermentation makes penicillin in large amounts during the war years."},
  ],
  now: "Modern bioprocesses make monoclonal antibodies, vaccines and recombinant proteins in tightly controlled and validated plants.",
  how: [
    "Select the organism and raw materials and prepare the medium.",
    "Sterilise the medium and the bioreactor.",
    "Build up the inoculum from a stock culture in stages of increasing volume.",
    "Run the fermentation while controlling pH, temperature, oxygen and feed.",
    "Separate the cells from the broth, then recover the product.",
    "Purify, formulate and package the product with quality testing.",
  ],
  production: [
    {"title":"Food and beverage","text":"Baker's yeast, beer, wine, curd, vinegar and citric acid are made by fermentation."},
    {"title":"Medicine","text":"Antibiotics, vaccines and recombinant insulin are made in bioreactors."},
    {"title":"Industry and fuel","text":"Enzymes for detergents and bioethanol are produced on a very large scale."},
  ],
  keyPoints: [
    "Upstream means all steps before the end of the fermentation; downstream means recovery and purification after it.",
    "Downstream processing often costs more than the fermentation itself.",
    "Products can be cells, primary metabolites, secondary metabolites, enzymes or recombinant proteins.",
    "Bioprocess engineering joins biology, chemistry and engineering: kinetics, transport, design and control.",
    "A bioprocess is run as batch, fed-batch or continuous operation.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Raw materials", '#3B82F6', "Carbon, nitrogen and mineral sources.", "Molasses, starch hydrolysate, corn steep liquor.", "Molasses for yeast.", "Cheap raw material lowers cost."),
      node('n1', 50, 74, 220, 40, "Medium preparation", '#EF4444', "Mixing nutrients in water.", "Weigh, dissolve, adjust pH.", "Production medium tank.", "Followed by sterilisation."),
      node('n2', 50, 138, 220, 40, "Sterilisation", '#F59E0B', "Kills all contaminants.", "Heat for the medium; filters for air.", "Steam at 121 °C.", "Do not let contamination in."),
      node('n3', 50, 202, 220, 40, "Inoculum and bioreactor", '#10B981', "Cells grow and make the product.", "Seed stages, then the production vessel with control.", "Stirred tank fermenter.", "This is the upstream core."),
      node('n4', 50, 266, 220, 40, "Cell separation", '#8B5CF6', "Removes the cells from broth.", "Filtration or centrifugation.", "Mycelium filtered off.", "First downstream step."),
      node('n5', 50, 330, 220, 40, "Purification and finishing", '#3B82F6', "Concentrates and purifies the product.", "Extraction, chromatography, drying.", "Crystallised penicillin.", "Quality control at the end."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Raw materials", text: "Carbon, nitrogen and mineral sources. Molasses, starch hydrolysate, corn steep liquor.", highlight: ['n0'] },
      { title: "Medium preparation", text: "Mixing nutrients in water. Weigh, dissolve, adjust pH.", highlight: ['n1'] },
      { title: "Sterilisation", text: "Kills all contaminants. Heat for the medium; filters for air.", highlight: ['n2'] },
      { title: "Inoculum and bioreactor", text: "Cells grow and make the product. Seed stages, then the production vessel with control.", highlight: ['n3'] },
      { title: "Cell separation", text: "Removes the cells from broth. Filtration or centrifugation.", highlight: ['n4'] },
      { title: "Purification and finishing", text: "Concentrates and purifies the product. Extraction, chromatography, drying.", highlight: ['n5'] },
    ],
  },
};
