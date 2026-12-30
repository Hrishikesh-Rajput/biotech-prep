import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bc-enzyme-basics",
  title: "Enzyme Classes, Cofactors and Mechanisms",
  summary: "What enzymes are, how they are named, what helps them and how they work.",
  what: "Enzymes are biological catalysts, almost all of them proteins, that speed up reactions in living cells by lowering the activation energy. They are not used up and they do not change the equilibrium of a reaction. The IUBMB groups them into six classes with an EC number: oxidoreductases, transferases, hydrolases, lyases, isomerases and ligases (memory aid OTHLIL). Many enzymes need a non-protein helper. The protein alone is the apoenzyme and with its cofactor it becomes the active holoenzyme. Cofactors are metal ions, coenzymes (small organic molecules, mostly from vitamins, bound loosely) or prosthetic groups (bound tightly, like haem). The substrate binds at the active site, a small cleft made by residues brought together by folding. Binding follows lock-and-key (Fischer, rigid site) or better induced fit (Koshland, flexible site that moulds around the substrate). Enzymes lower the energy of the transition state using proximity and orientation, strain, acid-base catalysis, covalent catalysis and metal-ion catalysis, as in the serine protease chymotrypsin (Ser195, His57, Asp102 triad).",
  why: "Almost every reaction of life is too slow without enzymes, and many diseases and drugs involve enzyme action.",
  history: [
    {"year":"1894","event":"Emil Fischer proposes the lock-and-key model."},
    {"year":"1926","event":"James Sumner crystallises urease and shows enzymes are proteins."},
    {"year":"1958","event":"Daniel Koshland proposes the induced-fit model."},
  ],
  now: "Designed enzymes and transition-state analogue drugs are made using knowledge of mechanisms.",
  how: [
    "The substrate enters the active site and binds by weak forces: hydrogen bonds, ionic bonds, hydrophobic and van der Waals interactions.",
    "Induced fit: binding changes the shape of the site so catalytic groups line up and water is excluded.",
    "The enzyme stabilises the transition state, so the activation energy (Ea) falls and the reaction speeds up 10 to the 6 to 10 to the 17 times.",
    "Catalytic tricks are used: proximity and orientation, strain, general acid-base, covalent catalysis and metal ions.",
    "Product is released and the free enzyme is unchanged. ΔG and the equilibrium constant stay the same, only the speed changes.",
  ],
  production: [
    {"title":"Medicine","text":"Enzyme levels in blood (such as LDH, CK, amylase) diagnose disease and trypsin and lysozyme act on proteins and bacterial walls."},
    {"title":"Industry","text":"Amylases, proteases and lipases are used in detergents, food and brewing."},
    {"title":"Drug design","text":"Transition-state analogues are very strong inhibitors, for example HIV protease drugs."},
  ],
  keyPoints: [
    "Six EC classes: oxidoreductase, transferase, hydrolase, lyase, isomerase, ligase. Hexokinase is EC 2.7.1.1.",
    "Apoenzyme + cofactor = holoenzyme. Coenzyme is loose, prosthetic group is tight.",
    "Lock-and-key is rigid (Fischer 1894). Induced fit is flexible (Koshland 1958).",
    "Enzymes lower activation energy but do not change ΔG or the equilibrium.",
    "Chymotrypsin catalytic triad is Ser195, His57, Asp102 with an oxyanion hole.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Oxidoreductase", '#3B82F6', "Class 1.", "Moves electrons or hydrogen.", "Lactate dehydrogenase.", "Uses NAD+ or FAD."),
      node('n1', 170, 20, 130, 60, "Transferase", '#EF4444', "Class 2.", "Moves a group such as phosphate.", "Hexokinase, transaminase.", "Kinases are here."),
      node('n2', 20, 110, 130, 60, "Hydrolase", '#F59E0B', "Class 3.", "Splits bonds using water.", "Trypsin, lipase, amylase.", "No ATP needed."),
      node('n3', 170, 110, 130, 60, "Lyase", '#10B981', "Class 4.", "Splits bonds without water or ATP.", "Aldolase, decarboxylase.", "Forms a double bond."),
      node('n4', 20, 200, 130, 60, "Isomerase", '#8B5CF6', "Class 5.", "Rearranges one molecule.", "Triose phosphate isomerase.", "Includes mutases."),
      node('n5', 170, 200, 130, 60, "Ligase", '#3B82F6', "Class 6.", "Joins two molecules using ATP.", "DNA ligase, synthetases.", "Needs energy."),
    ],
    edges: [],
    steps: [
      { title: "Oxidoreductase", text: "Class 1. Moves electrons or hydrogen.", highlight: ['n0'] },
      { title: "Transferase", text: "Class 2. Moves a group such as phosphate.", highlight: ['n1'] },
      { title: "Hydrolase", text: "Class 3. Splits bonds using water.", highlight: ['n2'] },
      { title: "Lyase", text: "Class 4. Splits bonds without water or ATP.", highlight: ['n3'] },
      { title: "Isomerase", text: "Class 5. Rearranges one molecule.", highlight: ['n4'] },
      { title: "Ligase", text: "Class 6. Joins two molecules using ATP.", highlight: ['n5'] },
    ],
  },
};
