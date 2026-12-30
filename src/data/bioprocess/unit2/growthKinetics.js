import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bp-growth-kinetics",
  title: "Growth Kinetics",
  summary: "How fast cells grow and what limits them.",
  what: "Growth kinetics describes how the biomass concentration X (g/L) of a culture changes with time. In a batch culture cells pass through lag, exponential, stationary and death phases. In the exponential phase dX/dt = μX, where μ is the specific growth rate in per hour, so X = X0 e^(μt). The doubling time is td = ln 2 / μ = 0.693/μ. The Monod equation links growth to the limiting substrate: μ = μmax S/(Ks + S). Here μmax is the maximum specific growth rate and Ks is the substrate concentration at which μ = μmax/2. The yield coefficient Yx/s = ΔX/ΔS (g cells per g substrate) tells how much biomass is made from the food. Monod is empirical and is like the Michaelis-Menten equation, but it describes whole cells, not one enzyme. Other models cover special cases: Contois for high cell density, substrate inhibition for toxic feeds, and Pirt maintenance for energy used just to stay alive.",
  why: "A kinetic model lets engineers predict growth time, substrate use and reactor size before building the plant.",
  history: [
    {"year":"1942","event":"Jacques Monod studies the growth of bacteria on limiting sugar in his doctoral work."},
    {"year":"1949","event":"Monod publishes the hyperbolic growth equation in his review on the growth of bacterial cultures."},
    {"year":"1959","event":"Contois proposes a model where μ also depends on cell concentration."},
  ],
  now: "Unstructured models like Monod are still the first tool to design and control fermentations and effluent plants.",
  how: [
    "Measure biomass (dry weight or optical density) against time in the exponential phase.",
    "Plot ln X against t. The slope is μ, so μ = ln(X2/X1)/(t2 - t1).",
    "Find the doubling time with td = ln 2 / μ.",
    "Measure μ at several S values. Plot 1/μ against 1/S (Lineweaver-Burk style): the intercept is 1/μmax and the slope is Ks/μmax.",
    "Find yield Yx/s = (X - X0)/(S0 - S) from the same batch data.",
    "Worked example: X rises from 0.5 to 4.0 g/L in 6 h. μ = ln(8)/6 = 2.079/6 = 0.347 per h and td = 0.693/0.347 = 2.0 h. With μmax = 0.5 per h, Ks = 0.2 g/L and S = 1 g/L, μ = 0.5 x 1/(0.2 + 1) = 0.417 per h.",
  ],
  production: [
    {"title":"Fermentation design","text":"Predicting batch time and the substrate needed for a target cell mass."},
    {"title":"Wastewater treatment","text":"Monod parameters size the activated sludge tank."},
    {"title":"Process control","text":"Growth rate is used to set feed rates in fed-batch."},
  ],
  keyPoints: [
    "Exponential phase: dX/dt = μX, X = X0 e^(μt), td = ln 2/μ.",
    "Monod: μ = μmax S/(Ks + S). At S = Ks, μ = μmax/2. At S much greater than Ks, μ is about μmax.",
    "Yx/s = ΔX/ΔS in g cells per g substrate. Observed yield falls at low μ because of maintenance (Pirt: 1/Yobs = 1/Yg + m/μ).",
    "Contois: μ = μmax S/(KsX X + S). Substrate inhibition (Haldane): μ = μmax S/(Ks + S + S^2/Ki).",
    "Death phase is first order: dX/dt = -kd X.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Lag phase", '#3B82F6', "No net growth.", "Cells adapt and make enzymes.", "Old inoculum in new medium.", "Short lag needs a young inoculum."),
      node('n1', 170, 20, 130, 60, "Exponential", '#EF4444', "Constant μ.", "ln X is linear in t.", "td = ln 2/μ.", "Used to find μ."),
      node('n2', 20, 110, 130, 60, "Monod model", '#F59E0B', "μ = μmax S/(Ks+S).", "Saturating curve like enzymes.", "Ks small means high affinity.", "Give the equation and units."),
      node('n3', 170, 110, 130, 60, "Yield Yx/s", '#10B981', "g cells per g substrate.", "ΔX divided by ΔS.", "About 0.5 g/g for glucose.", "Fall with maintenance."),
      node('n4', 20, 200, 130, 60, "Contois", '#8B5CF6', "μ depends on X.", "KsX X + S in the denominator.", "Dense cultures.", "Growth slows at high X."),
      node('n5', 170, 200, 130, 60, "Inhibition", '#3B82F6', "Too much S or product.", "S^2/Ki term in Haldane.", "Phenol or ethanol.", "Curve rises then falls."),
    ],
    edges: [],
    steps: [
      { title: "Lag phase", text: "No net growth. Cells adapt and make enzymes.", highlight: ['n0'] },
      { title: "Exponential", text: "Constant μ. ln X is linear in t.", highlight: ['n1'] },
      { title: "Monod model", text: "μ = μmax S/(Ks+S). Saturating curve like enzymes.", highlight: ['n2'] },
      { title: "Yield Yx/s", text: "g cells per g substrate. ΔX divided by ΔS.", highlight: ['n3'] },
      { title: "Contois", text: "μ depends on X. KsX X + S in the denominator.", highlight: ['n4'] },
      { title: "Inhibition", text: "Too much S or product. S^2/Ki term in Haldane.", highlight: ['n5'] },
    ],
  },
};
