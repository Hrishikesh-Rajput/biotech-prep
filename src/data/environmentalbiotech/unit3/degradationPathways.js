import { node } from '../../cellbiology/unit4/node';

export default {
  id: "eb-degradation-pathways",
  title: "Degradation Pathways, Heavy Metals, Biosurfactants and GEMs",
  summary: "How microbes degrade hydrocarbons, pesticides and PCBs, handle metals, use biosurfactants, and how GEMs like Pseudomonas help.",
  what: "Hydrocarbons are degraded by oxygenase enzymes: alkanes are oxidised at the end of the chain to alcohol, aldehyde and fatty acid, which enter beta-oxidation, while aromatics such as benzene are converted by dioxygenases to catechol, whose ring is opened by catechol 1,2-dioxygenase (ortho cleavage) or catechol 2,3-dioxygenase (meta cleavage) and the products enter the TCA cycle. Pesticides are broken down in steps: 2,4-D is degraded by Cupriavidus necator JMP134 using the pJP4 plasmid (tfd genes), atrazine by Pseudomonas sp. ADP using atz genes through hydroxyatrazine to cyanuric acid, and parathion is hydrolysed by organophosphate hydrolase (opd gene) to p-nitrophenol. Polychlorinated biphenyls (PCBs) are attacked by the biphenyl (bph) pathway in aerobes such as Burkholderia xenovorans LB400 for lightly chlorinated types, while highly chlorinated PCBs are first dechlorinated by anaerobes such as Dehalococcoides (reductive dechlorination). Heavy metals cannot be destroyed, so microbes change their form: Hg(II) is reduced to volatile Hg(0) by mercuric reductase (mer operon), Cr(VI) to less soluble Cr(III), and sulfate-reducing bacteria precipitate metals as sulfides; biosorption and bioaccumulation also remove metals. Biosurfactants such as rhamnolipids (Pseudomonas aeruginosa), surfactin (Bacillus subtilis) and sophorolipids (Candida bombicola) lower surface tension and increase the availability of oily pollutants. Genetically engineered microbes (GEMs) carry added or combined degradative genes, as in the oil-degrading Pseudomonas of Chakrabarty and the lux reporter strain Pseudomonas fluorescens HK44. Release of GEMs is regulated because of the risk of gene spread, so containment and suicide genes are used.",
  why: "These pathways explain how each class of pollutant is removed and which organism and gene to use.",
  history: [
    {"year":"1970s","event":"Chakrabarty constructs a multi-plasmid Pseudomonas that degrades several oil hydrocarbons."},
    {"year":"1980","event":"The US Supreme Court in Diamond v. Chakrabarty allows a patent on a living engineered microbe."},
    {"year":"1996","event":"Pseudomonas fluorescens HK44 is approved for a field test as a naphthalene-sensing and degrading GEM."},
  ],
  now: "Research focuses on engineered consortia, enzymes for PCB and pesticide removal, and biosurfactant-assisted cleanup.",
  how: [
    "Hydrocarbon: alkane to alcohol to aldehyde to fatty acid to beta-oxidation to acetyl-CoA; aromatic to catechol to ring cleavage to TCA intermediates.",
    "Pesticide: a hydrolase or dehalogenase first removes the toxic group (chlorine or phosphate), then the ring is cleaved.",
    "PCB: anaerobic reductive dechlorination of high-chlorine PCBs, then aerobic bph pathway to chlorobenzoate.",
    "Metal: reduce, precipitate, sorb or volatilise the metal using enzymes, sulfide, cell walls or metallothioneins.",
    "Biosurfactant or GEM: add the surfactant to mobilise oil, or release a strain with added genes under permit and monitor it.",
  ],
  production: [
    {"title":"Oil-polluted sites","text":"Pseudomonas putida with the TOL plasmid degrades toluene and xylene; biosurfactants help break up oil."},
    {"title":"Pesticide and PCB sites","text":"Atrazine-, parathion- and 2,4-D-degrading strains clean soil; Dehalococcoides plus Burkholderia treats PCBs."},
    {"title":"Metal waste water","text":"Mercury-resistant bacteria and sulfate-reducing bacteria reduce or precipitate metals."},
  ],
  keyPoints: [
    "Hydrocarbons are attacked by oxygenases; catechol is the key aromatic intermediate, cleaved by ortho or meta routes.",
    "PCBs: anaerobic dechlorination for high chlorine, aerobic bph pathway for low chlorine.",
    "Metals are not degraded; they are reduced, precipitated, sorbed or volatilised (mer operon for mercury).",
    "Biosurfactants include rhamnolipids, surfactin and sophorolipids; they raise bioavailability.",
    "Chakrabarty made the first patented GEM; Pseudomonas has many degradative plasmids (TOL, NAH, CAM, OCT).",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Hydrocarbon pathway", '#3B82F6', "Alkane or aromatic oxidised.", "Oxygenase, catechol, ortho or meta cleavage, TCA cycle.", "Toluene to catechol by TOL plasmid.", "Draw the flow."),
      node('n1', 50, 74, 220, 40, "Pesticide pathway", '#EF4444', "Remove toxic group then ring.", "Hydrolase or dehalogenase; ring cleavage.", "Atrazine to cyanuric acid.", "Name the gene."),
      node('n2', 50, 138, 220, 40, "PCB pathway", '#F59E0B', "Dechlorinate then oxidise.", "Anaerobic reductive step, then bph route.", "Burkholderia LB400.", "Two-stage process."),
      node('n3', 50, 202, 220, 40, "Heavy metal removal", '#10B981', "Change form, not destroy.", "Reduce, precipitate, sorb or volatilise.", "Hg(II) to Hg(0) by MerA.", "Metals persist."),
      node('n4', 50, 266, 220, 40, "Biosurfactants", '#8B5CF6', "Natural detergents.", "Lower surface tension, form micelles, raise availability.", "Rhamnolipid from P. aeruginosa.", "Mention CMC."),
      node('n5', 50, 330, 220, 40, "GEMs (Pseudomonas)", '#3B82F6', "Engineered degraders.", "Add or combine genes; control with suicide genes.", "Chakrabarty strain, HK44.", "Name risks."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Hydrocarbon pathway", text: "Alkane or aromatic oxidised. Oxygenase, catechol, ortho or meta cleavage, TCA cycle.", highlight: ['n0'] },
      { title: "Pesticide pathway", text: "Remove toxic group then ring. Hydrolase or dehalogenase; ring cleavage.", highlight: ['n1'] },
      { title: "PCB pathway", text: "Dechlorinate then oxidise. Anaerobic reductive step, then bph route.", highlight: ['n2'] },
      { title: "Heavy metal removal", text: "Change form, not destroy. Reduce, precipitate, sorb or volatilise.", highlight: ['n3'] },
      { title: "Biosurfactants", text: "Natural detergents. Lower surface tension, form micelles, raise availability.", highlight: ['n4'] },
      { title: "GEMs (Pseudomonas)", text: "Engineered degraders. Add or combine genes; control with suicide genes.", highlight: ['n5'] },
    ],
  },
};
