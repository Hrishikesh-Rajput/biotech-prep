import { node } from '../../cellbiology/unit4/node';

export default {
  id: "pt-chloroplast-editing",
  title: "Chloroplast Transformation and Genome Editing (CRISPR in Crops)",
  summary: "Changing the plastid genome and editing crop genes precisely.",
  what: "Chloroplast (plastid) transformation puts the transgene into the circular plastid genome (plastome, about 120 to 160 kb) instead of the nucleus. The gene is placed in a vector between two flanking sequences from the plastome, and these direct homologous recombination into a chosen spacer. DNA is delivered by the gene gun, and the marker is usually aadA, which gives resistance to spectinomycin and streptomycin. Cells are re-selected repeatedly until all plastome copies carry the gene (homoplasmy). Tobacco was first transformed by Svab and Maliga (1990). Advantages are very high expression because each cell holds up to thousands of plastome copies, no gene silencing or position effect, expression of several genes together as an operon, and gene containment, because plastids are inherited from the mother in most crops, so pollen does not carry the transgene. Limits are poor transformation of cereals and no glycosylation. Genome editing makes a targeted change in the plant genome. ZFNs and TALENs are protein nucleases. CRISPR-Cas9 uses a guide RNA of about 20 nt and Cas9 cuts next to a PAM sequence (NGG) to make a double-strand break. Non-homologous end joining gives small insertions or deletions that knock out a gene, and homology-directed repair with a template gives precise edits. Base editors and prime editors change a base without a break. The edited plant can be free of foreign DNA, and in India edited plants without foreign DNA (SDN-1 and SDN-2) are exempted from GM rules.",
  why: "Plastid transformation gives high protein yield with gene containment, and CRISPR gives precise crop improvement.",
  history: [
    {"year":"1990","event":"Svab, Hajdukiewicz and Maliga report stable plastid transformation in tobacco."},
    {"year":"2012","event":"Jinek, Charpentier and Doudna show CRISPR-Cas9 can be programmed with a guide RNA."},
    {"year":"2013","event":"CRISPR-Cas9 is used to edit rice, wheat, tobacco and Arabidopsis genes."},
  ],
  now: "Edited crops such as GABA-rich tomato are on the market in some countries, and India has released genome-edited rice.",
  how: [
    "Clone the transgene and aadA between plastome flanking sequences.",
    "Coat gold particles and bombard leaves or callus.",
    "Select on spectinomycin and repeat to reach homoplasmy.",
    "For CRISPR design a 20 nt guide next to an NGG PAM and clone it with Cas9.",
    "Deliver the construct by Agrobacterium or gene gun, regenerate plants and screen for edits.",
    "Segregate away the Cas9 transgene in the next generation.",
  ],
  production: [
    {"title":"Plastid vaccines","text":"Antigens and enzymes are made at high levels in tobacco and lettuce chloroplasts."},
    {"title":"Gene knockout","text":"CRISPR knockout makes a non-browning mushroom and disease-resistant rice."},
    {"title":"Quality traits","text":"Edited tomato has more GABA and waxy maize has a changed starch."},
  ],
  keyPoints: [
    "Plastid transformation uses homologous recombination and aadA.",
    "Homoplasmy means all plastome copies are transformed.",
    "Maternal inheritance gives transgene containment.",
    "CRISPR-Cas9 needs guide RNA, Cas9 and a PAM (NGG).",
    "SDN-1 edits are exempt from GM rules in India.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Vector with flanks", '#3B82F6', "Transgene plus aadA between plastome sequences.", "Gene gun delivers it.", "Tobacco leaf.", "Flanks decide the insertion site."),
      node('n1', 50, 74, 220, 40, "Homologous recombination", '#EF4444', "Flanks pair with the plastome.", "Gene is inserted in the spacer.", "trnV-rps12 region.", "Double crossover."),
      node('n2', 50, 138, 220, 40, "Homoplasmy", '#F59E0B', "Selection repeated.", "Spectinomycin on shoots.", "All plastome copies transformed.", "Uniform plant."),
      node('n3', 50, 202, 220, 40, "Guide RNA and Cas9", '#10B981', "20 nt guide leads Cas9 to DNA.", "Cuts 3 bp before PAM.", "Rice gene knockout.", "PAM is NGG."),
      node('n4', 50, 266, 220, 40, "Repair outcome", '#8B5CF6', "Cell repairs the break.", "NHEJ gives indels and HDR gives precise change.", "Edited line.", "Remove Cas9 by crossing."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Vector with flanks", text: "Transgene plus aadA between plastome sequences. Gene gun delivers it.", highlight: ['n0'] },
      { title: "Homologous recombination", text: "Flanks pair with the plastome. Gene is inserted in the spacer.", highlight: ['n1'] },
      { title: "Homoplasmy", text: "Selection repeated. Spectinomycin on shoots.", highlight: ['n2'] },
      { title: "Guide RNA and Cas9", text: "20 nt guide leads Cas9 to DNA. Cuts 3 bp before PAM.", highlight: ['n3'] },
      { title: "Repair outcome", text: "Cell repairs the break. NHEJ gives indels and HDR gives precise change.", highlight: ['n4'] },
    ],
  },
};
