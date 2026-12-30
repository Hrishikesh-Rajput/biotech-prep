import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bp-culture-modes",
  title: "Batch, Fed-batch and Continuous Culture",
  summary: "Ways to run a bioreactor.",
  what: "A bioreactor can be run in three main modes. In batch culture nothing is added or removed except air, so conditions change with time. In fed-batch, medium is added during the run without removal of broth, so volume rises and substrate stays low; this avoids overflow metabolism and substrate inhibition. In continuous culture the feed enters and broth leaves at the same flow rate F. The dilution rate is D = F/V (per hour). In a chemostat, D is set by the operator and S0 is limiting. At steady state dX/dt = 0, so μ = D, giving S = Ks D/(μmax - D) and X = Y(S0 - S). Cell productivity is DX, g/(L h). If D exceeds Dcrit = μmax S0/(Ks + S0), cells are washed out. A turbidostat holds biomass (turbidity) constant by adjusting feed, so D = μ. Cell recycle returns cells to the reactor, giving a higher X and a higher productivity.",
  why: "The mode decides productivity, control and contamination risk, and so the cost of the product.",
  history: [
    {"year":"1950","event":"Monod, and independently Novick and Szilard, describe the chemostat."},
    {"year":"1950s","event":"Continuous cultures become a research tool to study microbial physiology at fixed growth rates."},
    {"year":"1900s","event":"Fed-batch sugar feeding is used in baker's yeast production to avoid ethanol formation."},
  ],
  now: "Fed-batch is the main industrial mode for antibiotics and recombinant proteins; chemostats are used for research and in some bulk processes.",
  how: [
    "Batch: charge the medium, inoculate, and harvest at the end. The mass balance is dX/dt = μX.",
    "Fed-batch: feed concentrated substrate. For a constant S and exponential growth the feed rate is F = μ X V/(Y S0).",
    "Chemostat: dX/dt = (μ - D)X. At steady state μ = D.",
    "Steady state: S = Ks D/(μmax - D), X = Y(S0 - S). Washout occurs for D above Dcrit = μmax S0/(Ks + S0).",
    "Productivity DX is highest at Dopt = μmax[1 - sqrt(Ks/(Ks + S0))], a little below Dcrit.",
    "Worked example: μmax = 0.5 per h, Ks = 0.2 g/L, S0 = 10 g/L, Y = 0.5 g/g, D = 0.25 per h. S = 0.2 x 0.25/(0.5 - 0.25) = 0.2 g/L. X = 0.5 x (10 - 0.2) = 4.9 g/L. DX = 0.25 x 4.9 = 1.2 g/(L h). Dcrit = 0.5 x 10/10.2 = 0.49 per h.",
  ],
  production: [
    {"title":"Antibiotics","text":"Fed-batch gives control of growth and product."},
    {"title":"Single-cell protein and effluent plants","text":"Continuous operation for steady output."},
    {"title":"Research","text":"Chemostats give cells at a set growth rate."},
  ],
  keyPoints: [
    "D = F/V. Residence time = 1/D.",
    "Steady-state chemostat: μ = D, X = Y(S0 - S), S = Ks D/(μmax - D).",
    "Washout when D is above Dcrit = μmax S0/(Ks + S0), about μmax for S0 much greater than Ks.",
    "Productivity of cells = DX; maximum at Dopt.",
    "Turbidostat keeps X constant; chemostat keeps S limiting and D constant.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Batch", '#3B82F6', "Closed system.", "Lag, log, stationary phases.", "Wine, many enzymes.", "Simple, low risk."),
      node('n1', 170, 20, 130, 60, "Fed-batch", '#EF4444', "Feed with no outflow.", "Feed rate controls μ.", "Penicillin, yeast.", "Volume increases."),
      node('n2', 20, 110, 130, 60, "Chemostat", '#F59E0B', "Constant feed and outflow.", "μ = D at steady state.", "Research.", "X = Y(S0 - S)."),
      node('n3', 170, 110, 130, 60, "Washout", '#10B981', "D above Dcrit.", "Cells leave faster than grow.", "D 0.6 with μmax 0.5.", "X falls to zero."),
      node('n4', 20, 200, 130, 60, "Turbidostat", '#8B5CF6', "Feed set by turbidity.", "D = μ at constant X.", "Growth near μmax.", "Biomass is fixed."),
      node('n5', 170, 200, 130, 60, "Cell recycle", '#3B82F6', "Cells returned to tank.", "Filter or settler.", "Activated sludge.", "Higher X, higher DX."),
    ],
    edges: [],
    steps: [
      { title: "Batch", text: "Closed system. Lag, log, stationary phases.", highlight: ['n0'] },
      { title: "Fed-batch", text: "Feed with no outflow. Feed rate controls μ.", highlight: ['n1'] },
      { title: "Chemostat", text: "Constant feed and outflow. μ = D at steady state.", highlight: ['n2'] },
      { title: "Washout", text: "D above Dcrit. Cells leave faster than grow.", highlight: ['n3'] },
      { title: "Turbidostat", text: "Feed set by turbidity. D = μ at constant X.", highlight: ['n4'] },
      { title: "Cell recycle", text: "Cells returned to tank. Filter or settler.", highlight: ['n5'] },
    ],
  },
};
