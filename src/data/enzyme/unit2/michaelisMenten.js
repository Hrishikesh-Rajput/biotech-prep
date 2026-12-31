import { node } from '../../cellbiology/unit4/node';

export default {
  id: "en-michaelis-menten",
  title: "Michaelis-Menten Kinetics: Km, Vmax, kcat and kcat/Km",
  summary: "The rate equation of an enzyme and how its constants are used to judge and design an enzyme process.",
  what: "Enzyme kinetics measures how fast an enzyme converts substrate to product. In the simple scheme E + S gives ES gives E + P, the initial velocity v rises with substrate concentration [S] as a hyperbola and levels off at Vmax when every enzyme molecule is busy. The Michaelis-Menten equation is v = Vmax[S]/(Km + [S]). Km, the Michaelis constant, is the [S] at which v = Vmax/2; it has the unit of concentration (mM) and a low Km means the enzyme reaches high rate even at low substrate. Vmax = kcat x [E]t, so kcat = Vmax/[E]t is the turnover number, the number of substrate molecules one active site converts per second (unit s-1). The ratio kcat/Km (unit M-1 s-1) is the specificity constant: it compares how well an enzyme uses different substrates and is the best single number for catalytic efficiency. The equation assumes the steady state (Briggs and Haldane), initial rate (less than 5 to 10 percent substrate used), and [S] much larger than [E]. In technology the constants decide how much enzyme to load, what substrate level to feed and which of two enzymes to buy.",
  why: "Km, Vmax and kcat let an engineer predict reactor rate, choose the substrate concentration and compare enzymes on a fair basis.",
  history: [
    {"year":"1913","event":"Leonor Michaelis and Maud Menten publish their rate equation for invertase."},
    {"year":"1925","event":"G. E. Briggs and J. B. S. Haldane replace the equilibrium assumption by the steady-state assumption."},
    {"year":"1934","event":"Lineweaver and Burk introduce the double-reciprocal plot to find Km and Vmax."},
  ],
  now: "kcat/Km values are used to screen engineered enzyme libraries and to rank industrial enzymes.",
  how: [
    "Fix the enzyme amount and measure the initial velocity v at many substrate concentrations [S].",
    "Plot v against [S]; the curve is a hyperbola that flattens at Vmax. Read Km as the [S] giving Vmax/2 (better, fit the equation by computer).",
    "Worked example 1: Vmax = 100 µmol/min and Km = 2 mM. At [S] = 4 mM, v = 100 x 4/(2 + 4) = 66.7 µmol/min. At [S] = 2 mM (= Km) v = 50.",
    "Worked example 2: Vmax = 60 µmol/min with 0.001 µmol enzyme gives kcat = 60/0.001 = 60000 per min = 1000 s-1.",
    "Worked example 3: if Km = 0.5 mM = 5 x 10^-4 M then kcat/Km = 1000/(5 x 10^-4) = 2 x 10^6 M-1 s-1. The diffusion limit is about 10^8 to 10^9, reached by catalase and carbonic anhydrase.",
    "Design use: choose [S] about 5 to 10 times Km for near-maximum rate; at [S] = 9 Km, v is 90 percent of Vmax.",
  ],
  production: [
    {"title":"Process design","text":"Km and Vmax set the enzyme load and substrate feed of a reactor, for example glucose isomerase in HFCS plants."},
    {"title":"Enzyme choice","text":"Two lipases or amylases are compared by kcat/Km on the real substrate, not by Km alone."},
    {"title":"Enzyme engineering","text":"Directed evolution aims to raise kcat/Km; a successful mutant may show 10 to 1000 fold gain."},
  ],
  keyPoints: [
    "v = Vmax[S]/(Km + [S]); at [S] = Km, v = Vmax/2. Km has concentration units.",
    "kcat = Vmax/[E]t (s-1); kcat/Km (M-1 s-1) is the specificity or efficiency constant.",
    "Low Km means high affinity for the substrate. Vmax depends on the amount of enzyme, Km does not.",
    "Assumptions: steady state, initial rate, [S] much more than [E], one substrate.",
    "At [S] = 9 Km the rate is 90 percent of Vmax; the diffusion limit for kcat/Km is 10^8 to 10^9 M-1 s-1.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Hyperbola v vs [S]", '#3B82F6', "Rate rises with substrate and saturates.", "Measure initial rates at many [S].", "Rate doubles when [S] is doubled only at low [S].", "Draw axes with Vmax as a horizontal asymptote."),
      node('n1', 50, 74, 220, 40, "Vmax", '#EF4444', "Rate when all active sites are filled.", "Vmax = kcat x [E]t.", "Doubling enzyme doubles Vmax.", "Unit: µmol per min or mM per s."),
      node('n2', 50, 138, 220, 40, "Km", '#F59E0B', "[S] at which v = Vmax/2.", "Read from half-Vmax on the curve or from the fit.", "Km of glucose isomerase for glucose is high, so a high glucose feed is used.", "Unit of concentration; low Km = high affinity."),
      node('n3', 50, 202, 220, 40, "kcat", '#10B981', "Turnover number per active site.", "kcat = Vmax divided by total enzyme.", "Catalase is among the fastest, kcat about 10^7 per s.", "Unit s-1."),
      node('n4', 50, 266, 220, 40, "kcat/Km", '#8B5CF6', "Specificity constant, efficiency.", "Divide kcat by Km in M.", "Perfect enzymes reach 10^8 to 10^9 M-1 s-1.", "Used to compare substrates and mutants."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Hyperbola v vs [S]", text: "Rate rises with substrate and saturates. Measure initial rates at many [S].", highlight: ['n0'] },
      { title: "Vmax", text: "Rate when all active sites are filled. Vmax = kcat x [E]t.", highlight: ['n1'] },
      { title: "Km", text: "[S] at which v = Vmax/2. Read from half-Vmax on the curve or from the fit.", highlight: ['n2'] },
      { title: "kcat", text: "Turnover number per active site. kcat = Vmax divided by total enzyme.", highlight: ['n3'] },
      { title: "kcat/Km", text: "Specificity constant, efficiency. Divide kcat by Km in M.", highlight: ['n4'] },
    ],
  },
};
