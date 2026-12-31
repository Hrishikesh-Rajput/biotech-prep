import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-amino-acids",
  title: "Glutamic Acid and Lysine",
  summary: "Overproduction of two amino acids by Corynebacterium glutamicum mutants.",
  what: "Glutamic acid and lysine are amino acids made on a huge scale by Corynebacterium glutamicum and relatives such as Brevibacterium flavum. Normal cells make only what they need because feedback inhibition and repression switch synthesis off, so industrial strains are altered to overproduce. For glutamic acid, the strain is a biotin auxotroph with low alpha-ketoglutarate dehydrogenase; glucose goes through glycolysis and the TCA cycle to alpha-ketoglutarate, and glutamate dehydrogenase adds NH4+ with NADPH to give glutamate. Limiting biotin (2-5 ug/L) or adding penicillin or Tween 60 makes the membrane leaky so glutamate leaves the cell. Lysine belongs to the aspartate family: oxaloacetate gives aspartate, aspartokinase and aspartate semialdehyde lead to a branch for threonine and methionine and a branch through diaminopimelate to lysine. Aspartokinase is normally shut by concerted feedback inhibition of lysine plus threonine, so mutants lacking homoserine dehydrogenase (threonine limited) or resistant to the analogue AEC are used. Both processes use molasses or glucose with ammonia, aeration, 28-35 C and 30-60 hours.",
  why: "Glutamate gives umami flavour to food and lysine is needed in animal feed because cereals lack it.",
  history: [
    {"year":"1957","event":"Kinoshita and colleagues in Japan find a bacterium that excretes L-glutamate."},
    {"year":"1908","event":"Kikunae Ikeda isolates monosodium glutamate as the umami taste."},
    {"year":"1960s","event":"Auxotrophic mutants of Corynebacterium are developed for lysine production."},
  ],
  now: "Glutamate is made at about 3 million tonnes a year and lysine is a major feed additive.",
  how: [
    "Glutamate fermentation: C. glutamicum on molasses with ammonia or urea, 30-35 C, pH 7-8, high aeration, biotin limited, 30-40 hours.",
    "Glutamate pathway: glucose to pyruvate, acetyl-CoA and oxaloacetate, TCA to alpha-ketoglutarate, then glutamate dehydrogenase with NADPH and NH4+ gives L-glutamate; the cycle is cut by low alpha-KGDH.",
    "Glutamate recovery: remove cells, concentrate, adjust to pH 3.2 (isoelectric point) and crystallize glutamic acid, then neutralize with NaOH to MSG, decolorize with carbon, crystallize and dry.",
    "Lysine fermentation: homoserine-auxotroph or AEC-resistant mutant on molasses and ammonium sulphate with limiting threonine and methionine, 28-30 C, pH 6.5-7.5, aerobic, 40-60 hours, fed-batch.",
    "Lysine pathway: oxaloacetate to aspartate to aspartyl phosphate (aspartokinase) to semialdehyde, then dihydrodipicolinate and diaminopimelate to L-lysine, with the homoserine branch blocked.",
    "Lysine recovery: remove cells, adjust to pH 2, bind lysine to cation-exchange resin, elute with ammonia, concentrate, add HCl and crystallize lysine HCl, or spray-dry the broth as feed granules.",
  ],
  production: [
    {"title":"Glutamate uses","text":"Monosodium glutamate (MSG) flavour enhancer in soups and foods, pharmaceutical use for liver and nerve disorders, source of polyglutamic acid."},
    {"title":"Lysine uses","text":"Feed supplement for pigs and poultry (main use), fortification of cereals and bread, infusion solutions."},
    {"title":"Yields","text":"Glutamate 50-60 percent of sugar at over 100 g/L; lysine 40-50 percent of sugar and over 100 g/L in modern strains."},
  ],
  keyPoints: [
    "Glutamate: biotin auxotroph, low alpha-KGDH, biotin limitation or penicillin or Tween 60 gives leaky membrane.",
    "Glutamate dehydrogenase: alpha-ketoglutarate + NH4+ + NADPH gives L-glutamate.",
    "Lysine: aspartate family; concerted feedback inhibition of aspartokinase by lysine plus threonine.",
    "Lysine mutants: homoserine dehydrogenase block or AEC-resistant aspartokinase.",
    "Glutamate recovery by crystallization at pH 3.2; lysine recovery by cation-exchange resin.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Glu: strain", '#3B82F6', "C. glutamicum, a biotin auxotroph.", "Low alpha-KGDH cuts the TCA cycle.", "Also Brevibacterium flavum.", "Name biotin auxotroph."),
      node('n1', 170, 20, 130, 60, "Glu: excretion", '#EF4444', "Biotin 2-5 ug/L, or penicillin, or Tween 60.", "Membrane becomes leaky.", "Glutamate leaves and cannot feed back.", "Explain membrane change."),
      node('n2', 20, 110, 130, 60, "Glu: recovery", '#F59E0B', "Remove cells, concentrate.", "Crystallize at pH 3.2, then NaOH.", "Decolorize, crystallize MSG.", "Quote pH 3.2."),
      node('n3', 170, 110, 130, 60, "Lys: strain", '#10B981', "Homoserine or threonine auxotroph.", "Or AEC-resistant mutant.", "Feedback-resistant aspartokinase.", "Say why threonine is limited."),
      node('n4', 20, 200, 130, 60, "Lys: pathway", '#8B5CF6', "Aspartate to semialdehyde.", "Branch to diaminopimelate then lysine.", "Threonine branch is blocked.", "Draw the branch point."),
      node('n5', 170, 200, 130, 60, "Lys: recovery", '#3B82F6', "pH 2 and cation-exchange resin.", "Elute with ammonia, add HCl.", "Crystallize lysine HCl or feed granules.", "Ion exchange for basic amino acids."),
    ],
    edges: [],
    steps: [
      { title: "Glu: strain", text: "C. glutamicum, a biotin auxotroph. Low alpha-KGDH cuts the TCA cycle.", highlight: ['n0'] },
      { title: "Glu: excretion", text: "Biotin 2-5 ug/L, or penicillin, or Tween 60. Membrane becomes leaky.", highlight: ['n1'] },
      { title: "Glu: recovery", text: "Remove cells, concentrate. Crystallize at pH 3.2, then NaOH.", highlight: ['n2'] },
      { title: "Lys: strain", text: "Homoserine or threonine auxotroph. Or AEC-resistant mutant.", highlight: ['n3'] },
      { title: "Lys: pathway", text: "Aspartate to semialdehyde. Branch to diaminopimelate then lysine.", highlight: ['n4'] },
      { title: "Lys: recovery", text: "pH 2 and cation-exchange resin. Elute with ammonia, add HCl.", highlight: ['n5'] },
    ],
  },
};
