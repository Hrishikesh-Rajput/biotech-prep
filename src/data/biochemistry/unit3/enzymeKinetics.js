import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bc-enzyme-kinetics",
  title: "Enzyme Kinetics, pH and Temperature",
  summary: "Michaelis-Menten equation, Km, Vmax, the double-reciprocal plot and the effect of pH and temperature.",
  what: "Enzyme kinetics studies how fast an enzyme works and what changes its speed. At low substrate the rate rises almost linearly, and at high substrate it levels off at the maximum velocity Vmax because all active sites are filled. Michaelis and Menten described this with E + S giving ES giving E + P. The equation is v = Vmax[S]/(Km + [S]), where v is initial velocity (µmol per min), [S] is substrate concentration (mM), Vmax is maximum velocity and Km is the Michaelis constant (same unit as [S]). Km is the substrate concentration at which v = Vmax/2, and a low Km means high affinity. The plot of v against [S] is a hyperbola, which is hard to read, so Lineweaver and Burk took reciprocals: 1/v = (Km/Vmax)(1/[S]) + 1/Vmax. This gives a straight line with slope Km/Vmax, y-intercept 1/Vmax and x-intercept -1/Km. Turnover number kcat is Vmax divided by total enzyme. Rate also depends on enzyme concentration, pH and temperature. Each enzyme has an optimum pH (pepsin about 2, trypsin about 8) because ionisation of active-site groups changes. Rate rises with temperature up to an optimum (about 37 °C in humans) and then falls as the protein denatures.",
  why: "Km and Vmax tell us how efficient an enzyme is and let us study inhibitors and drugs.",
  history: [
    {"year":"1913","event":"Leonor Michaelis and Maud Menten publish their kinetic equation."},
    {"year":"1925","event":"Briggs and Haldane give the steady-state derivation."},
    {"year":"1934","event":"Hans Lineweaver and Dean Burk introduce the double-reciprocal plot."},
  ],
  now: "Kinetic constants are measured for every drug target and engineered enzyme.",
  how: [
    "Measure the initial velocity v at several substrate concentrations with fixed enzyme.",
    "Plot v against [S]: it is a hyperbola that approaches Vmax. Km is the [S] giving Vmax/2.",
    "Worked example: Vmax = 100 µmol/min, Km = 2 mM, [S] = 4 mM gives v = 100 x 4/(2+4) = 66.7 µmol/min (66.7 percent of Vmax). At [S] = Km, v = 50.",
    "Lineweaver-Burk: plot 1/v against 1/[S]. Data with 1/[S] = 1 and 0.5 mM-1 and 1/v = 0.03 and 0.02 give slope 0.02 and intercept 0.01, so Vmax = 1/0.01 = 100 and Km = slope x Vmax = 2 mM.",
    "Vary pH and temperature and plot rate to find the optimum; heat above the optimum denatures the enzyme.",
  ],
  production: [
    {"title":"Diagnostics","text":"Km values show which enzyme form is present, for example glucokinase (high Km about 10 mM) and hexokinase (low Km)."},
    {"title":"Drug testing","text":"Changes in Km and Vmax show the type of inhibitor."},
    {"title":"Food and industry","text":"Reactions are kept at optimum pH and temperature to save time and enzyme."},
  ],
  keyPoints: [
    "v = Vmax[S]/(Km + [S]). When [S] = Km, v = Vmax/2. 90 percent of Vmax needs [S] = 9 Km.",
    "Lineweaver-Burk: slope = Km/Vmax, y-intercept = 1/Vmax, x-intercept = -1/Km.",
    "Low Km means high affinity. Vmax depends on enzyme amount, Km does not.",
    "kcat (turnover number) = Vmax/[E]total; kcat/Km measures efficiency.",
    "Optimum pH differs: pepsin about 2, trypsin about 8. Temperature optimum is about 37 °C in humans.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Low substrate", '#3B82F6', "Rate is first order.", "v rises almost in line with [S].", "v is much less than Vmax.", "Rate is proportional to [S]."),
      node('n1', 50, 74, 220, 40, "At Km", '#EF4444', "Half the sites are filled.", "v = Vmax/2.", "At [S] = 2 mM with Km = 2 mM.", "Km is in mM."),
      node('n2', 50, 138, 220, 40, "High substrate", '#F59E0B', "All sites are filled.", "v approaches Vmax (zero order).", "Adding more S does nothing.", "Never reached exactly."),
      node('n3', 50, 202, 220, 40, "Lineweaver-Burk plot", '#10B981', "Straight line from reciprocals.", "Plot 1/v against 1/[S].", "Slope Km/Vmax, intercept 1/Vmax.", "Gives Km and Vmax easily."),
      node('n4', 50, 266, 220, 40, "pH and temperature", '#8B5CF6', "Bell shaped curves.", "Optimum then fall.", "Pepsin pH 2, trypsin pH 8.", "Heat denatures."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Low substrate", text: "Rate is first order. v rises almost in line with [S].", highlight: ['n0'] },
      { title: "At Km", text: "Half the sites are filled. v = Vmax/2.", highlight: ['n1'] },
      { title: "High substrate", text: "All sites are filled. v approaches Vmax (zero order).", highlight: ['n2'] },
      { title: "Lineweaver-Burk plot", text: "Straight line from reciprocals. Plot 1/v against 1/[S].", highlight: ['n3'] },
      { title: "pH and temperature", text: "Bell shaped curves. Optimum then fall.", highlight: ['n4'] },
    ],
  },
};
