import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bc-oxidative-phosphorylation",
  title: "Electron Transport and Oxidative Phosphorylation",
  summary: "Respiratory chain complexes, chemiosmosis, ATP synthase, shuttles and inhibitors.",
  what: "Oxidative phosphorylation is the main way aerobic cells make ATP. NADH and FADH2 from glycolysis, PDH, the TCA cycle and β-oxidation give their electrons to the electron transport chain (ETC) in the inner mitochondrial membrane. Complex I (NADH dehydrogenase, FMN and Fe-S) takes electrons from NADH to ubiquinone (Q). Complex II (succinate dehydrogenase) passes FADH2 electrons to Q and does not pump protons. Complex III (cytochrome bc1) passes them to cytochrome c and Complex IV (cytochrome c oxidase, cyt a and a3, Cu) gives them to O2, making water. Complexes I, III and IV pump H+ (4, 4 and 2 per two electrons, total 10 for NADH, 6 for FADH2) into the intermembrane space. Mitchell's chemiosmotic theory says the proton-motive force (pH gradient plus membrane potential) drives protons back through ATP synthase (F0F1), which makes ATP (about 4 H+ per ATP). The P/O ratio is about 2.5 for NADH and 1.5 for FADH2 (older 3 and 2). Cytosolic NADH cannot cross the inner membrane, so it uses the glycerol 3-phosphate shuttle (1.5 ATP, muscle and brain) or the malate-aspartate shuttle (2.5 ATP, liver and heart). Inhibitors block the chain at specific sites and uncouplers dissipate the gradient.",
  why: "Over 90 percent of the ATP in aerobic cells comes from this process, and its poisons are deadly.",
  history: [
    {"year":"1961","event":"Peter Mitchell proposes the chemiosmotic hypothesis."},
    {"year":"1978","event":"Mitchell receives the Nobel Prize in Chemistry."},
    {"year":"1997","event":"Walker and Boyer share the Nobel Prize for the ATP synthase mechanism."},
  ],
  now: "Mitochondrial diseases and drug toxicity are studied through respiration measurements.",
  how: [
    "NADH gives two electrons to Complex I, which passes them to Q and pumps 4 H+. FADH2 enters at Complex II (no pumping) and gives electrons to Q.",
    "Reduced Q (QH2) gives electrons to Complex III, which pumps 4 H+ through the Q cycle, and passes them to cytochrome c.",
    "Cytochrome c carries electrons to Complex IV, which pumps 2 H+ and reduces O2 to H2O.",
    "The proton gradient flows back through the F0 channel of ATP synthase. The F1 head turns and makes ATP from ADP and Pi (binding change mechanism).",
    "ATP yield: NADH about 2.5 ATP (10 H+ / 4), FADH2 about 1.5 ATP (6 H+ / 4). Worked example: 1 NADH + 1 FADH2 gives 2.5 + 1.5 = 4 ATP.",
    "Shuttles carry cytosolic NADH: the glycerol 3-P shuttle gives FADH2 (1.5 ATP) and the malate-aspartate shuttle gives NADH (2.5 ATP), so glucose gives about 30 or 32 ATP.",
  ],
  production: [
    {"title":"Poisons","text":"Cyanide, carbon monoxide and azide block Complex IV and cause rapid death; rotenone blocks Complex I."},
    {"title":"Thermogenesis","text":"UCP1 (thermogenin) in brown fat makes heat in newborns and hibernating animals."},
    {"title":"Antibiotics and research","text":"Oligomycin and antimycin A are tools to study respiration; DNP is an uncoupler once used for weight loss, which is dangerous."},
  ],
  keyPoints: [
    "ETC order: NADH, Complex I, Q, Complex III, cyt c, Complex IV, O2. FADH2 enters at Complex II.",
    "H+ pumped: Complex I 4, III 4, IV 2 (10 per NADH); Complex II pumps none.",
    "P/O ratio is about 2.5 for NADH and 1.5 for FADH2.",
    "Inhibitors: rotenone and amytal (I), malonate (II), antimycin A (III), cyanide, CO, azide (IV), oligomycin (ATP synthase).",
    "Uncouplers (DNP, UCP1) dissipate the gradient: electron flow continues and heat is produced but no ATP.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Complex I", '#3B82F6', "NADH dehydrogenase.", "FMN and Fe-S take electrons from NADH.", "Pumps 4 H+. Blocked by rotenone.", "Passes electrons to Q."),
      node('n1', 50, 74, 220, 40, "Complex II", '#EF4444', "Succinate dehydrogenase.", "FADH2 gives electrons to Q.", "No H+ pumped; blocked by malonate.", "Part of the TCA cycle too."),
      node('n2', 50, 138, 220, 40, "Complex III", '#F59E0B', "Cytochrome bc1.", "Q cycle passes electrons to cyt c.", "Pumps 4 H+. Blocked by antimycin A.", "Mobile carrier: cyt c."),
      node('n3', 50, 202, 220, 40, "Complex IV", '#10B981', "Cytochrome c oxidase.", "Cyt a, a3 and Cu reduce O2 to H2O.", "Pumps 2 H+. Blocked by CN, CO, azide.", "Terminal step."),
      node('n4', 50, 266, 220, 40, "ATP synthase", '#8B5CF6', "F0F1 complex.", "H+ flow turns F0 and F1 makes ATP.", "About 4 H+ per ATP. Oligomycin blocks.", "Chemiosmosis."),
      node('n5', 50, 330, 220, 40, "Shuttles", '#3B82F6', "Move cytosolic NADH in.", "Glycerol 3-P or malate-aspartate.", "1.5 or 2.5 ATP per NADH.", "Muscle vs liver and heart."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Complex I", text: "NADH dehydrogenase. FMN and Fe-S take electrons from NADH.", highlight: ['n0'] },
      { title: "Complex II", text: "Succinate dehydrogenase. FADH2 gives electrons to Q.", highlight: ['n1'] },
      { title: "Complex III", text: "Cytochrome bc1. Q cycle passes electrons to cyt c.", highlight: ['n2'] },
      { title: "Complex IV", text: "Cytochrome c oxidase. Cyt a, a3 and Cu reduce O2 to H2O.", highlight: ['n3'] },
      { title: "ATP synthase", text: "F0F1 complex. H+ flow turns F0 and F1 makes ATP.", highlight: ['n4'] },
      { title: "Shuttles", text: "Move cytosolic NADH in. Glycerol 3-P or malate-aspartate.", highlight: ['n5'] },
    ],
  },
};
