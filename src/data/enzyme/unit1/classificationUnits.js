import { node } from '../../cellbiology/unit4/node';

export default {
  id: "en-classification-units",
  title: "Classification, Nomenclature and Units",
  summary: "How enzymes are named, numbered and measured.",
  what: "Enzymes are classified by the type of reaction they catalyse. The Enzyme Commission (EC) gives each enzyme a four-number code a.b.c.d: class, subclass, sub-subclass and serial number. There are six classical classes: 1 oxidoreductases (electron or hydrogen transfer), 2 transferases (group transfer), 3 hydrolases (cleavage by water), 4 lyases (non-hydrolytic cleavage or addition to double bonds), 5 isomerases (rearrangement within one molecule) and 6 ligases (joining with ATP use). A seventh class, translocases (EC 7), was added in 2018 for enzymes that move ions or molecules across membranes. The systematic name states substrate and reaction, for example glucose:oxygen 1-oxidoreductase, while the recommended name is shorter, such as glucose oxidase, and most names end in -ase. Activity is measured in units: 1 international unit (IU or U) converts 1 micromole of substrate per minute, and 1 katal (kat) is the SI unit that converts 1 mole per second. Specific activity is units per mg of protein and tells how pure the preparation is, so it is the main number used in enzyme technology.",
  why: "Correct names and units let producers, buyers and regulators compare enzymes and judge purity.",
  history: [
    {"year":"1897","event":"Eduard Buchner shows that cell-free yeast extract can ferment sugar."},
    {"year":"1926","event":"James Sumner crystallises urease and shows it is a protein."},
    {"year":"1961","event":"The Enzyme Commission publishes the first EC classification list."},
  ],
  now: "Databases such as BRENDA and ExPASy ENZYME list EC numbers and the katal is the official SI unit.",
  how: [
    "Identify the reaction the enzyme catalyses and place it in one of the six classes.",
    "Assign the four-number EC code, for example EC 3.2.1.1 is alpha-amylase (hydrolase, glycosidase, O-glycosyl compounds).",
    "Define 1 U as 1 micromole of substrate converted per minute under stated conditions of pH and temperature.",
    "Convert units: 1 U = 16.67 nkat, so 1 kat = 6 x 10^7 U.",
    "Calculate specific activity = units / mg protein. Example: 300 U in 15 mg protein gives 300 / 15 = 20 U/mg.",
    "Compare preparations by specific activity: a higher U/mg means a purer enzyme.",
  ],
  production: [
    {"title":"Product labels","text":"Industrial enzymes are sold with activity per gram or per mL, such as 1000 U/g."},
    {"title":"Quality control","text":"Specific activity of each batch is checked before it is released."},
    {"title":"Literature search","text":"EC numbers find the same enzyme from different species."},
  ],
  keyPoints: [
    "Six classes: oxidoreductase, transferase, hydrolase, lyase, isomerase, ligase (translocase added as EC 7 in 2018).",
    "1 IU = 1 micromole per minute; 1 katal = 1 mole per second; 1 IU = 16.67 nkat.",
    "Specific activity = units / mg protein; it rises as purification proceeds.",
    "EC number has four parts: class, subclass, sub-subclass, serial number.",
    "Ligases need ATP; hydrolases use water; lyases do not use water or oxidation.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Oxidoreductase", '#3B82F6', "EC 1. Moves electrons or hydrogen.", "Pairs a reduced and an oxidised substrate, often with NAD or FAD.", "Glucose oxidase, lactate dehydrogenase.", "Name ends in oxidase or dehydrogenase."),
      node('n1', 170, 20, 130, 60, "Transferase", '#EF4444', "EC 2. Moves a group between molecules.", "Group such as phosphate or amino is passed from donor to acceptor.", "Hexokinase, transaminase.", "Kinases transfer phosphate."),
      node('n2', 20, 110, 130, 60, "Hydrolase", '#F59E0B', "EC 3. Breaks bonds using water.", "Adds H and OH across the bond.", "Amylase, protease, lipase.", "Most industrial enzymes are hydrolases."),
      node('n3', 170, 110, 130, 60, "Lyase", '#10B981', "EC 4. Splits or forms bonds without water.", "Leaves or adds a double bond.", "Pectate lyase, aldolase.", "Synthases are lyases."),
      node('n4', 20, 200, 130, 60, "Isomerase", '#8B5CF6', "EC 5. Rearranges one molecule.", "Changes the arrangement of atoms in the same substrate.", "Glucose isomerase, racemase.", "Used to make fructose syrup."),
      node('n5', 170, 200, 130, 60, "Ligase", '#3B82F6', "EC 6. Joins two molecules.", "Forms a bond using ATP energy.", "DNA ligase.", "Synthetase names often mean ligases."),
    ],
    edges: [],
    steps: [
      { title: "Oxidoreductase", text: "EC 1. Moves electrons or hydrogen. Pairs a reduced and an oxidised substrate, often with NAD or FAD.", highlight: ['n0'] },
      { title: "Transferase", text: "EC 2. Moves a group between molecules. Group such as phosphate or amino is passed from donor to acceptor.", highlight: ['n1'] },
      { title: "Hydrolase", text: "EC 3. Breaks bonds using water. Adds H and OH across the bond.", highlight: ['n2'] },
      { title: "Lyase", text: "EC 4. Splits or forms bonds without water. Leaves or adds a double bond.", highlight: ['n3'] },
      { title: "Isomerase", text: "EC 5. Rearranges one molecule. Changes the arrangement of atoms in the same substrate.", highlight: ['n4'] },
      { title: "Ligase", text: "EC 6. Joins two molecules. Forms a bond using ATP energy.", highlight: ['n5'] },
    ],
  },
};
