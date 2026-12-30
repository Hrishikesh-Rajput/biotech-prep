import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ge-mendel",
  title: "Mendel's Experiments and Laws",
  summary: "How pea crosses revealed the rules of heredity.",
  what: "Mendelian genetics studies how traits pass from parents to offspring in fixed ratios. Gregor Mendel, a monk at Brno, crossed about 28,000 garden pea plants (Pisum sativum) between 1856 and 1863. The pea was ideal because it has clear contrasting traits, is self-pollinating so pure lines exist, can be cross-pollinated by hand, and has a short life cycle. He studied seven traits such as tall or dwarf, round or wrinkled seed and yellow or green seed. A gene is a unit of heredity and its alternative forms are alleles, such as T for tall and t for dwarf. A dominant allele shows in the heterozygote and a recessive allele is masked. Genotype is the allele makeup (Tt) and phenotype is the visible trait (tall). A monohybrid cross (TT x tt) gives all tall F1 and a 3 tall : 1 dwarf F2, with genotype ratio 1 TT : 2 Tt : 1 tt. A dihybrid cross (RRYY x rryy) gives all round yellow F1 and a 9 : 3 : 3 : 1 F2 (Mendel counted 315 : 108 : 101 : 32). This gives three laws: dominance, segregation (alleles separate in gametes) and independent assortment (genes of different pairs assort freely).",
  why: "These laws let us predict the chance of a trait or disease in any cross or family.",
  history: [
    {"year":"1865","event":"Mendel reads his pea results to the Natural History Society of Brunn (published 1866)."},
    {"year":"1900","event":"De Vries, Correns and Tschermak independently rediscover Mendel's work."},
    {"year":"1902","event":"Sutton and Boveri link Mendel's factors to chromosomes."},
  ],
  now: "Mendel's ratios are the starting point for breeding, genetic counselling and every genetics practical.",
  how: [
    "Cross two pure lines (P): TT tall x tt dwarf; each parent makes only one gamete type, T or t.",
    "F1 is all Tt tall (law of dominance); self the F1 so each plant makes T and t gametes in equal numbers.",
    "Fill a Punnett square: F2 is 1 TT : 2 Tt : 1 tt, which is 3 tall : 1 dwarf (law of segregation).",
    "Dihybrid RrYy x RrYy: four gametes RY, Ry, rY, ry; 16-box square gives 9 : 3 : 3 : 1 (independent assortment).",
    "Use the forked-line method: (3 round : 1 wrinkled) x (3 yellow : 1 green) = 9 : 3 : 3 : 1. For n gene pairs gametes = 2^n, F2 genotypes = 3^n, F2 combinations = 4^n. Example: AaBbCc gives 8 gametes and 27 genotypes.",
  ],
  production: [
    {"title":"Disease risk","text":"Cystic fibrosis, albinism and PKU are recessive and Huntington disease is dominant, so parents get a risk estimate."},
    {"title":"Breeding","text":"Breeders choose parents and predict how many offspring carry a wanted trait."},
    {"title":"Gene mapping","text":"Mendelian ratios are the base for marker work and linkage maps."},
  ],
  keyPoints: [
    "Mendel used Pisum sativum and seven traits; work done 1856-1863 and rediscovered in 1900.",
    "Monohybrid F2: phenotype 3 : 1, genotype 1 : 2 : 1. Dihybrid F2: 9 : 3 : 3 : 1.",
    "Laws: dominance, segregation (purity of gametes), independent assortment.",
    "Segregation is separation of homologues in anaphase I; assortment is random orientation of bivalents in metaphase I.",
    "Gametes = 2^n; F2 genotypes = 3^n. Independent assortment holds only for unlinked genes.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Parents (P)", '#3B82F6', "Two pure lines.", "TT x tt.", "Tall x dwarf pea.", "Write both genotypes."),
      node('n1', 170, 20, 130, 60, "F1 generation", '#EF4444', "All hybrids Tt.", "One allele hides the other.", "All tall.", "Law of dominance."),
      node('n2', 20, 110, 130, 60, "Gametes", '#F59E0B', "Each gets one allele.", "T and t in equal numbers.", "Alleles separate in meiosis.", "Law of segregation."),
      node('n3', 170, 110, 130, 60, "F2 generation", '#10B981', "Self the F1.", "Punnett square.", "3 tall : 1 dwarf.", "Genotype 1:2:1."),
      node('n4', 20, 200, 130, 60, "Dihybrid F2", '#8B5CF6', "Two genes together.", "16-box square.", "9 : 3 : 3 : 1.", "Independent assortment."),
      node('n5', 170, 200, 130, 60, "Forked line", '#3B82F6', "Multiply single ratios.", "(3:1) x (3:1).", "Quick for 3 genes.", "Gametes 2^n."),
    ],
    edges: [],
    steps: [
      { title: "Parents (P)", text: "Two pure lines. TT x tt.", highlight: ['n0'] },
      { title: "F1 generation", text: "All hybrids Tt. One allele hides the other.", highlight: ['n1'] },
      { title: "Gametes", text: "Each gets one allele. T and t in equal numbers.", highlight: ['n2'] },
      { title: "F2 generation", text: "Self the F1. Punnett square.", highlight: ['n3'] },
      { title: "Dihybrid F2", text: "Two genes together. 16-box square.", highlight: ['n4'] },
      { title: "Forked line", text: "Multiply single ratios. (3:1) x (3:1).", highlight: ['n5'] },
    ],
  },
};
