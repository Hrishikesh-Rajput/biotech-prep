import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-alt-splicing",
  title: "Alternative Splicing and RNA Editing",
  summary: "Many proteins from one gene.",
  what: "Alternative splicing is the joining of exons in different combinations from the same pre-mRNA. This lets one gene produce several related proteins, often in different tissues. RNA editing is a change to the base sequence of an RNA after it is made. Both mean that the protein cannot always be predicted from the DNA alone.",
  why: "They help explain how a modest number of genes gives great complexity.",
  history: [
    {"year":"1980","event":"Alternative splicing of an antibody gene is shown."},
    {"year":"1986","event":"RNA editing is discovered in trypanosome mitochondria."},
    {"year":"1987","event":"Editing of apolipoprotein B mRNA is described."},
  ],
  now: "Splicing patterns are studied in cancer and nerve disease.",
  how: [
    "Exons may be skipped or included.",
    "Alternative 5' or 3' splice sites change exon length.",
    "Regulatory proteins mark exons for use or skipping.",
    "ADAR enzymes change adenosine to inosine.",
    "Cytidine deaminase changes C to U in apoB.",
  ],
  production: [
    {"title":"Diagnosis","text":"Unusual splice forms can mark disease."},
    {"title":"Drug design","text":"Treatments target a particular form of a protein."},
    {"title":"RNA base editing","text":"ADAR is being explored to correct mutations."},
  ],
  keyPoints: [
    "Most human multi-exon genes are alternatively spliced.",
    "ApoB-48 in intestine and apoB-100 in liver come from one gene.",
    "Inosine is read like guanosine.",
  ],
  diagram: {
    width: 320,
    height: 252,
    nodes: [
      node('n0', 50, 10, 220, 40, "One gene", '#3B82F6', "One pre-mRNA.", "It has several exons.", "Tropomyosin gene.", "Same DNA."),
      node('n1', 50, 74, 220, 40, "Choose exons", '#EF4444', "Different joinings.", "Splicing regulators decide.", "Exon skipping.", "Tissue specific."),
      node('n2', 50, 138, 220, 40, "Edit bases", '#F59E0B', "Sequence is changed.", "Deaminases act on the RNA.", "C to U in apoB.", "Creates a stop codon there."),
      node('n3', 50, 202, 220, 40, "Protein forms", '#10B981', "Isoforms result.", "Each mRNA is translated.", "Membrane and secreted antibodies.", "More proteins than genes."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }],
    steps: [
      { title: "One gene", text: "One pre-mRNA. It has several exons.", highlight: ['n0'] },
      { title: "Choose exons", text: "Different joinings. Splicing regulators decide.", highlight: ['n1'] },
      { title: "Edit bases", text: "Sequence is changed. Deaminases act on the RNA.", highlight: ['n2'] },
      { title: "Protein forms", text: "Isoforms result. Each mRNA is translated.", highlight: ['n3'] },
    ],
  },
};
