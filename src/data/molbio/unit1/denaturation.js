import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-denaturation",
  title: "Denaturation, Renaturation and Melting Temperature",
  summary: "Separating DNA strands and joining them again.",
  what: "Denaturation is the separation of the two strands of DNA when hydrogen bonds and base stacking are disrupted by heat, alkali or chemicals. Renaturation, or annealing, is the joining of complementary strands again when conditions return. The melting temperature, Tm, is the temperature at which half of the DNA is single-stranded. The sugar-phosphate backbone stays intact during denaturation.",
  why: "PCR, hybridisation and many diagnostic tests depend on separating and re-pairing strands at the right temperature.",
  history: [
    {"year":"1960","event":"Marmur and Doty show that separated DNA strands can re-pair."},
    {"year":"1962","event":"Marmur and Doty relate melting temperature to G-C content."},
    {"year":"1968","event":"Britten and Kohne use renaturation to reveal repeated DNA."},
  ],
  now: "Tm is calculated whenever PCR primers or probes are designed.",
  how: [
    "Heating breaks the forces holding the strands together.",
    "Absorbance at 260 nm rises as strands separate: the hyperchromic effect.",
    "Higher G-C content and longer DNA raise Tm.",
    "More salt stabilises the helix; formamide lowers Tm.",
    "Slow cooling allows complementary strands to find each other.",
  ],
  production: [
    {"title":"PCR","text":"Each cycle denatures and then anneals."},
    {"title":"Hybridisation probes","text":"Labelled probes find matching sequences."},
    {"title":"Melt curve analysis","text":"Real-time PCR checks product identity by its melting curve."},
  ],
  keyPoints: [
    "Tm is the midpoint of melting.",
    "Single-stranded DNA absorbs more UV light.",
    "Short primer rule of thumb: Tm = 2(A+T) + 4(G+C) °C, an estimate only.",
  ],
  diagram: {
    width: 320,
    height: 252,
    nodes: [
      node('n0', 50, 10, 220, 40, "Native DNA", '#3B82F6', "Double-stranded form.", "Bonds and stacking keep it paired.", "DNA at body temperature.", "Lower absorbance."),
      node('n1', 50, 74, 220, 40, "Heating", '#EF4444', "Energy disturbs the pairs.", "A-T rich regions open first.", "About 95 °C in PCR.", "Curve is sigmoid."),
      node('n2', 50, 138, 220, 40, "Single strands", '#F59E0B', "Fully separated DNA.", "Bases are exposed and absorb more UV.", "Template in PCR.", "Hyperchromicity."),
      node('n3', 50, 202, 220, 40, "Annealing", '#10B981', "Strands pair again.", "Complementary bases meet on cooling.", "Primer binding.", "Needs slow cooling for long DNA."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }],
    steps: [
      { title: "Native DNA", text: "Double-stranded form. Bonds and stacking keep it paired.", highlight: ['n0'] },
      { title: "Heating", text: "Energy disturbs the pairs. A-T rich regions open first.", highlight: ['n1'] },
      { title: "Single strands", text: "Fully separated DNA. Bases are exposed and absorb more UV.", highlight: ['n2'] },
      { title: "Annealing", text: "Strands pair again. Complementary bases meet on cooling.", highlight: ['n3'] },
    ],
  },
};
