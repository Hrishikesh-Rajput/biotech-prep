import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bp-product-kinetics",
  title: "Product Formation Kinetics",
  summary: "How the rate of making product relates to growth.",
  what: "Product kinetics links the rate of product formation to cell growth. The specific production rate is qp = (1/X)(dP/dt), in g product per g cells per hour. In growth-associated products, such as ethanol from yeast and many primary metabolites, formation is directly tied to growth: qp = Yp/x μ. In non-growth-associated products, such as many antibiotics and other secondary metabolites, formation occurs mostly when growth has stopped: qp = β. Many products are mixed type. The Luedeking-Piret equation covers all of them: qp = α μ + β, where α is the growth-associated constant (g product per g cells) and β is the non-growth-associated constant (g per g cells per hour). If β is zero the product is growth associated; if α is zero it is non-growth associated. The volumetric rate is dP/dt = qp X. Product can also be inhibitory, so high product levels slow cells down.",
  why: "It tells whether to keep cells growing fast or to hold them in a slow, producing state, which decides the operating mode.",
  history: [
    {"year":"1959","event":"Luedeking and Piret describe lactic acid production in batch fermentation with their two-term equation."},
    {"year":"1940s","event":"Penicillin fermentations show that product forms best after fast growth has slowed."},
  ],
  now: "Mixed models guide fed-batch strategies for antibiotics, enzymes and recombinant proteins.",
  how: [
    "Take batch data of X, S and P against time.",
    "Find μ from the slope of ln X and the production rate qp = (1/X) dP/dt at the same times.",
    "Plot qp against μ. The slope is α and the intercept is β.",
    "Classify the product: α large and β near zero is growth associated; β only is non-growth associated; both is mixed.",
    "Choose the plan: keep high μ for growth-associated products; grow then slow the cells for secondary metabolites.",
    "Worked example: α = 2.0 g P/g X and β = 0.1 g P/(g X h) at μ = 0.2 per h. qp = 2.0 x 0.2 + 0.1 = 0.5 g P/(g X h). With X = 10 g/L, dP/dt = 0.5 x 10 = 5 g/(L h).",
  ],
  production: [
    {"title":"Ethanol","text":"Growth associated; made during yeast growth."},
    {"title":"Lactic acid","text":"Mixed type; made with growth and also without it."},
    {"title":"Penicillin","text":"Non-growth associated; fed-batch keeps cells slow-growing."},
  ],
  keyPoints: [
    "Luedeking-Piret: qp = α μ + β. Units: α in g/g, β in g/(g h).",
    "Growth associated: qp = Yp/x μ (β = 0). Non-growth associated: qp = β (α = 0).",
    "Volumetric rate dP/dt = qp X.",
    "Primary metabolites are mostly growth associated; secondary metabolites are non-growth associated.",
    "Yield of product Yp/s = ΔP/ΔS (g per g).",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Growth-associated", '#3B82F6', "qp = Yp/x μ.", "Product follows growth.", "Ethanol, lactic acid.", "Plot of qp against μ passes the origin."),
      node('n1', 170, 20, 130, 60, "Non-growth", '#EF4444', "qp = β.", "Product after growth stops.", "Penicillin.", "Line parallel to the μ axis."),
      node('n2', 20, 110, 130, 60, "Mixed type", '#F59E0B', "qp = α μ + β.", "Both parts act.", "Lactic acid in Luedeking-Piret work.", "Straight line with intercept."),
      node('n3', 170, 110, 130, 60, "Find α and β", '#10B981', "Plot qp against μ.", "Slope is α; intercept is β.", "Batch data.", "Show the graph."),
      node('n4', 20, 200, 130, 60, "Volumetric rate", '#8B5CF6', "dP/dt = qp X.", "Multiply by biomass.", "5 g/(L h) in the example.", "Check units."),
      node('n5', 170, 200, 130, 60, "Product inhibition", '#3B82F6', "High P slows μ or qp.", "Add a (1 - P/Pmax) term.", "Ethanol above about 10 percent.", "Removes product in situ."),
    ],
    edges: [],
    steps: [
      { title: "Growth-associated", text: "qp = Yp/x μ. Product follows growth.", highlight: ['n0'] },
      { title: "Non-growth", text: "qp = β. Product after growth stops.", highlight: ['n1'] },
      { title: "Mixed type", text: "qp = α μ + β. Both parts act.", highlight: ['n2'] },
      { title: "Find α and β", text: "Plot qp against μ. Slope is α; intercept is β.", highlight: ['n3'] },
      { title: "Volumetric rate", text: "dP/dt = qp X. Multiply by biomass.", highlight: ['n4'] },
      { title: "Product inhibition", text: "High P slows μ or qp. Add a (1 - P/Pmax) term.", highlight: ['n5'] },
    ],
  },
};
