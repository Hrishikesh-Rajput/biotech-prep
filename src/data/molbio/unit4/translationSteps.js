import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-translation-steps",
  title: "Initiation, Elongation and Termination",
  summary: "The three stages of protein synthesis.",
  what: "Translation is the synthesis of a protein on a ribosome using an mRNA as the message. Initiation assembles the ribosome at the start codon. Elongation adds amino acids one by one, from the amino end towards the carboxyl end. Termination releases the finished chain when a stop codon is reached.",
  why: "Every protein product in biotechnology is made by these steps.",
  history: [
    {"year":"1961","event":"Howard Dintzis shows that protein chains grow from the amino end."},
    {"year":"1960s","event":"Initiation and elongation factors are identified."},
    {"year":"1978","event":"Marilyn Kozak proposes the scanning model for eukaryotes."},
  ],
  now: "Translation efficiency is tuned in mRNA vaccine design.",
  how: [
    "Bacteria use the Shine-Dalgarno sequence to position the ribosome.",
    "Bacteria start with formylmethionine; eukaryotes with methionine.",
    "Eukaryotic ribosomes usually scan from the 5' cap.",
    "EF-Tu brings tRNA and EF-G moves the ribosome in bacteria.",
    "Release factors recognise stop codons.",
  ],
  production: [
    {"title":"Antibiotics","text":"Different drugs stop different stages."},
    {"title":"Expression design","text":"Strong ribosome binding sites raise yield."},
    {"title":"Kozak sequence","text":"Used in mammalian expression vectors."},
  ],
  keyPoints: [
    "Direction: N to C.",
    "No tRNA recognises a stop codon in the normal code.",
    "GTP supplies energy for several steps.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Initiation", '#3B82F6', "Ribosome assembles.", "Small subunit, mRNA, initiator tRNA, then large subunit.", "AUG.", "Needs initiation factors."),
      node('n1', 50, 74, 220, 40, "Codon entry", '#EF4444', "Next tRNA arrives.", "EF-Tu or eEF1A delivers it.", "A site.", "Uses GTP."),
      node('n2', 50, 138, 220, 40, "Peptide bond", '#F59E0B', "Chain grows.", "Peptidyl transferase joins amino acids.", "23S or 28S rRNA.", "Ribozyme action."),
      node('n3', 50, 202, 220, 40, "Translocation", '#10B981', "Ribosome shifts.", "EF-G or eEF2 moves it three bases.", "A to P to E.", "Diphtheria toxin blocks eEF2."),
      node('n4', 50, 266, 220, 40, "Termination", '#8B5CF6', "Chain is freed.", "Release factor enters the A site.", "UAA.", "Subunits separate."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Initiation", text: "Ribosome assembles. Small subunit, mRNA, initiator tRNA, then large subunit.", highlight: ['n0'] },
      { title: "Codon entry", text: "Next tRNA arrives. EF-Tu or eEF1A delivers it.", highlight: ['n1'] },
      { title: "Peptide bond", text: "Chain grows. Peptidyl transferase joins amino acids.", highlight: ['n2'] },
      { title: "Translocation", text: "Ribosome shifts. EF-G or eEF2 moves it three bases.", highlight: ['n3'] },
      { title: "Termination", text: "Chain is freed. Release factor enters the A site.", highlight: ['n4'] },
    ],
  },
};
