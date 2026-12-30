import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gx-cloning-strategy",
  title: "Cloning Strategy: Digestion, Ligation, Transformation and Selection",
  summary: "How a gene is cut, pasted into a vector, put in a host and picked out.",
  what: "Gene cloning means making many identical copies of one DNA fragment by inserting it into a vector that replicates inside a host cell. First the insert (a gene or PCR product) and the vector (usually a plasmid such as pUC19) are cut with restriction enzymes. Cutting both with the same enzyme gives compatible sticky ends; using two different enzymes gives directional cloning, so the insert goes in one orientation only. Treating the cut vector with alkaline phosphatase (CIP or SAP) removes 5' phosphates and stops the vector closing on itself. T4 DNA ligase and ATP then join the 3'-OH and 5'-phosphate ends to form phosphodiester bonds. The ligation mix is put into competent E. coli by CaCl2 and heat shock (about 42 °C for 30 to 90 seconds) or by electroporation, but only a small fraction of cells take up DNA. Cells are plated on antibiotic (for example ampicillin) so that only cells with a plasmid grow. Blue-white screening finds recombinants: pUC19 carries the lacZ alpha fragment inside its multiple cloning site, and the host (for example DH5 alpha) carries lacZ delta M15. Together they make working beta-galactosidase, which cuts X-gal to a blue product when IPTG induces the lac promoter. An insert in the MCS breaks lacZ alpha, so recombinant colonies stay white and non-recombinant ones are blue. For the right amount of insert use ng insert = ratio x ng vector x insert kb / vector kb, where the molar insert:vector ratio is usually 3:1.",
  why: "Cloning gives pure, unlimited amounts of one gene for sequencing, expression and study.",
  history: [
    {"year":"1970","event":"Mandel and Higa show that CaCl2-treated E. coli can take up DNA."},
    {"year":"1973","event":"Cohen, Chang, Boyer and Helling make the first recombinant plasmid and clone it in E. coli."},
    {"year":"1982","event":"Vieira and Messing make the pUC plasmids that combine blue-white screening with a short MCS."},
  ],
  now: "Modern cloning also uses Gibson assembly, Golden Gate and TA cloning, but the restriction-ligation scheme is still the basic model.",
  how: [
    "Digest vector and insert with restriction enzymes (one or two enzymes); check by gel electrophoresis and purify the bands.",
    "Dephosphorylate the vector with CIP or SAP so that it cannot self-ligate.",
    "Calculate the insert amount. Example: vector 3 kb, 50 ng, ratio 3:1, insert 1 kb gives ng insert = 3 x 50 x 1 / 3 = 50 ng.",
    "Ligate with T4 DNA ligase and ATP (about 16 °C overnight, or room temperature for 1 hour for sticky ends).",
    "Transform competent cells (CaCl2 and 42 °C heat shock, or electroporation) and allow recovery in broth for about 1 hour.",
    "Plate on LB agar with ampicillin, X-gal and IPTG; pick white colonies and confirm by colony PCR or a test digest.",
  ],
  production: [
    {"title":"Gene storage","text":"A cloned gene can be kept for years as a plasmid in a bacterial glycerol stock."},
    {"title":"Protein production","text":"The clone is moved into an expression vector to make a protein such as insulin."},
    {"title":"Sequencing and study","text":"Many copies of one fragment are needed for sequencing, mutation work and probes."},
  ],
  keyPoints: [
    "Same enzyme on both sides gives self-ligation of the vector; two enzymes or phosphatase prevent it.",
    "T4 DNA ligase needs ATP and joins 5' phosphate to 3' OH; it can also join blunt ends.",
    "Blue colony means no insert (lacZ alpha intact); white colony means insert present.",
    "IPTG is an inducer that cannot be broken down; X-gal is the colour substrate.",
    "ng insert = ratio x ng vector x insert kb / vector kb; ratio is commonly 3:1.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Cut vector and insert", '#3B82F6', "Restriction enzymes cut at their recognition sites.", "Use one or two enzymes; two give directional cloning.", "EcoRI and BamHI cut pUC19 MCS.", "Say why two enzymes are better."),
      node('n1', 50, 74, 220, 40, "Dephosphorylate", '#EF4444', "Alkaline phosphatase removes 5' phosphates from the vector.", "Vector cannot ligate to itself.", "CIP or SAP treatment.", "Insert still has its phosphates."),
      node('n2', 50, 138, 220, 40, "Ligate", '#F59E0B', "T4 DNA ligase joins insert and vector.", "Forms phosphodiester bonds using ATP.", "3:1 insert to vector molar ratio.", "Give the formula for the ng of insert."),
      node('n3', 50, 202, 220, 40, "Transform", '#10B981', "Put the DNA into competent cells.", "CaCl2 and heat shock, or electroporation.", "E. coli DH5 alpha.", "Efficiency is low, so selection is needed."),
      node('n4', 50, 266, 220, 40, "Select", '#8B5CF6', "Antibiotic kills cells without the plasmid.", "Plate on ampicillin agar.", "AmpR gene gives beta-lactamase.", "Selection separates plasmid cells only."),
      node('n5', 50, 330, 220, 40, "Screen white or blue", '#3B82F6', "Find colonies that carry an insert.", "X-gal and IPTG on the plate.", "White colony is recombinant.", "Explain insertional inactivation of lacZ alpha."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Cut vector and insert", text: "Restriction enzymes cut at their recognition sites. Use one or two enzymes; two give directional cloning.", highlight: ['n0'] },
      { title: "Dephosphorylate", text: "Alkaline phosphatase removes 5' phosphates from the vector. Vector cannot ligate to itself.", highlight: ['n1'] },
      { title: "Ligate", text: "T4 DNA ligase joins insert and vector. Forms phosphodiester bonds using ATP.", highlight: ['n2'] },
      { title: "Transform", text: "Put the DNA into competent cells. CaCl2 and heat shock, or electroporation.", highlight: ['n3'] },
      { title: "Select", text: "Antibiotic kills cells without the plasmid. Plate on ampicillin agar.", highlight: ['n4'] },
      { title: "Screen white or blue", text: "Find colonies that carry an insert. X-gal and IPTG on the plate.", highlight: ['n5'] },
    ],
  },
};
