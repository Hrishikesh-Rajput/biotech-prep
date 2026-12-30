import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mc-antimicrobials",
  title: "Antimicrobial Agents",
  summary: "Drugs against microbes.",
  what: "An antimicrobial agent kills or stops the growth of microorganisms. An antibiotic is strictly a substance made by a microbe, though the word is often used for synthetic drugs too. Good drugs show selective toxicity, harming the microbe more than the patient. They may be bactericidal or bacteriostatic.",
  why: "They turned many deadly infections into curable ones.",
  history: [
    {"year":"1910","event":"Paul Ehrlich's team introduces arsphenamine."},
    {"year":"1935","event":"Gerhard Domagk reports the sulfa drug Prontosil."},
    {"year":"1940s","event":"Florey and Chain develop penicillin as a medicine."},
    {"year":"1943","event":"Streptomycin is discovered."},
  ],
  now: "New drugs are needed because resistance is rising.",
  how: [
    "Block cell wall synthesis.",
    "Disturb the membrane.",
    "Inhibit protein synthesis.",
    "Inhibit nucleic acid synthesis.",
    "Block essential pathways such as folate synthesis.",
  ],
  production: [
    {"title":"Medicine","text":"Treating bacterial infections."},
    {"title":"Laboratory","text":"Selecting engineered cells."},
    {"title":"Manufacture","text":"Penicillin made by fermentation."},
  ],
  keyPoints: [
    "MIC is the lowest concentration that stops visible growth.",
    "Kirby-Bauer disc diffusion tests susceptibility.",
    "Broad spectrum drugs also disturb normal flora.",
  ],
  diagram: {
    width: 320,
    height: 252,
    nodes: [
      node('n0', 50, 10, 220, 40, "Sample", '#3B82F6', "Isolate the pathogen.", "Pure culture.", "Urine isolate.", "Needed for testing."),
      node('n1', 50, 74, 220, 40, "Test", '#EF4444', "Disc diffusion or MIC.", "Measure inhibition.", "Kirby-Bauer.", "Zone diameter."),
      node('n2', 50, 138, 220, 40, "Choose", '#F59E0B', "Pick a suitable drug.", "Sensitive result and safety.", "Narrow spectrum if possible.", "Selective toxicity."),
      node('n3', 50, 202, 220, 40, "Treat", '#10B981', "Correct dose and time.", "Follow medical advice.", "Full prescribed course.", "Limits failure."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }],
    steps: [
      { title: "Sample", text: "Isolate the pathogen. Pure culture.", highlight: ['n0'] },
      { title: "Test", text: "Disc diffusion or MIC. Measure inhibition.", highlight: ['n1'] },
      { title: "Choose", text: "Pick a suitable drug. Sensitive result and safety.", highlight: ['n2'] },
      { title: "Treat", text: "Correct dose and time. Follow medical advice.", highlight: ['n3'] },
    ],
  },
};
