import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ge-extranuclear",
  title: "Mitochondrial, Chloroplast and Maternal Effect Inheritance",
  summary: "Inheritance outside the nucleus.",
  what: "Extranuclear inheritance is the inheritance of genes in mitochondria and chloroplasts, which have their own circular DNA. It follows non-Mendelian patterns and is usually maternal because the egg gives the cytoplasm and the sperm or pollen gives almost none. Reciprocal crosses give different results and there are no Mendelian ratios. Human mtDNA has 16,569 bp and 37 genes: 13 protein genes, 22 tRNA genes and 2 rRNA genes. An affected mother passes a mitochondrial disease to all her children, while an affected father passes it to none. Heteroplasmy is a mixture of normal and mutant mtDNA and disease appears above a threshold; examples are LHON, MELAS and MERRF. In four o'clock (Mirabilis jalapa) Correns showed in 1909 that seedling colour follows the seed parent. In Chlamydomonas chloroplast genes come from the mt+ parent (Sager). Cytoplasmic male sterility in maize and rice is used for hybrid seed. A maternal effect is different: the phenotype follows the nuclear genotype of the mother, as in snail shell coiling (Lymnaea), where the ratio appears one generation late.",
  why: "Organelle genes explain maternal diseases and are used in forensics, ancestry and plant breeding.",
  history: [
    {"year":"1909","event":"Correns reports maternal inheritance of leaf variegation in Mirabilis."},
    {"year":"1954","event":"Sager shows chloroplast genes in Chlamydomonas pass through the mt+ parent."},
    {"year":"1988","event":"Wallace links a mtDNA point mutation to LHON."},
  ],
  now: "Mitochondrial replacement therapy and mtDNA testing are in clinical use.",
  how: [
    "Do reciprocal crosses; if results differ and ratios are not Mendelian, suspect organelle genes.",
    "Trace the trait in a pedigree: affected mother gives all children affected; affected father gives none.",
    "Heteroplasmy: a bottleneck during egg formation gives siblings different amounts of mutant mtDNA; disease shows above the threshold.",
    "Mirabilis: egg from a green branch gives green, from a white branch gives white seedlings, from a variegated branch gives green, white and variegated.",
    "Snail coiling: dd sinistral female x DD male gives all Dd sinistral F1; F2 are all dextral; the F3 shows 3 dextral : 1 sinistral because the mother's genotype decides.",
  ],
  production: [
    {"title":"Medicine","text":"Mitochondrial replacement therapy prevents severe mtDNA disease."},
    {"title":"Forensics","text":"mtDNA identifies remains and traces maternal lines."},
    {"title":"Plant breeding","text":"Cytoplasmic male sterility gives hybrid maize, rice and sorghum seed."},
  ],
  keyPoints: [
    "Organelle genes pass through the egg cytoplasm; reciprocal crosses differ.",
    "Human mtDNA: 16,569 bp, 37 genes (13 protein, 22 tRNA, 2 rRNA).",
    "Heteroplasmy and the threshold effect; examples LHON, MELAS, MERRF.",
    "Mirabilis variegation (Correns, 1909): the seed parent decides the seedling colour.",
    "Maternal effect: nuclear genotype of the mother decides offspring phenotype for one generation (snail coiling).",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Egg cytoplasm", '#3B82F6', "Carries organelles.", "Sperm gives almost none.", "About 100,000 mtDNA copies.", "Reason for maternal pattern."),
      node('n1', 50, 74, 220, 40, "Mitochondrial DNA", '#EF4444', "Circular, 16,569 bp.", "37 genes.", "LHON, MELAS, MERRF.", "Heteroplasmy."),
      node('n2', 50, 138, 220, 40, "Chloroplast DNA", '#F59E0B', "Circular, about 150 kb.", "Photosynthesis genes.", "Mirabilis, Chlamydomonas.", "Seed parent decides."),
      node('n3', 50, 202, 220, 40, "Heteroplasmy", '#10B981', "Normal and mutant mixed.", "Threshold effect.", "Siblings differ.", "Bottleneck in egg."),
      node('n4', 50, 266, 220, 40, "Maternal effect", '#8B5CF6', "Mother's nuclear gene.", "Product stored in egg.", "Snail coiling, bicoid.", "One generation late."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Egg cytoplasm", text: "Carries organelles. Sperm gives almost none.", highlight: ['n0'] },
      { title: "Mitochondrial DNA", text: "Circular, 16,569 bp. 37 genes.", highlight: ['n1'] },
      { title: "Chloroplast DNA", text: "Circular, about 150 kb. Photosynthesis genes.", highlight: ['n2'] },
      { title: "Heteroplasmy", text: "Normal and mutant mixed. Threshold effect.", highlight: ['n3'] },
      { title: "Maternal effect", text: "Mother's nuclear gene. Product stored in egg.", highlight: ['n4'] },
    ],
  },
};
