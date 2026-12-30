import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gx-expression-vectors",
  title: "Expression Vectors",
  summary: "Vectors designed to make large amounts of a protein.",
  what: "An expression vector carries the gene together with everything the host needs to make the protein: a promoter, a ribosome binding site (Shine-Dalgarno sequence in bacteria), a start codon, the gene, a terminator, an origin of replication and a selection marker such as ampR or kanR. The promoter controls how much mRNA is made. The lac promoter is switched on by IPTG, a lactose analogue that is not broken down. The tac promoter is a hybrid of trp and lac promoters and is stronger. The T7 promoter is used in pET vectors in hosts such as BL21(DE3), which carry the T7 RNA polymerase gene under the lac control, so IPTG makes T7 RNA polymerase and then the target protein. Other promoters are araBAD (induced by arabinose) and lambda pL (induced by heat). Tags are added to give fusion proteins that are easy to purify: His-tag (six histidines) binds nickel columns and is eluted with imidazole, GST binds glutathione, and MBP binds amylose. A cleavage site for TEV protease, thrombin or Factor Xa removes the tag. Eukaryotic vectors use promoters such as CMV, GAL1 or AOX1.",
  why: "Making enough protein for medicine, research and industry needs a controlled strong promoter.",
  history: [
    {"year":"1977","event":"Somatostatin is expressed in E. coli, the first human protein from a synthetic gene."},
    {"year":"1978","event":"Human insulin chains are made in E. coli by Genentech."},
    {"year":"1990","event":"Studier develops the T7 expression system."},
  ],
  now: "Tags and cell-free systems make protein purification fast for structure and drug work.",
  how: [
    "Clone the gene in frame after the promoter and ribosome binding site, with the tag if wanted.",
    "Transform the host and select with the antibiotic.",
    "Grow cells to mid-log phase (OD600 about 0.6) and add IPTG to induce.",
    "Lyse the cells and purify by affinity chromatography, for example Ni-NTA for a His-tag.",
    "Cut off the tag with a protease if needed and check the protein by SDS-PAGE.",
  ],
  production: [
    {"title":"Therapeutic proteins","text":"Insulin and growth hormone are produced in expression hosts."},
    {"title":"Structural biology","text":"Tagged proteins are purified for crystallography."},
    {"title":"Vaccines","text":"Yeast makes the hepatitis B surface antigen."},
  ],
  keyPoints: [
    "Parts of an expression vector: promoter, RBS, start codon, gene, terminator, ori, selection marker.",
    "IPTG is a non-metabolisable lactose analogue that induces the lac, tac and T7 (in DE3 hosts) systems.",
    "His-tag binds Ni-NTA and is eluted with imidazole; GST binds glutathione.",
    "Eukaryotic genes expressed in E. coli must be cDNA because bacteria cannot splice introns.",
    "High expression may form insoluble inclusion bodies.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 20, 20, 130, 60, "lac promoter", '#3B82F6', "Inducible by IPTG.", "IPTG inactivates the repressor.", "pUC and pGEX.", "Leaky."),
      node('n1', 170, 20, 130, 60, "tac promoter", '#EF4444', "Hybrid trp and lac.", "Strong and IPTG inducible.", "pGEX vectors.", "Stronger than lac."),
      node('n2', 20, 110, 130, 60, "T7 promoter", '#F59E0B', "Used by T7 RNA polymerase.", "Needs a DE3 host.", "pET vectors in BL21(DE3).", "Very high yield."),
      node('n3', 170, 110, 130, 60, "His-tag", '#10B981', "Six histidines.", "Binds nickel resin.", "Elute with imidazole.", "Small tag."),
      node('n4', 20, 200, 130, 60, "GST tag", '#8B5CF6', "26 kDa tag.", "Binds glutathione.", "Elute with reduced glutathione.", "Also helps solubility."),
      node('n5', 170, 200, 130, 60, "Selection marker", '#3B82F6', "Gene for antibiotic resistance.", "Only plasmid cells grow.", "ampR, kanR.", "Plasmid retention."),
      node('n6', 20, 290, 130, 60, "Cleavage site", '#EF4444', "Protease site.", "Removes the tag.", "TEV, thrombin.", "Tag-free protein."),
    ],
    edges: [],
    steps: [
      { title: "lac promoter", text: "Inducible by IPTG. IPTG inactivates the repressor.", highlight: ['n0'] },
      { title: "tac promoter", text: "Hybrid trp and lac. Strong and IPTG inducible.", highlight: ['n1'] },
      { title: "T7 promoter", text: "Used by T7 RNA polymerase. Needs a DE3 host.", highlight: ['n2'] },
      { title: "His-tag", text: "Six histidines. Binds nickel resin.", highlight: ['n3'] },
      { title: "GST tag", text: "26 kDa tag. Binds glutathione.", highlight: ['n4'] },
      { title: "Selection marker", text: "Gene for antibiotic resistance. Only plasmid cells grow.", highlight: ['n5'] },
      { title: "Cleavage site", text: "Protease site. Removes the tag.", highlight: ['n6'] },
    ],
  },
};
