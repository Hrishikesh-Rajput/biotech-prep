import { node } from '../../cellbiology/unit4/node';

export default {
  id: "en-linear-plots",
  title: "Linear Plots: Lineweaver-Burk and Eadie-Hofstee",
  summary: "Straight-line transformations used to find Km and Vmax from experimental data.",
  what: "A hyperbola is hard to fit by eye and Vmax is never reached in practice, so the Michaelis-Menten equation is rewritten as a straight line. The Lineweaver-Burk (double-reciprocal) plot graphs 1/v against 1/[S] using 1/v = (Km/Vmax)(1/[S]) + 1/Vmax. The slope is Km/Vmax, the y-intercept is 1/Vmax and the x-intercept is -1/Km. The Eadie-Hofstee plot graphs v against v/[S] using v = Vmax - Km(v/[S]); the slope is -Km, the y-intercept is Vmax and the x-intercept is Vmax/Km. The Hanes-Woolf plot graphs [S]/v against [S] using [S]/v = [S]/Vmax + Km/Vmax, with slope 1/Vmax. The Lineweaver-Burk plot is the most popular and the best for showing the type of inhibition, but it crowds the points at high [S] and gives too much weight to the small rates at low [S], where error is largest. Eadie-Hofstee and Hanes-Woolf spread the data better, and modern work uses non-linear regression of the original equation or the direct linear plot (Eisenthal and Cornish-Bowden, 1974) to avoid distortion of errors.",
  why: "Correct constants from the plots decide reactor size, enzyme dose and whether an inhibitor is present.",
  history: [
    {"year":"1934","event":"Lineweaver and Burk publish the double-reciprocal plot."},
    {"year":"1942","event":"G. S. Eadie describes the v against v/[S] plot; Hofstee refines it in 1952."},
    {"year":"1974","event":"Eisenthal and Cornish-Bowden introduce the direct linear plot using medians."},
  ],
  now: "Computers fit the hyperbola by non-linear regression, but linear plots are still used for quick checks and teaching.",
  how: [
    "Measure v at 6 to 8 substrate concentrations spread from about 0.2 Km to 5 Km, using initial rates.",
    "Calculate 1/v and 1/[S] and plot 1/v (y) against 1/[S] (x).",
    "Draw the best straight line; read the y-intercept = 1/Vmax and the x-intercept = -1/Km (or slope = Km/Vmax).",
    "Worked example: [S] = 1, 2, 5, 10 mM give v = 16.7, 28.6, 50, 66.7 µmol/min. Then 1/[S] = 1, 0.5, 0.2, 0.1 and 1/v = 0.060, 0.035, 0.020, 0.015.",
    "Slope = (0.060 - 0.015)/(1 - 0.1) = 0.05 = Km/Vmax; intercept = 0.015 - 0.05 x 0.1 = 0.010 so Vmax = 100 µmol/min and Km = 0.05 x 100 = 5 mM.",
    "Cross-check with Eadie-Hofstee: v against v/[S] gives a line with y-intercept 100 (Vmax) and slope -5 (-Km).",
  ],
  production: [
    {"title":"Enzyme characterisation","text":"Km and Vmax of a new industrial enzyme are reported from such plots and fits."},
    {"title":"Inhibitor diagnosis","text":"Changes of intercepts in the Lineweaver-Burk plot show the type of inhibition."},
    {"title":"Quality control","text":"Batch-to-batch comparison of Vmax and Km of commercial enzyme preparations."},
  ],
  keyPoints: [
    "Lineweaver-Burk: 1/v = (Km/Vmax)(1/[S]) + 1/Vmax; slope Km/Vmax, y-intercept 1/Vmax, x-intercept -1/Km.",
    "Eadie-Hofstee: v = Vmax - Km(v/[S]); y-intercept Vmax, slope -Km, x-intercept Vmax/Km.",
    "Hanes-Woolf: [S]/v against [S]; slope 1/Vmax, y-intercept Km/Vmax, x-intercept -Km.",
    "Lineweaver-Burk distorts errors at low [S] (high 1/[S]); non-linear regression is best.",
    "Lines for inhibition types are compared on the double-reciprocal plot.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Lineweaver-Burk", '#3B82F6', "Plot of 1/v against 1/[S].", "Straight line from the reciprocal equation.", "Slope Km/Vmax, intercepts 1/Vmax and -1/Km.", "Most asked in exams; draw both intercepts."),
      node('n1', 50, 74, 220, 40, "Eadie-Hofstee", '#EF4444', "Plot of v against v/[S].", "Rearranged equation v = Vmax - Km(v/[S]).", "Slope -Km, y-intercept Vmax.", "Spreads data better than Lineweaver-Burk."),
      node('n2', 50, 138, 220, 40, "Hanes-Woolf", '#F59E0B', "Plot of [S]/v against [S].", "Multiply the reciprocal equation by [S].", "Slope 1/Vmax, y-intercept Km/Vmax.", "Least distortion of error."),
      node('n3', 50, 202, 220, 40, "Direct linear plot", '#10B981', "Each reading gives a line, the median gives Km and Vmax.", "Plot -[S] on x and v on y, join the points.", "Intersection of lines gives constants.", "Eisenthal and Cornish-Bowden 1974."),
      node('n4', 50, 266, 220, 40, "Non-linear fit", '#8B5CF6', "Computer fits v = Vmax[S]/(Km + [S]) directly.", "Least-squares on the raw data.", "Standard in research software.", "Preferred in modern work."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Lineweaver-Burk", text: "Plot of 1/v against 1/[S]. Straight line from the reciprocal equation.", highlight: ['n0'] },
      { title: "Eadie-Hofstee", text: "Plot of v against v/[S]. Rearranged equation v = Vmax - Km(v/[S]).", highlight: ['n1'] },
      { title: "Hanes-Woolf", text: "Plot of [S]/v against [S]. Multiply the reciprocal equation by [S].", highlight: ['n2'] },
      { title: "Direct linear plot", text: "Each reading gives a line, the median gives Km and Vmax. Plot -[S] on x and v on y, join the points.", highlight: ['n3'] },
      { title: "Non-linear fit", text: "Computer fits v = Vmax[S]/(Km + [S]) directly. Least-squares on the raw data.", highlight: ['n4'] },
    ],
  },
};
