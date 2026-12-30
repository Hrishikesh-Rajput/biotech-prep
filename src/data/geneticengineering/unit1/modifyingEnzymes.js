import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gx-modifying-enzymes",
  title: "DNA Modifying Enzymes",
  summary: "Enzymes that join, copy, label, trim and extend DNA.",
  what: "Besides restriction enzymes, genetic engineers use many enzymes that modify DNA or RNA. DNA ligase seals the nick between a 3' OH and a 5' phosphate to form a phosphodiester bond; T4 DNA ligase uses ATP and joins sticky or blunt ends, while E. coli ligase uses NAD+. DNA polymerase I copies DNA and has 5' to 3' exonuclease activity; its large part, the Klenow fragment, lacks that activity and is used to fill in 5' overhangs and make blunt ends. Taq polymerase from Thermus aquaticus is heat stable and is used in PCR but has no proofreading. Alkaline phosphatase removes 5' phosphates so the vector cannot ligate to itself, and T4 polynucleotide kinase adds a 5' phosphate, for example to label with 32P. Reverse transcriptase makes cDNA from mRNA. Nucleases cut DNA or RNA: DNase I, S1 nuclease (single strand specific), Bal31 and exonuclease III (remove bases from the ends) and RNase. Terminal transferase adds nucleotides to 3' ends without a template, for example to make poly-G or poly-C tails.",
  why: "Each step of cloning, labelling and sequencing depends on one of these enzymes.",
  history: [
    {"year":"1967","event":"Several groups discover DNA ligase."},
    {"year":"1970","event":"Howard Temin and David Baltimore independently discover reverse transcriptase."},
    {"year":"1976","event":"Taq polymerase is isolated from Thermus aquaticus, later used for PCR."},
  ],
  now: "Engineered polymerases and ligases make cloning kits fast and seamless.",
  how: [
    "After cutting, dephosphorylate the vector with alkaline phosphatase so it cannot close on itself.",
    "Fill in 5' overhangs with Klenow fragment and dNTPs to make blunt ends if the two ends do not match.",
    "Mix vector and insert with T4 DNA ligase and ATP, often at 16 °C overnight or at room temperature for a short time.",
    "Add poly-dG tails to one DNA and poly-dC tails to the other with terminal transferase for homopolymer tailing; the tails anneal.",
    "Label DNA ends with T4 polynucleotide kinase and gamma-32P ATP, or make cDNA with reverse transcriptase and oligo-dT primer.",
  ],
  production: [
    {"title":"Cloning","text":"Ligase joins insert and vector into a recombinant plasmid."},
    {"title":"cDNA libraries","text":"Reverse transcriptase turns mRNA into cDNA."},
    {"title":"PCR and labelling","text":"Taq amplifies DNA; kinase and polymerase add labels to probes."},
  ],
  keyPoints: [
    "T4 ligase needs ATP; E. coli ligase needs NAD+.",
    "Klenow fragment = DNA polymerase I without the 5' to 3' exonuclease.",
    "Taq polymerase is heat stable but lacks 3' to 5' proofreading and adds an extra A at the 3' end.",
    "Alkaline phosphatase prevents vector self-ligation; polynucleotide kinase adds 5' phosphate.",
    "Terminal transferase adds nucleotides at 3' ends with no template.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 20, 20, 130, 60, "DNA ligase", '#3B82F6', "Seals nicks.", "Joins 3' OH to 5' phosphate.", "T4 ligase with ATP.", "Joins insert to vector."),
      node('n1', 170, 20, 130, 60, "Klenow", '#EF4444', "Polymerase without 5' to 3' exo.", "Fills 5' overhangs.", "Blunting EcoRI ends.", "Large fragment of Pol I."),
      node('n2', 20, 110, 130, 60, "Taq polymerase", '#F59E0B', "Heat stable polymerase.", "Works at 72 °C.", "PCR.", "No proofreading."),
      node('n3', 170, 110, 130, 60, "Phosphatase", '#10B981', "Removes 5' phosphate.", "Stops self-ligation.", "CIP, SAP.", "Used on vector."),
      node('n4', 20, 200, 130, 60, "Kinase", '#8B5CF6', "Adds 5' phosphate.", "Uses ATP.", "T4 PNK labelling.", "Needed for ligation of PCR products."),
      node('n5', 170, 200, 130, 60, "Reverse transcr.", '#3B82F6', "RNA dependent DNA polymerase.", "Needs a primer.", "cDNA from mRNA.", "AMV and M-MLV."),
      node('n6', 20, 290, 130, 60, "Nucleases", '#EF4444', "Cut nucleic acids.", "Exo or endo, single or double strand.", "S1, Bal31, DNase I.", "Know which strand each cuts."),
      node('n7', 170, 290, 130, 60, "Terminal transf.", '#F59E0B', "Adds dNTPs.", "Template independent.", "Poly-G and poly-C tails.", "Works at 3' ends."),
    ],
    edges: [],
    steps: [
      { title: "DNA ligase", text: "Seals nicks. Joins 3' OH to 5' phosphate.", highlight: ['n0'] },
      { title: "Klenow", text: "Polymerase without 5' to 3' exo. Fills 5' overhangs.", highlight: ['n1'] },
      { title: "Taq polymerase", text: "Heat stable polymerase. Works at 72 °C.", highlight: ['n2'] },
      { title: "Phosphatase", text: "Removes 5' phosphate. Stops self-ligation.", highlight: ['n3'] },
      { title: "Kinase", text: "Adds 5' phosphate. Uses ATP.", highlight: ['n4'] },
      { title: "Reverse transcr.", text: "RNA dependent DNA polymerase. Needs a primer.", highlight: ['n5'] },
      { title: "Nucleases", text: "Cut nucleic acids. Exo or endo, single or double strand.", highlight: ['n6'] },
      { title: "Terminal transf.", text: "Adds dNTPs. Template independent.", highlight: ['n7'] },
    ],
  },
};
