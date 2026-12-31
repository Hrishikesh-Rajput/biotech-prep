import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bi-systems-biology",
  title: "Systems Biology: Networks, Pathways and Metabolic Modelling",
  summary: "Studying the cell as a connected system rather than single genes.",
  what: "Systems biology studies how parts of a cell, such as genes, proteins and metabolites, interact to give the behaviour of the whole system. Biological networks are drawn as graphs: nodes are molecules and edges are interactions. Types include protein-protein interaction networks, gene regulatory networks, signalling networks and metabolic networks. Important network measures are degree (number of links of a node), hubs (nodes with very high degree), clustering coefficient and shortest path length. Many biological networks are scale-free, with a few hubs and many nodes of low degree, and hub proteins are more often essential. Network motifs, such as the feed-forward loop, are small patterns that occur more often than by chance (Alon). Pathways are curated in databases such as KEGG and Reactome, and interactions in STRING and BioGRID; networks are viewed and analysed in Cytoscape. Models are written in the SBML format. Metabolic modelling builds a genome-scale reconstruction from the annotated genome and writes it as a stoichiometric matrix S, where rows are metabolites and columns are reactions. Flux balance analysis (FBA) assumes steady state, S times v = 0, where v is the vector of reaction fluxes, and finds fluxes that maximise an objective such as biomass growth within upper and lower flux bounds by linear programming. Dynamic models use ordinary differential equations, and Boolean models give each gene an on or off state.",
  why: "Many diseases and traits arise from changes in networks, so system level models can predict effects that single gene studies miss.",
  history: [
    {"year":"1999","event":"Barabasi and Albert describe scale-free networks and growth with preferential attachment."},
    {"year":"2002","event":"Milo, Alon and colleagues report network motifs in biological networks."},
    {"year":"2012","event":"Karr and co-workers publish a whole-cell computational model of Mycoplasma genitalium."},
  ],
  now: "Genome-scale metabolic models and network analysis guide metabolic engineering, drug target search and microbiome studies.",
  how: [
    "Collect data on genes, proteins and interactions from databases such as KEGG, STRING and Reactome.",
    "Build the network as nodes and edges and load it in Cytoscape.",
    "Calculate degree, hubs, clustering coefficient and shortest paths, and look for modules and motifs.",
    "For metabolism, reconstruct reactions from the annotated genome and write the stoichiometric matrix S.",
    "Run FBA: set steady state S v = 0, set flux bounds, choose the objective (biomass) and solve by linear programming.",
    "Simulate gene knockouts by setting a flux to zero and check whether growth falls, which predicts essential genes.",
  ],
  production: [
    {"title":"Metabolic engineering","text":"FBA on E. coli models suggests knockouts that raise yield of a product."},
    {"title":"Drug target discovery","text":"Hubs and essential nodes in pathogen networks are proposed as targets."},
    {"title":"Disease networks","text":"Network modules link disease genes that were not obvious one by one."},
  ],
  keyPoints: [
    "Network = nodes (molecules) and edges (interactions); hub = node with very high degree.",
    "Scale-free networks have few hubs and many low-degree nodes.",
    "FBA: S v = 0 at steady state, maximise an objective by linear programming within flux bounds.",
    "SBML is the standard exchange format for models; Cytoscape visualises networks.",
    "KEGG and Reactome give pathways; STRING and BioGRID give interactions.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Network data", '#3B82F6', "Interactions from databases and experiments.", "Collect from STRING, BioGRID, KEGG.", "Protein interaction list.", "Edges can be directed or not."),
      node('n1', 50, 74, 220, 40, "Network analysis", '#EF4444', "Describes network structure.", "Degree, hubs, clustering coefficient, motifs.", "Hub protein with 100 links.", "Hubs are often essential."),
      node('n2', 50, 138, 220, 40, "Pathway view", '#F59E0B', "Shows genes in known pathways.", "Map genes onto KEGG or Reactome maps.", "Glycolysis map.", "Use enrichment to rank pathways."),
      node('n3', 50, 202, 220, 40, "Metabolic model", '#10B981', "Matrix of reactions.", "Reconstruct from genome; matrix S.", "E. coli genome-scale model.", "Rows metabolites, columns reactions."),
      node('n4', 50, 266, 220, 40, "Flux balance analysis", '#8B5CF6', "Predicts fluxes and growth.", "S v = 0, bounds, objective, linear programming.", "Growth after gene knockout.", "Needs no kinetic constants."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Network data", text: "Interactions from databases and experiments. Collect from STRING, BioGRID, KEGG.", highlight: ['n0'] },
      { title: "Network analysis", text: "Describes network structure. Degree, hubs, clustering coefficient, motifs.", highlight: ['n1'] },
      { title: "Pathway view", text: "Shows genes in known pathways. Map genes onto KEGG or Reactome maps.", highlight: ['n2'] },
      { title: "Metabolic model", text: "Matrix of reactions. Reconstruct from genome; matrix S.", highlight: ['n3'] },
      { title: "Flux balance analysis", text: "Predicts fluxes and growth. S v = 0, bounds, objective, linear programming.", highlight: ['n4'] },
    ],
  },
};
