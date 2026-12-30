// Study tips and mnemonics for Unit 1.
export default {
  'bp-introduction': {
    tips: [
      "Draw the block flow diagram and mark where upstream ends.",
      "Learn one product each for biomass, primary metabolite, secondary metabolite and recombinant protein.",
      "Remember that downstream often gives most of the cost.",
    ],
    mnemonics: [
      {"text":"Raw, Sterilise, Ferment, Recover","meaning":"The order of a bioprocess."},
    ],
  },
  'bp-balances': {
    tips: [
      "Always write the balance word-equation first, then put in numbers.",
      "Practice the mixer problem until it is automatic.",
      "Check units on every term.",
    ],
    mnemonics: [
      {"text":"AIGO: Accumulation = In - Out + Generation - cOnsumption","meaning":"Order of the balance terms."},
    ],
  },
  'bp-growth-stoichiometry': {
    tips: [
      "Write the biomass formula and gamma values on the top of every stoichiometry answer.",
      "Do the C balance first; it is the easiest.",
      "Check the answer with the electron balance.",
    ],
    mnemonics: [
      {"text":"C4 H1 O-2 N-3","meaning":"Degree of reduction values per atom."},
    ],
  },
  'bp-sterilization-design': {
    tips: [
      "Compute nabla first; everything else follows.",
      "Remember the log: ln(10^11) = 25.3.",
      "Learn why HTST is better than long heating.",
    ],
    mnemonics: [
      {"text":"Del = ln(N0 over N) = kd times t","meaning":"The core sterilisation formula."},
    ],
  },
};
