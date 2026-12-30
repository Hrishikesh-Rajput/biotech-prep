import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-gel-blotting",
  title: "Gel Electrophoresis and Blotting",
  summary: "Separating molecules and finding the right one.",
  what: "Gel electrophoresis separates DNA, RNA or proteins by moving them through a gel in an electric field, mainly according to size. Blotting transfers the separated molecules to a membrane. A probe or antibody then picks out a particular one. Southern blots detect DNA, northern blots RNA and western blots protein.",
  why: "These are everyday methods for checking results and diagnosing disease.",
  history: [
    {"year":"1975","event":"Edwin Southern develops the DNA blot."},
    {"year":"1977","event":"The northern blot for RNA is described."},
    {"year":"1979","event":"Protein blotting is introduced; the name \"western\" follows in 1981."},
  ],
  now: "Western blots confirm protein expression and are used in some infection tests.",
  how: [
    "DNA is negative and moves to the positive electrode.",
    "Smaller fragments travel farther.",
    "Agarose is used for DNA; polyacrylamide for proteins and short DNA.",
    "SDS gives proteins a uniform charge per length.",
    "After transfer, probes or antibodies bind their targets.",
  ],
  production: [
    {"title":"Cloning checks","text":"Fragment sizes confirm a construct."},
    {"title":"DNA profiling","text":"Early fingerprinting used Southern blots."},
    {"title":"Diagnosis","text":"Western blot has been used to confirm infections."},
  ],
  keyPoints: [
    "Southern DNA, Northern RNA, Western protein.",
    "A size ladder is run alongside.",
    "Safer dyes are replacing ethidium bromide.",
  ],
  diagram: {
    width: 320,
    height: 252,
    nodes: [
      node('n0', 50, 10, 220, 40, "Run the gel", '#3B82F6', "Molecules separate.", "Current pulls them through pores.", "Agarose gel.", "Small ones move fastest."),
      node('n1', 50, 74, 220, 40, "Transfer", '#EF4444', "Move to a membrane.", "Capillary or electric transfer.", "Nitrocellulose or nylon.", "Keeps the pattern."),
      node('n2', 50, 138, 220, 40, "Probe", '#F59E0B', "Find the target.", "Labelled DNA or antibody binds.", "Antibody for a protein.", "Block the membrane first."),
      node('n3', 50, 202, 220, 40, "Detect", '#10B981', "See the band.", "Light, colour or radioactivity.", "Chemiluminescence.", "Compare with the ladder."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }],
    steps: [
      { title: "Run the gel", text: "Molecules separate. Current pulls them through pores.", highlight: ['n0'] },
      { title: "Transfer", text: "Move to a membrane. Capillary or electric transfer.", highlight: ['n1'] },
      { title: "Probe", text: "Find the target. Labelled DNA or antibody binds.", highlight: ['n2'] },
      { title: "Detect", text: "See the band. Light, colour or radioactivity.", highlight: ['n3'] },
    ],
  },
};
