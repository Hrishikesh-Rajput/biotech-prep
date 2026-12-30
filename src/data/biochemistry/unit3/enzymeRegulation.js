import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bc-enzyme-regulation",
  title: "Inhibition, Allostery and Isozymes",
  summary: "How enzyme activity is blocked, switched and varied.",
  what: "Enzyme activity is controlled by inhibitors, allosteric effectors and covalent changes. Reversible inhibitors bind by weak forces. A competitive inhibitor looks like the substrate and binds the active site, so Km rises (apparent) but Vmax is unchanged. A non-competitive inhibitor binds elsewhere on E or ES, so Vmax falls and Km is unchanged. An uncompetitive inhibitor binds only the ES complex, so both Vmax and Km fall. Irreversible inhibitors bind covalently, for example aspirin on cyclooxygenase and DFP on serine proteases. Allosteric enzymes have several subunits and a regulatory site apart from the active site, and show a sigmoid curve in v against [S] (cooperativity) instead of a hyperbola. The MWC concerted model and the KNF sequential model explain this by T (tense) and R (relaxed) states, and aspartate transcarbamoylase (ATCase) is the classic example, inhibited by CTP. Feedback inhibition means the end product blocks the first enzyme of its pathway. Isozymes (isoenzymes) are different forms of an enzyme catalysing the same reaction, such as the five LDH forms made of H and M subunits, and CK-MB for the heart.",
  why: "Control of enzymes keeps metabolism balanced, and inhibitors are the basis of many drugs and poisons.",
  history: [
    {"year":"1961","event":"Jacob and Monod introduce the word allosteric."},
    {"year":"1965","event":"Monod, Wyman and Changeux propose the concerted model."},
    {"year":"1966","event":"Koshland, Nemethy and Filmer propose the sequential model."},
  ],
  now: "Allosteric drugs and enzyme inhibitors such as statins and kinase inhibitors are widely used.",
  how: [
    "Competitive: inhibitor competes with substrate for the active site. More substrate overcomes it. Km goes up, Vmax same.",
    "Non-competitive: inhibitor binds a different site and cannot be overcome by substrate. Vmax goes down, Km same.",
    "Uncompetitive: inhibitor binds only the ES complex. Both Vmax and Km go down and the double-reciprocal lines are parallel.",
    "Allosteric enzyme: an activator moves the enzyme to the R state and an inhibitor holds the T state, so the sigmoid curve shifts left or right.",
    "Isozymes are separated by electrophoresis; the pattern of LDH1 to LDH5 or CK-MB in blood helps to diagnose disease.",
  ],
  production: [
    {"title":"Drugs","text":"Statins compete with HMG-CoA reductase, methotrexate competes with dihydrofolate reductase, aspirin acetylates cyclooxygenase."},
    {"title":"Poisons","text":"Cyanide, nerve gases (DFP) and heavy metals block enzymes."},
    {"title":"Diagnosis","text":"CK-MB and LDH1 rise after a heart attack."},
  ],
  keyPoints: [
    "Competitive: Km up, Vmax same; lines meet on the y-axis in Lineweaver-Burk.",
    "Non-competitive: Vmax down, Km same; lines meet on the x-axis.",
    "Uncompetitive: Vmax and Km both down; parallel lines.",
    "Allosteric enzymes give a sigmoid curve, have regulatory subunits and use T and R states (ATCase, CTP inhibits, ATP activates).",
    "Isozymes catalyse the same reaction but differ in structure; LDH has 5 forms and CK-MB marks heart damage.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Competitive", '#3B82F6', "Same site as substrate.", "Overcome by more S.", "Statins.", "Km up, Vmax same."),
      node('n1', 170, 20, 130, 60, "Non-competitive", '#EF4444', "Different site.", "Not overcome by S.", "Heavy metals.", "Vmax down, Km same."),
      node('n2', 20, 110, 130, 60, "Uncompetitive", '#F59E0B', "Binds only ES.", "Locks the complex.", "Lithium on inositol enzyme.", "Both go down."),
      node('n3', 170, 110, 130, 60, "Irreversible", '#10B981', "Covalent bond.", "Enzyme is permanently off.", "Aspirin, DFP.", "Not removed by dilution."),
      node('n4', 20, 200, 130, 60, "Allosteric", '#8B5CF6', "Separate regulatory site.", "T and R states, cooperativity.", "ATCase and CTP.", "Sigmoid curve."),
      node('n5', 170, 200, 130, 60, "Isozymes", '#3B82F6', "Same reaction, different form.", "Different subunits and Km.", "LDH1 to LDH5, CK-MB.", "Used in diagnosis."),
    ],
    edges: [],
    steps: [
      { title: "Competitive", text: "Same site as substrate. Overcome by more S.", highlight: ['n0'] },
      { title: "Non-competitive", text: "Different site. Not overcome by S.", highlight: ['n1'] },
      { title: "Uncompetitive", text: "Binds only ES. Locks the complex.", highlight: ['n2'] },
      { title: "Irreversible", text: "Covalent bond. Enzyme is permanently off.", highlight: ['n3'] },
      { title: "Allosteric", text: "Separate regulatory site. T and R states, cooperativity.", highlight: ['n4'] },
      { title: "Isozymes", text: "Same reaction, different form. Different subunits and Km.", highlight: ['n5'] },
    ],
  },
};
