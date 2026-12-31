// Study tips and mnemonics for Unit 3.
export default {
  'gp-protein-separation': {
    tips: [
      "Draw a square gel with pI on the x axis (acidic left) and Mr on the y axis (large on top).",
      "Remember: first Isoelectric focusing, then SDS, so I before S.",
      "List what each reagent does: urea denatures, CHAPS solubilises, DTT reduces, iodoacetamide alkylates.",
    ],
    mnemonics: [
      {"text":"IEF then SDS: Charge, then Size","meaning":"The order of 2-DE dimensions."},
    ],
  },
  'gp-mass-spectrometry': {
    tips: [
      "Draw the instrument as a left to right block chain and label ESI or MALDI at the source.",
      "Practise one TOF calculation: double the mass and time rises by the square root of 2.",
      "Never forget to add the proton mass for [M+H]+ when you convert mass to m/z.",
    ],
    mnemonics: [
      {"text":"MALDI one plus, ESI many plus","meaning":"Charge states of the two soft methods."},
    ],
  },
  'gp-protein-identification': {
    tips: [
      "Learn the three quantitation methods in a table: label, when added, where the signal is read.",
      "Practise ppm and ratio calculations; they are easy marks.",
      "Draw shotgun proteomics as a vertical flow from lysate to protein list.",
    ],
    mnemonics: [
      {"text":"PMF pure, shotgun mixed","meaning":"Use PMF for one protein, shotgun for mixtures."},
    ],
  },
  'gp-protein-interactions': {
    tips: [
      "Draw Y2H as two halves of a key that work only when they meet.",
      "Compare Y2H, Co-IP and pull-down in a table: where, tag, detection, drawback.",
      "Know the three controls: bait alone, prey alone and empty vectors.",
    ],
    mnemonics: [
      {"text":"BD bait, AD prey","meaning":"Which half goes with which protein."},
    ],
  },
  'gp-ptm-structural': {
    tips: [
      "Make a table of the three structure methods with sample state, size range and main limit.",
      "Learn three PTM mass shifts by heart for MS questions.",
      "Draw a protein with small coloured tags for each PTM type.",
    ],
    mnemonics: [
      {"text":"P-A-M-U-G","meaning":"Phospho, Acetyl, Methyl, Ubiquitin, Glyco."},
    ],
  },
};
