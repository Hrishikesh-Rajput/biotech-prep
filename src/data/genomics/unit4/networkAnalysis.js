import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gp-network-analysis",
  title: "Systems Biology and Network Analysis",
  summary: "Treating the cell as a network of interacting parts and analysing its structure with simple graph measures.",
  what: "Systems biology studies a living system as a whole, by measuring all parts, building a mathematical model and testing its predictions, instead of studying one gene at a time. Biological networks are drawn as graphs: nodes are genes, proteins or metabolites, and edges are interactions between them. Networks may be undirected (protein-protein interaction) or directed (a transcription factor regulating a gene, or a metabolic reaction). The degree of a node is the number of edges it has. Many biological networks are scale-free, meaning a few hub nodes have very many links while most nodes have few, so the degree distribution follows a power law. Hubs are often essential, and removing a hub harms the network more than removing a random node. The clustering coefficient measures how strongly the neighbours of a node are linked to each other, and groups of densely linked nodes form modules that often work in one pathway or one complex. Small wiring patterns that appear more often than expected by chance are called network motifs, such as the feed-forward loop and negative autoregulation described by Uri Alon. Models can be built bottom-up from known mechanisms using differential equations, or top-down from large data sets; flux balance analysis predicts metabolic fluxes in a genome-scale metabolic model by assuming steady state. Software such as Cytoscape is used to draw and analyse the networks.",
  why: "Network thinking explains how thousands of parts give robust cell behaviour and points to hubs and modules that make good drug targets.",
  history: [
    {"year":"1999","event":"Barabasi and Albert describe scale-free networks."},
    {"year":"2000","event":"Leroy Hood and colleagues found the Institute for Systems Biology in Seattle."},
    {"year":"2002","event":"Milo, Alon and colleagues identify network motifs in transcription networks."},
  ],
  now: "Genome-scale metabolic models and patient-specific networks are used to predict drug targets and disease modules.",
  how: [
    "Collect interaction data from experiments or databases and list nodes and edges.",
    "Draw the graph in a tool such as Cytoscape and calculate measures: degree, clustering coefficient, betweenness.",
    "Formula: the average degree is k = 2E / N, where E is the number of edges and N is the number of nodes (each edge adds one to the degree of two nodes). Worked example: a network of 5 nodes and 6 edges has an average degree of 12 / 5 = 2.4.",
    "Formula: the clustering coefficient of a node is C = 2e / (k(k - 1)), where k is its number of neighbours and e the number of links among those neighbours. Worked example: a node with 4 neighbours having 3 links among them has C = 6 / 12 = 0.5.",
    "Find hubs (highest degree), bottlenecks (highest betweenness) and modules, and look for motifs.",
    "Build a model, simulate a perturbation such as a gene knockout, and compare the prediction with an experiment.",
  ],
  production: [
    {"title":"Drug target discovery","text":"Hubs and bottlenecks of a disease network are tested as targets, and network-based drug repurposing links known drugs to new disease modules."},
    {"title":"Metabolic engineering","text":"Flux balance analysis of a genome-scale model predicts which gene knockouts raise the yield of a product in E. coli or yeast."},
    {"title":"Disease gene prioritisation","text":"Genes close to known disease genes in the interactome are ranked as likely candidates."},
  ],
  keyPoints: [
    "Network = nodes plus edges; undirected for interactions, directed for regulation and reactions.",
    "Scale-free networks have a few hubs and many low-degree nodes; the degree distribution follows a power law; hubs are often essential.",
    "Average degree = 2E / N; clustering coefficient C = 2e / (k(k - 1)).",
    "Motifs such as the feed-forward loop and negative autoregulation appear more often than chance and have set functions.",
    "Flux balance analysis assumes steady state and optimises an objective such as biomass; Cytoscape is the standard viewer.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Collect data", '#3B82F6', "Interactions and expression from many sources.", "High-throughput experiments and databases.", "BioGRID, STRING.", "Systems biology is data first."),
      node('n1', 50, 74, 220, 40, "Build the graph", '#EF4444', "Nodes and edges.", "Directed or undirected.", "Protein interaction network.", "Name the node and edge types."),
      node('n2', 50, 138, 220, 40, "Measure topology", '#F59E0B', "Degree, clustering, betweenness.", "Calculate in Cytoscape.", "Hub with high degree.", "Know the two formulas."),
      node('n3', 50, 202, 220, 40, "Find modules", '#10B981', "Dense groups of nodes.", "Clustering algorithms.", "A complex or pathway.", "Modules are functional units."),
      node('n4', 50, 266, 220, 40, "Model and simulate", '#8B5CF6', "Equations or FBA.", "Change one node and predict.", "Gene knockout.", "Compare with experiment."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Collect data", text: "Interactions and expression from many sources. High-throughput experiments and databases.", highlight: ['n0'] },
      { title: "Build the graph", text: "Nodes and edges. Directed or undirected.", highlight: ['n1'] },
      { title: "Measure topology", text: "Degree, clustering, betweenness. Calculate in Cytoscape.", highlight: ['n2'] },
      { title: "Find modules", text: "Dense groups of nodes. Clustering algorithms.", highlight: ['n3'] },
      { title: "Model and simulate", text: "Equations or FBA. Change one node and predict.", highlight: ['n4'] },
    ],
  },
};
