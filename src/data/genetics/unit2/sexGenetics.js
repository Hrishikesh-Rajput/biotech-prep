import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ge-sex-genetics",
  title: "Sex Determination, Sex Linkage, Dosage Compensation and Pedigrees",
  summary: "Sex chromosomes and the inheritance of sex-linked traits.",
  what: "Sex determination is the mechanism that decides male or female. The heterogametic sex makes two kinds of gametes: XY male in humans and Drosophila, ZW female in birds and butterflies, XO male in grasshoppers. In bees, ants and wasps fertilised eggs become females and unfertilised eggs become males (haplodiploidy). In mammals the SRY gene on the Y switches the gonad to a testis, so XXY (Klinefelter) is male and XO (Turner) is female. Drosophila sex depends on the X to autosome ratio, and reptile eggs can use temperature. X-linked genes show criss-cross inheritance: Morgan crossed white-eyed Drosophila in 1910 and showed the eye colour gene is on the X. Males are hemizygous, so one recessive allele shows, as in haemophilia and red-green colour blindness. Dosage compensation equalises X gene activity: mammals inactivate one X at random (Lyon hypothesis, Xist RNA, Barr body), Drosophila doubles the male X, and C. elegans halves both X. Number of Barr bodies = number of X chromosomes - 1. A pedigree is a family tree, and its pattern shows whether a trait is autosomal dominant, autosomal recessive or X-linked.",
  why: "These rules are used to calculate the risk of sex-linked disease in a family.",
  history: [
    {"year":"1910","event":"Morgan finds the white-eyed mutant and sex-linked inheritance in Drosophila."},
    {"year":"1921","event":"Bridges proposes the X to autosome ratio for Drosophila sex."},
    {"year":"1961","event":"Mary Lyon proposes random X inactivation."},
  ],
  now: "SRY testing, karyotyping and pedigree analysis are used in clinics and in sport.",
  how: [
    "Find the sex chromosome system: XY, XO, ZW or haplodiploid, and which sex is heterogametic.",
    "For an X-linked cross, write the parents as XCXc x XCY, make the Punnett square and list sons and daughters separately.",
    "Carrier mother x normal father: half the sons are affected and half the daughters are carriers; an affected father passes the allele to all daughters, never to sons.",
    "Dosage compensation: Xist RNA coats one X in each cell, the X condenses into a Barr body and the choice is passed on to daughter cells, so females are mosaics (calico cat).",
    "Read a pedigree: unaffected parents with an affected child means recessive; every generation affected means dominant; many males affected and no male-to-male transmission means X-linked recessive.",
  ],
  production: [
    {"title":"Counselling","text":"Risk of haemophilia, Duchenne dystrophy or colour blindness is worked out."},
    {"title":"Diagnosis","text":"Barr body test or karyotype detects Turner and Klinefelter syndromes."},
    {"title":"Poultry","text":"Sex-linked feather colour (barred hen x non-barred cock) sexes chicks at hatching."},
  ],
  keyPoints: [
    "XY male mammals; ZW female birds; XO grasshopper; haplodiploidy in bees.",
    "SRY on the Y decides maleness in mammals; Drosophila uses the X:A ratio.",
    "X-linked recessive: more males affected, criss-cross inheritance, no male-to-male transmission.",
    "Dosage compensation: X inactivation (Barr body), male X hyperactivation in Drosophila, halving in C. elegans.",
    "Barr bodies = X - 1; Xist is the RNA gene on the X inactivation centre.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "XX-XY and XO", '#3B82F6', "Male heterogametic.", "Sperm decides sex.", "Human, grasshopper.", "SRY on Y."),
      node('n1', 170, 20, 130, 60, "ZZ-ZW", '#EF4444', "Female heterogametic.", "Egg decides sex.", "Birds, butterflies.", "Opposite to XY."),
      node('n2', 20, 110, 130, 60, "Haplodiploidy", '#F59E0B', "Ploidy sets sex.", "Fertilised = female.", "Honeybee drone.", "Males have no father."),
      node('n3', 170, 110, 130, 60, "Sex linkage", '#10B981', "Genes on the X.", "Males are hemizygous.", "Haemophilia, colour blind.", "Criss-cross inheritance."),
      node('n4', 20, 200, 130, 60, "Dosage comp.", '#8B5CF6', "One X silenced.", "Xist RNA coats the X.", "Barr body, calico cat.", "Barr = X - 1."),
      node('n5', 170, 200, 130, 60, "Pedigree", '#3B82F6', "Family tree.", "Read the pattern.", "Dominant, recessive, X-linked.", "Know the symbols."),
    ],
    edges: [],
    steps: [
      { title: "XX-XY and XO", text: "Male heterogametic. Sperm decides sex.", highlight: ['n0'] },
      { title: "ZZ-ZW", text: "Female heterogametic. Egg decides sex.", highlight: ['n1'] },
      { title: "Haplodiploidy", text: "Ploidy sets sex. Fertilised = female.", highlight: ['n2'] },
      { title: "Sex linkage", text: "Genes on the X. Males are hemizygous.", highlight: ['n3'] },
      { title: "Dosage comp.", text: "One X silenced. Xist RNA coats the X.", highlight: ['n4'] },
      { title: "Pedigree", text: "Family tree. Read the pattern.", highlight: ['n5'] },
    ],
  },
};
