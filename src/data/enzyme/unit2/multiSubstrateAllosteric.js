import { node } from '../../cellbiology/unit4/node';

export default {
  id: "en-multi-substrate-allosteric",
  title: "Multi-substrate, Allosteric and Regulated Enzymes in Industry",
  summary: "Two-substrate mechanisms, sigmoid kinetics and regulation used in industrial enzyme systems.",
  what: "Many enzymes use two substrates (bisubstrate reactions) such as a dehydrogenase with substrate and NAD+. In sequential mechanisms both substrates bind before any product leaves; this can be ordered or random, and the double-reciprocal lines for different levels of the second substrate meet at a point. In the ping-pong (double displacement) mechanism the first substrate binds, the first product leaves and a modified enzyme then binds the second substrate; the lines are parallel. Transaminases and chymotrypsin are ping-pong examples. Allosteric enzymes have several subunits and a regulatory site away from the active site; they give a sigmoid v against [S] curve because of cooperativity. The Hill equation v = Vmax[S]^n/(K0.5^n + [S]^n) describes it, where n is the Hill coefficient (n above 1 means positive cooperativity) and K0.5 is the [S] giving half Vmax. Activators shift the curve to the left, inhibitors to the right (K-type), or lower Vmax (V-type). Aspartate transcarbamoylase and phosphofructokinase are classic examples, and Michaelis-Menten kinetics does not apply to them. In industry this regulation matters for feedback inhibition in amino acid fermentations and for the supply of coenzymes in reactors.",
  why: "Real industrial reactions have two substrates and regulated enzymes, so one-substrate kinetics is not enough to design them.",
  history: [
    {"year":"1910","event":"A. V. Hill derives the Hill equation for oxygen binding to haemoglobin."},
    {"year":"1963","event":"Monod, Changeux and Jacob introduce the term allosteric."},
    {"year":"1965","event":"Monod, Wyman and Changeux publish the concerted (MWC) model."},
  ],
  now: "Feedback-resistant mutants of Corynebacterium glutamicum and cofactor-regeneration systems are used in amino acid and chiral chemical production.",
  how: [
    "Ordered or random sequential: substrates A and B both bind, then P and Q are released; the double-reciprocal lines at different [B] cross at one point.",
    "Ping-pong: A binds, P leaves, the enzyme is changed (E'), then B binds and Q leaves; double-reciprocal lines are parallel.",
    "Allosteric enzyme: effector binds the regulatory site and changes the shape of the active site, switching between T (low affinity) and R (high affinity) states.",
    "Hill equation worked example: Vmax = 100, K0.5 = 4 mM, n = 2, [S] = 2 mM gives v = 100 x 4/(16 + 4) = 20. A Michaelis-Menten enzyme with the same Km would give only 33, so the allosteric enzyme is more switch-like.",
    "Industrial control: use feedback-resistant mutant strains to over-produce lysine or threonine, and regenerate NADH or NADPH with formate dehydrogenase or glucose dehydrogenase so that costly coenzyme is used in small amounts.",
  ],
  production: [
    {"title":"Amino acid fermentation","text":"Aspartokinase is inhibited by lysine plus threonine; feedback-resistant mutants of Corynebacterium glutamicum overproduce lysine."},
    {"title":"Chiral synthesis","text":"A ketone is reduced by an NADPH-dependent dehydrogenase, with glucose dehydrogenase recycling the NADPH."},
    {"title":"Regulated pathways","text":"Phosphofructokinase (inhibited by ATP and citrate, activated by AMP) controls glycolysis rate in fermentation."},
  ],
  keyPoints: [
    "Sequential mechanism: lines intersect; ping-pong mechanism: parallel lines.",
    "Allosteric enzymes give sigmoid curves, are multisubunit, and do not obey Michaelis-Menten.",
    "Hill equation v = Vmax[S]^n/(K0.5^n + [S]^n); n above 1 is positive cooperativity.",
    "K-type effectors change K0.5, V-type effectors change Vmax; ATCase is activated by ATP and inhibited by CTP.",
    "Feedback inhibition is overcome in industry by resistant mutants, and coenzyme is recycled in reactors.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Sequential", '#3B82F6', "Both substrates bind before release.", "Ordered or random binding.", "Lactate dehydrogenase.", "Lines in plot intersect."),
      node('n1', 50, 74, 220, 40, "Ping-pong", '#EF4444', "First product leaves before the second substrate binds.", "Enzyme is modified in the middle.", "Transaminase, chymotrypsin.", "Parallel lines."),
      node('n2', 50, 138, 220, 40, "Sigmoid curve", '#F59E0B', "Rate against [S] is S-shaped.", "Cooperative binding between subunits.", "Aspartate transcarbamoylase.", "Hill n above 1."),
      node('n3', 50, 202, 220, 40, "Allosteric effectors", '#10B981', "Activators or inhibitors at the regulatory site.", "Shift the curve left or right.", "ATP and CTP on ATCase.", "K-type and V-type."),
      node('n4', 50, 266, 220, 40, "Feedback and cofactor use", '#8B5CF6', "Product shuts down its own pathway.", "Resistant mutants, coenzyme regeneration.", "Lysine fermentation, NADPH recycling.", "Industrial relevance."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Sequential", text: "Both substrates bind before release. Ordered or random binding.", highlight: ['n0'] },
      { title: "Ping-pong", text: "First product leaves before the second substrate binds. Enzyme is modified in the middle.", highlight: ['n1'] },
      { title: "Sigmoid curve", text: "Rate against [S] is S-shaped. Cooperative binding between subunits.", highlight: ['n2'] },
      { title: "Allosteric effectors", text: "Activators or inhibitors at the regulatory site. Shift the curve left or right.", highlight: ['n3'] },
      { title: "Feedback and cofactor use", text: "Product shuts down its own pathway. Resistant mutants, coenzyme regeneration.", highlight: ['n4'] },
    ],
  },
};
