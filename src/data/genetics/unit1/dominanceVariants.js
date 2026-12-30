import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ge-dominance-variants",
  title: "Incomplete Dominance, Codominance, Multiple and Lethal Alleles",
  summary: "Inheritance that does not follow simple dominance.",
  what: "Some genes do not follow complete dominance. In incomplete dominance the heterozygote is intermediate, as in red x white snapdragon giving pink, and the F2 is 1 red : 2 pink : 1 white. In codominance both alleles show fully in the heterozygote, as in roan cattle and the MN and AB blood groups; the F2 is also 1 : 2 : 1. Multiple alleles means a gene has three or more forms in a population, though each person carries only two. The ABO gene has alleles IA, IB and i, giving 6 genotypes and 4 phenotypes, with IA and IB codominant and both dominant over i. For n alleles the number of genotypes is n(n+1)/2. Lethal alleles cause death, usually when homozygous, so a 3 : 1 ratio becomes 2 : 1. In yellow mice the AY allele is dominant for yellow coat but AYAY dies, and AYa x AYa gives 2 yellow : 1 agouti. Other effects are pleiotropy (one gene, many traits), penetrance and expressivity.",
  why: "These patterns explain blood groups, many diseases and why some ratios look odd.",
  history: [
    {"year":"1905","event":"Cuenot explains the 2 : 1 ratio in yellow mice."},
    {"year":"1900","event":"Landsteiner discovers the ABO blood groups."},
    {"year":"1924","event":"Bernstein shows that ABO is controlled by three alleles at one gene."},
  ],
  now: "ABO and HLA typing guide transfusion and organ matching.",
  how: [
    "Compare the heterozygote with both homozygotes to see if it is dominant, intermediate or shows both traits.",
    "Incomplete dominance: RR x WW gives all RW pink; selfing gives 1 red : 2 pink : 1 white.",
    "ABO: IAi x IBi gives 1 AB : 1 A : 1 B : 1 O. Group A is IAIA or IAi; B is IBIB or IBi; AB is IAIB; O is ii. AB x O gives A and B only.",
    "Lethal: write the Punnett square for AYa x AYa and cross out AYAY.",
    "Count survivors: 2 yellow : 1 agouti, not 3 : 1. Manx cat Mm x Mm gives 2 tailless : 1 tailed.",
  ],
  production: [
    {"title":"Blood transfusion","text":"ABO and MN typing, and paternity exclusion."},
    {"title":"Carrier screening","text":"Carriers of Tay-Sachs and cystic fibrosis are advised before marriage."},
    {"title":"Animal breeding","text":"Breeders avoid mating carriers of lethal alleles such as Manx cats."},
  ],
  keyPoints: [
    "Incomplete dominance: heterozygote intermediate; F2 1 : 2 : 1 (red, pink, white).",
    "Codominance: both alleles show (roan cattle, AB group, MN group).",
    "ABO: IA, IB, i; 3 alleles, 6 genotypes, 4 phenotypes; IA = IB > i.",
    "Genotypes for n alleles = n(n+1)/2.",
    "Recessive lethal gives a 2 : 1 ratio (yellow mouse, Manx cat, creeper fowl).",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Incomplete dom.", '#3B82F6', "Heterozygote is in between.", "Half the gene product.", "Pink snapdragon.", "F2 is 1 : 2 : 1."),
      node('n1', 170, 20, 130, 60, "Codominance", '#EF4444', "Both alleles fully show.", "Two products made.", "Roan cattle, AB group.", "F2 is 1 : 2 : 1."),
      node('n2', 20, 110, 130, 60, "Multiple alleles", '#F59E0B', "Three or more alleles.", "Each person has two.", "ABO: IA, IB, i.", "Genotypes n(n+1)/2."),
      node('n3', 170, 110, 130, 60, "Lethal alleles", '#10B981', "Allele causes death.", "Homozygote dies.", "Yellow mouse AY.", "Ratio 2 : 1."),
      node('n4', 20, 200, 130, 60, "ABO groups", '#8B5CF6', "Four phenotypes.", "IA and IB codominant.", "A x B can give O.", "Learn the table."),
      node('n5', 170, 200, 130, 60, "Other effects", '#3B82F6', "Pleiotropy and penetrance.", "One gene many traits.", "Sickle cell allele.", "Define each."),
    ],
    edges: [],
    steps: [
      { title: "Incomplete dom.", text: "Heterozygote is in between. Half the gene product.", highlight: ['n0'] },
      { title: "Codominance", text: "Both alleles fully show. Two products made.", highlight: ['n1'] },
      { title: "Multiple alleles", text: "Three or more alleles. Each person has two.", highlight: ['n2'] },
      { title: "Lethal alleles", text: "Allele causes death. Homozygote dies.", highlight: ['n3'] },
      { title: "ABO groups", text: "Four phenotypes. IA and IB codominant.", highlight: ['n4'] },
      { title: "Other effects", text: "Pleiotropy and penetrance. One gene many traits.", highlight: ['n5'] },
    ],
  },
};
