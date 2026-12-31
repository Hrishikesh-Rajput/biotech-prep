// Study tips and mnemonics for Unit 3.
export default {
  'bi-gene-prediction': {
    tips: [
      "Draw the six frames as six horizontal lines with stop codons as short vertical bars; the long gaps are ORFs.",
      "Prokaryote versus eukaryote: make a two-column table of signals and tools.",
      "Remember GT-AG: introns start with GT and end with AG (the splice donor and acceptor).",
    ],
    mnemonics: [
      {"text":"ORF: Start ATG, Stop TAA TAG TGA","meaning":"Open reading frame runs from the start codon to the first in-frame stop."},
    ],
  },
  'bi-motifs-domains': {
    tips: [
      "Practise reading PROSITE syntax: write N-{P}-[ST]-{P} in words and test it on three short sequences.",
      "Learn the difference as a ladder: residue then motif (a few residues) then domain (50 to 250) then whole protein.",
      "Remember GRAVY sign: positive hydrophobic, negative hydrophilic.",
    ],
    mnemonics: [
      {"text":"x any, [ ] either, { } not","meaning":"PROSITE symbols for any residue, allowed residues and forbidden residues."},
    ],
  },
  'bi-structure-prediction': {
    tips: [
      "Draw the decision flow: BLAST hit above 30 percent identity then homology modelling, else threading, else ab initio or AlphaFold.",
      "Keep a one-line definition for each method and its tool name.",
      "Learn the pLDDT bands 90, 70 and 50 as a set.",
    ],
    mnemonics: [
      {"text":"SHTAA: Secondary, Homology, Threading, Ab initio, AlphaFold","meaning":"The order of methods from simple to advanced."},
    ],
  },
  'bi-structure-visualisation': {
    tips: [
      "Sketch the Ramachandran plot with the three allowed regions each time; examiners like labelled axes from -180 to +180.",
      "Practise RMSD with small numbers: square, add, divide by N, square root.",
      "Remember that Gly has no side chain so it is allowed in more regions.",
    ],
    mnemonics: [
      {"text":"RAMA: alpha Right-handed, Allowed regions, Mostly favoured, Angles phi-psi","meaning":"Ramachandran plots phi against psi to show allowed backbone angles."},
    ],
  },
  'bi-primer-design': {
    tips: [
      "Make a checklist of primer rules and tick each one for a given primer.",
      "Practise the Wallace rule on three short primers and the fragment-size sums for a map.",
      "Remember the reverse primer is the reverse complement, written 5' to 3'.",
    ],
    mnemonics: [
      {"text":"LGT-C: Length, GC, Tm, Clamp","meaning":"Four primer checks: length 18 to 25, GC 40 to 60 percent, Tm 55 to 65, GC clamp."},
    ],
  },
};
