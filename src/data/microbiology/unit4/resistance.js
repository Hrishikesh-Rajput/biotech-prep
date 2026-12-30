import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mc-resistance",
  title: "Antibiotic Resistance",
  summary: "How microbes survive drugs.",
  what: "Antibiotic resistance is the ability of a microorganism to survive a drug that once stopped it. It arises by mutation or by gaining genes from other bacteria. Drug use then selects the resistant cells. Resistance is in the microbe, not in the patient's body.",
  why: "It makes infections harder and costlier to treat.",
  history: [
    {"year":"1940","event":"Penicillin-destroying enzyme is reported."},
    {"year":"1961","event":"Methicillin-resistant Staphylococcus aureus is reported."},
    {"year":"2015","event":"The World Health Organization adopts a global action plan."},
  ],
  now: "Hospitals run stewardship programmes.",
  how: [
    "Enzymes destroy the drug, such as beta-lactamase.",
    "The target is changed.",
    "Pumps throw the drug out.",
    "Entry is reduced.",
    "Biofilms protect cells.",
  ],
  production: [
    {"title":"Stewardship","text":"Careful prescribing."},
    {"title":"Drug design","text":"Clavulanic acid blocks beta-lactamase."},
    {"title":"Monitoring","text":"Resistance genes are sequenced."},
  ],
  keyPoints: [
    "MRSA and MDR-TB are major examples.",
    "Misuse in people and farms speeds resistance.",
    "Plasmids spread resistance between species.",
  ],
  diagram: {
    width: 320,
    height: 200,
    nodes: [
      node('n0', 20, 20, 130, 60, "Destroy drug", '#3B82F6', "Enzyme attack.", "Beta-lactamase cuts the ring.", "Penicillin resistance.", "Very common."),
      node('n1', 170, 20, 130, 60, "Change target", '#EF4444', "Drug cannot bind.", "Mutated protein.", "PBP2a in MRSA.", "Target modification."),
      node('n2', 20, 110, 130, 60, "Pump out", '#F59E0B', "Efflux.", "Membrane pumps.", "Tetracycline.", "Can affect many drugs."),
      node('n3', 170, 110, 130, 60, "Block entry", '#10B981', "Less uptake.", "Porins altered.", "Gram-negatives.", "Outer membrane."),
    ],
    edges: [],
    steps: [
      { title: "Destroy drug", text: "Enzyme attack. Beta-lactamase cuts the ring.", highlight: ['n0'] },
      { title: "Change target", text: "Drug cannot bind. Mutated protein.", highlight: ['n1'] },
      { title: "Pump out", text: "Efflux. Membrane pumps.", highlight: ['n2'] },
      { title: "Block entry", text: "Less uptake. Porins altered.", highlight: ['n3'] },
    ],
  },
};
