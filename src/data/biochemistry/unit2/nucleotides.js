import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bc-nucleotides",
  title: "Nucleotides, DNA Forms and RNA Types",
  summary: "Nucleotide structure, the double helix, A, B and Z DNA, and the kinds of RNA.",
  what: "A nucleotide is a nitrogenous base, a pentose sugar and one or more phosphate groups; a nucleoside lacks the phosphate. The sugar is ribose in RNA and 2′-deoxyribose in DNA. Purines (adenine, guanine) have two rings; pyrimidines (cytosine, thymine, uracil) have one; thymine is found in DNA and uracil in RNA. The base joins C-1′ of the sugar by a β-N-glycosidic bond and the phosphate is at C-5′. Nucleotides join by 3′→5′ phosphodiester bonds, so a strand has a 5′ end and a 3′ end and is written 5′→3′. Chargaff's rules state A = T and G = C in DNA. In the Watson-Crick model two antiparallel strands form a right-handed double helix, held by hydrogen bonds (A=T two, G≡C three), with a width of 2 nm, 10 base pairs and 3.4 nm per turn in the common B form. A-DNA is wider with 11 bp per turn (found in dehydrated DNA and RNA-DNA hybrids); Z-DNA is a left-handed zig-zag helix with 12 bp per turn, favoured by alternating purine-pyrimidine sequences such as CGCGCG and high salt. RNA has ribose and uracil and is usually single stranded with stem-loops: mRNA carries the message, tRNA is the cloverleaf adaptor with an anticodon, rRNA forms the ribosome, and small RNAs (snRNA, miRNA, siRNA) and lncRNA regulate genes; ribozymes are RNA enzymes.",
  why: "Nucleotides carry genetic information and also energy (ATP), signals (cAMP) and coenzymes (NAD⁺).",
  history: [
    {"year":"1869","event":"Friedrich Miescher isolates nuclein from white blood cells."},
    {"year":"1950","event":"Erwin Chargaff finds that A equals T and G equals C in DNA."},
    {"year":"1953","event":"Watson and Crick propose the double helix using X-ray data of Franklin and Wilkins."},
  ],
  now: "DNA sequencing, PCR, CRISPR guide RNAs and mRNA vaccines are all built on nucleic acid structure.",
  how: [
    "Join a base to C-1′ of the sugar to make a nucleoside, then add phosphate at C-5′ to make a nucleotide.",
    "Link the 3′-OH of one nucleotide to the 5′-phosphate of the next with a phosphodiester bond to build a strand with 5′→3′ polarity.",
    "Pair two antiparallel strands by hydrogen bonds: purine with pyrimidine, A with T (two bonds) and G with C (three bonds).",
    "The paired strands twist into a right-handed B-DNA helix (10 bp per turn, 3.4 nm pitch, 2 nm wide); other conditions give A-DNA or left-handed Z-DNA.",
    "In RNA the strand folds on itself by A-U and G-C pairs into hairpins and cloverleaf shapes, giving mRNA, tRNA, rRNA and regulatory RNAs.",
  ],
  production: [
    {"title":"Techniques","text":"PCR, sequencing, DNA fingerprinting with STRs, blots and microarrays rest on base pairing and melting (Tm)."},
    {"title":"Drugs","text":"Nucleoside analogues (AZT, acyclovir, 5-FU), rifampicin and ciprofloxacin act on nucleic acid synthesis; allopurinol lowers uric acid in gout."},
    {"title":"RNA therapy","text":"mRNA vaccines, siRNA drugs and CRISPR guide RNAs are RNA-based medicines."},
  ],
  keyPoints: [
    "Nucleotide = base + pentose + phosphate; nucleoside = base + sugar; purines A and G, pyrimidines C, T and U.",
    "Phosphodiester bond joins the 3′-OH to the 5′-phosphate; the strand has 5′→3′ polarity.",
    "Watson-Crick: antiparallel right-handed helix; A=T (2 H-bonds), G≡C (3); 10 bp per turn, 3.4 nm pitch, 2 nm wide.",
    "B-DNA is standard; A-DNA is wide with 11 bp per turn; Z-DNA is left-handed with 12 bp per turn.",
    "RNA types: mRNA, tRNA (cloverleaf, anticodon), rRNA, snRNA, miRNA, siRNA, lncRNA and ribozymes.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Nucleotide", '#3B82F6', "Base, pentose and phosphate.", "N-glycosidic bond at C-1′.", "AMP, dGTP.", "Nucleoside has no phosphate."),
      node('n1', 50, 74, 220, 40, "Purines and pyrimidines", '#EF4444', "A, G have two rings; C, T, U one.", "Thymine in DNA, uracil in RNA.", "Adenine, cytosine.", "Pure As Gold: A and G."),
      node('n2', 50, 138, 220, 40, "Phosphodiester bond", '#F59E0B', "3′-OH to 5′-phosphate link.", "Condensation, strand grows 5′→3′.", "DNA strand backbone.", "Negative backbone charge."),
      node('n3', 50, 202, 220, 40, "Base pairing", '#10B981', "A with T, G with C.", "Hydrogen bonds link antiparallel strands.", "Two or three H-bonds.", "Chargaff A = T, G = C."),
      node('n4', 50, 266, 220, 40, "DNA forms", '#8B5CF6', "B, A and Z helices.", "Depends on water and sequence.", "Z-DNA left handed, 12 bp.", "B has 10 bp per turn."),
      node('n5', 50, 330, 220, 40, "RNA types", '#3B82F6', "Single stranded, ribose, uracil.", "Folds into stems and loops.", "mRNA, tRNA, rRNA.", "tRNA has anticodon."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Nucleotide", text: "Base, pentose and phosphate. N-glycosidic bond at C-1′.", highlight: ['n0'] },
      { title: "Purines and pyrimidines", text: "A, G have two rings; C, T, U one. Thymine in DNA, uracil in RNA.", highlight: ['n1'] },
      { title: "Phosphodiester bond", text: "3′-OH to 5′-phosphate link. Condensation, strand grows 5′→3′.", highlight: ['n2'] },
      { title: "Base pairing", text: "A with T, G with C. Hydrogen bonds link antiparallel strands.", highlight: ['n3'] },
      { title: "DNA forms", text: "B, A and Z helices. Depends on water and sequence.", highlight: ['n4'] },
      { title: "RNA types", text: "Single stranded, ribose, uracil. Folds into stems and loops.", highlight: ['n5'] },
    ],
  },
};
