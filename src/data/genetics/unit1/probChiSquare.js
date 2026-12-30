import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ge-prob-chi-square",
  title: "Probability and Chi-Square Test",
  summary: "Chance in genetics and testing whether data fit a ratio.",
  what: "Probability is the chance of an event, P = number of times it occurs / total possible outcomes, from 0 to 1. Gametes and fertilisation are random, so Mendel's ratios are probabilities. The product rule says independent events multiply (and): P(aa) from Aa x Aa = 1/2 x 1/2 = 1/4. The sum rule says exclusive events add (or): P(Aa) = 1/4 + 1/4 = 1/2. The binomial formula gives the chance of k of n offspring: P = n!/(k!(n-k)!) x p^k x q^(n-k), with q = 1 - p. Each birth is independent, so past children do not change the next. Real crosses never give exact ratios because of chance, so the chi-square test (Karl Pearson, 1900) checks the fit. The formula is chi-square = sum of (O - E)^2 / E, where O is observed, E expected = ratio fraction x total, and degrees of freedom df = classes - 1. If chi-square is smaller than the table value at p = 0.05, accept the ratio; if equal or larger, reject it.",
  why: "It tells whether a result is chance or a sign of linkage, lethality or epistasis.",
  history: [
    {"year":"1900","event":"Karl Pearson publishes the chi-square test."},
    {"year":"1936","event":"R. A. Fisher notes Mendel's data fit better than chance expects."},
    {"year":"1866","event":"Mendel's counts such as 5474 : 1850 are close to 3 : 1 but not exact."},
  ],
  now: "Chi-square is used in genetics practicals, linkage tests, Hardy-Weinberg checks and association studies.",
  how: [
    "State the null hypothesis, for example that the data fit 9 : 3 : 3 : 1.",
    "Count each class (observed O) and find the total N.",
    "Find E = ratio fraction x N for each class; use counts, never percentages.",
    "Calculate (O - E)^2 / E for every class and add them to get chi-square; df = classes - 1.",
    "Compare with the table value at p = 0.05: df 1 = 3.84, 2 = 5.99, 3 = 7.81, 4 = 9.49. Example: 315, 108, 101, 32 (N = 556) gives E = 312.75, 104.25, 104.25, 34.75 and chi-square = 0.47, below 7.81, so accept. Binomial example: exactly 2 sons in 4 children = 6 x (1/2)^4 = 0.375.",
  ],
  production: [
    {"title":"Counselling","text":"Risk of an affected child in each pregnancy and carrier probability."},
    {"title":"Breeding trials","text":"Testing whether resistance genes segregate 3 : 1 in F2 or back cross families."},
    {"title":"Forensics","text":"The product rule combines probabilities across many loci."},
  ],
  keyPoints: [
    "Product rule multiplies (and); sum rule adds (or); each birth is independent.",
    "Binomial: P = n!/(k!(n-k)!) x p^k x q^(n-k).",
    "Chi-square = sum (O - E)^2 / E; E = ratio fraction x N; df = classes - 1.",
    "Table values at p = 0.05: 3.84, 5.99, 7.81, 9.49, 11.07 for df 1 to 5.",
    "Below table value: accept (chance); equal or above: reject. Use counts and E of at least 5.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Null hypothesis", '#3B82F6', "Data fit expected ratio.", "Choose 3:1, 9:3:3:1 etc.", "Pea F2 data.", "Write H0 first."),
      node('n1', 50, 74, 220, 40, "Find E", '#EF4444', "Expected number.", "E = fraction x total N.", "N 556 gives 312.75.", "Show the working."),
      node('n2', 50, 138, 220, 40, "Add (O-E)^2/E", '#F59E0B', "Chi-square value.", "Sum over classes.", "0.016+0.135+0.101+0.218.", "Total is 0.47."),
      node('n3', 50, 202, 220, 40, "Degrees of freedom", '#10B981', "Classes minus 1.", "4 classes give df 3.", "Table value 7.81.", "Read at p = 0.05."),
      node('n4', 50, 266, 220, 40, "Decision", '#8B5CF6', "Compare values.", "Smaller = accept.", "0.47 is less than 7.81.", "Say due to chance."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Null hypothesis", text: "Data fit expected ratio. Choose 3:1, 9:3:3:1 etc.", highlight: ['n0'] },
      { title: "Find E", text: "Expected number. E = fraction x total N.", highlight: ['n1'] },
      { title: "Add (O-E)^2/E", text: "Chi-square value. Sum over classes.", highlight: ['n2'] },
      { title: "Degrees of freedom", text: "Classes minus 1. 4 classes give df 3.", highlight: ['n3'] },
      { title: "Decision", text: "Compare values. Smaller = accept.", highlight: ['n4'] },
    ],
  },
};
