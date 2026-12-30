import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ge-hardy-weinberg",
  title: "Hardy-Weinberg Equilibrium",
  summary: "Allele and genotype frequencies in an ideal population.",
  what: "Population genetics studies the gene pool of a population. The Hardy-Weinberg principle (1908) says that in a large, randomly mating population with no selection, mutation, migration or drift, allele frequencies stay constant and genotype frequencies are given by p squared plus 2pq plus q squared equals 1. For two alleles A and a, p is the frequency of A, q is the frequency of a, and p plus q equals 1. The genotype frequencies are AA = p squared, Aa = 2pq and aa = q squared; they reach these values after one generation of random mating at an autosomal locus. From counts, p = (2 x number of AA + number of Aa) divided by 2N, where N is the number of individuals. For a rare recessive disease the incidence is q squared, so q is its square root and the carrier frequency is 2pq. Heterozygosity is greatest (0.5) when p = q = 0.5, and a rare allele is found mostly in carriers, which is why recessive disease alleles are hard to remove by selection. Observed numbers can be compared with expected numbers using chi-square with 1 degree of freedom, where the critical value at 5 percent is 3.84.",
  why: "It gives the baseline to detect evolution and to calculate carrier risk in genetic counselling.",
  history: [
    {"year":"1908","event":"G. H. Hardy and Wilhelm Weinberg independently state the principle."},
    {"year":"1918","event":"R. A. Fisher begins joining Mendelian genetics with population variation."},
    {"year":"1930s","event":"Fisher, Haldane and Wright build the foundations of population genetics."},
  ],
  now: "It is used as a null model to check genotype data, estimate carrier frequencies and test for selection.",
  how: [
    "Formulas: p + q = 1 and p squared + 2pq + q squared = 1; AA = p squared, Aa = 2pq, aa = q squared.",
    "From counts: p = (2 x AA + Aa) / 2N and q = 1 minus p. For example, 640 MM, 320 MN, 40 NN in 1000 people gives p(M) = (1280 + 320)/2000 = 0.8 and q = 0.2.",
    "Expected numbers for that sample: MM = 0.64 x 1000 = 640, MN = 2 x 0.8 x 0.2 x 1000 = 320, NN = 0.04 x 1000 = 40, so it is at equilibrium.",
    "Recessive disease at 1 in 10000: q squared = 0.0001, q = 0.01, p = 0.99, carriers 2pq = 0.0198, about 1 in 50.",
    "Test fit: chi-square = sum of (O - E) squared / E with 1 degree of freedom; if it is below 3.84 the population is in equilibrium.",
    "Check the assumptions: large population, random mating, no selection, no mutation, no migration, autosomal diploid locus.",
  ],
  production: [
    {"title":"Carrier frequency","text":"Cystic fibrosis at 1 in 2500: q squared = 0.0004, q = 0.02, carriers 2pq = 0.0392 or about 1 in 25."},
    {"title":"Genetic counselling","text":"Risk of an affected child from two random people = 0.0392 x 0.0392 x 1/4 which is about 0.00038, matching q squared."},
    {"title":"Multiple and X-linked alleles","text":"ABO frequencies use (p + q + r) squared = 1; for an X-linked recessive, males show the trait at q and females at q squared."},
  ],
  keyPoints: [
    "p + q = 1 and p squared + 2pq + q squared = 1.",
    "Allele frequencies stay constant and genotype ratios are fixed after one generation of random mating.",
    "Assumptions: very large population, random mating, no selection, mutation or migration, autosomal locus.",
    "For recessive disease q = square root of incidence and carriers = 2pq; 2pq is largest (0.5) at p = q = 0.5.",
    "Chi-square test of equilibrium has 1 degree of freedom (3 genotype classes minus 2 alleles) and critical value 3.84.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Allele frequency", '#3B82F6', "p for A, q for a.", "p + q = 1.", "p = 0.7 means q = 0.3.", "Alleles, not genotypes."),
      node('n1', 170, 20, 130, 60, "Genotype frequency", '#EF4444', "AA, Aa, aa.", "p squared, 2pq, q squared.", "0.49, 0.42, 0.09.", "Sum is 1."),
      node('n2', 20, 110, 130, 60, "Random union", '#F59E0B', "Gametes combine at random.", "Punnett square of p and q gametes.", "Gives (p + q) squared.", "Allele p unchanged."),
      node('n3', 170, 110, 130, 60, "Assumptions", '#10B981', "Ideal population.", "Large, random mating, no forces.", "No selection or migration.", "Autosomal locus."),
      node('n4', 20, 200, 130, 60, "Carrier maths", '#8B5CF6', "Recessive disease.", "q is root of incidence; carriers 2pq.", "1 in 10000 gives 1 in 50.", "Most alleles are hidden."),
      node('n5', 170, 200, 130, 60, "Chi-square test", '#3B82F6', "Observed against expected.", "Sum of (O - E) squared / E, 1 d.f.", "Below 3.84 fits.", "Departure means a force acts."),
    ],
    edges: [],
    steps: [
      { title: "Allele frequency", text: "p for A, q for a. p + q = 1.", highlight: ['n0'] },
      { title: "Genotype frequency", text: "AA, Aa, aa. p squared, 2pq, q squared.", highlight: ['n1'] },
      { title: "Random union", text: "Gametes combine at random. Punnett square of p and q gametes.", highlight: ['n2'] },
      { title: "Assumptions", text: "Ideal population. Large, random mating, no forces.", highlight: ['n3'] },
      { title: "Carrier maths", text: "Recessive disease. q is root of incidence; carriers 2pq.", highlight: ['n4'] },
      { title: "Chi-square test", text: "Observed against expected. Sum of (O - E) squared / E, 1 d.f.", highlight: ['n5'] },
    ],
  },
};
