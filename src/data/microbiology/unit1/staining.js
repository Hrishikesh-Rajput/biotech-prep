import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mc-staining",
  title: "Staining Techniques",
  summary: "Adding colour to see and separate microbes.",
  what: "Staining is the colouring of cells or their parts so that they can be seen clearly. A simple stain uses one dye and shows shape and arrangement. A differential stain, such as the Gram or acid-fast stain, separates organisms into groups. Special stains show structures like spores, capsules or flagella.",
  why: "The Gram stain is often the first step in choosing an antibiotic.",
  history: [
    {"year":"1882","event":"Paul Ehrlich and others develop acid-fast staining."},
    {"year":"1884","event":"Hans Christian Gram publishes his method."},
    {"year":"1930s","event":"Schaeffer and Fulton describe the spore stain."},
  ],
  now: "Gram and acid-fast stains remain routine in diagnostic labs.",
  how: [
    "Make a thin smear and heat fix it.",
    "Apply crystal violet, then iodine.",
    "Decolourise with alcohol or acetone.",
    "Counterstain with safranin.",
    "Gram-positive cells look purple and Gram-negative look pink.",
  ],
  production: [
    {"title":"Infection diagnosis","text":"Gives a fast first clue."},
    {"title":"Tuberculosis testing","text":"Ziehl-Neelsen stain finds acid-fast rods."},
    {"title":"Probiotic checks","text":"Cultures are inspected for purity."},
  ],
  keyPoints: [
    "Thick peptidoglycan keeps the dye in Gram-positives.",
    "Old cultures may give false Gram-negative results.",
    "Decolourising is the critical step.",
  ],
  diagram: {
    width: 320,
    height: 252,
    nodes: [
      node('n0', 50, 10, 220, 40, "Crystal violet", '#3B82F6', "Primary stain.", "All cells turn purple.", "About one minute.", "Basic dye."),
      node('n1', 50, 74, 220, 40, "Iodine", '#EF4444', "Mordant.", "Forms a large dye complex.", "Gram's iodine.", "Fixes the colour."),
      node('n2', 50, 138, 220, 40, "Alcohol", '#F59E0B', "Decolouriser.", "Gram-negatives lose the dye.", "A few seconds.", "Critical step."),
      node('n3', 50, 202, 220, 40, "Safranin", '#10B981', "Counterstain.", "Colours decolourised cells.", "Pink result.", "Gram-negative visible."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }],
    steps: [
      { title: "Crystal violet", text: "Primary stain. All cells turn purple.", highlight: ['n0'] },
      { title: "Iodine", text: "Mordant. Forms a large dye complex.", highlight: ['n1'] },
      { title: "Alcohol", text: "Decolouriser. Gram-negatives lose the dye.", highlight: ['n2'] },
      { title: "Safranin", text: "Counterstain. Colours decolourised cells.", highlight: ['n3'] },
    ],
  },
};
