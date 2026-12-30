import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ge-evolutionary-forces",
  title: "Selection, Drift, Migration, Mutation and Inbreeding",
  summary: "Forces that change the gene pool.",
  what: "Evolution in genetic terms is a change in allele frequencies of a gene pool over generations, and it happens when Hardy-Weinberg conditions are broken. Natural selection is the differential survival and reproduction of genotypes, measured by fitness w and selection coefficient s = 1 minus w. It can be directional, stabilizing, disruptive or balancing, as in heterozygote advantage of the sickle-cell allele in malaria regions. Genetic drift is random change from sampling error in small populations, and bottleneck and founder effects are examples. Migration (gene flow) changes allele frequency by delta q = m (qm - q) and makes populations alike, while mutation supplies new alleles at about 10 to the power minus 5 to minus 8 per gene per generation and gives equilibrium q = mu / (mu + nu). Inbreeding changes genotype frequencies but not allele frequencies: with inbreeding coefficient F, AA = p squared + Fpq, Aa = 2pq (1 minus F) and aa = q squared + Fpq, and first cousins have F = 1/16.",
  why: "These forces explain adaptation, loss of variation, spread of disease alleles and the harm of inbreeding.",
  history: [
    {"year":"1859","event":"Charles Darwin publishes the theory of natural selection."},
    {"year":"1931","event":"Sewall Wright describes genetic drift and the inbreeding coefficient."},
    {"year":"1950s","event":"H. B. D. Kettlewell studies industrial melanism in peppered moths."},
  ],
  now: "These ideas guide conservation of small populations, resistance management and genetic counselling for consanguineous couples.",
  how: [
    "Selection: fitness w and s = 1 minus w; for selection against aa, delta q = minus s q squared (1 minus q) / (1 minus s q squared), which is slow when q is small.",
    "Drift: random sampling in a finite population; variance of change is pq/2N and heterozygosity falls by 1/2N each generation; alleles are fixed or lost.",
    "Migration: delta q = m (qm - q). Example: m = 0.1, resident q = 0.2, immigrant qm = 0.6 gives delta q = 0.1 x 0.4 = 0.04.",
    "Mutation: delta q = mu p - nu q; at balance q = mu / (mu + nu); mutation-selection balance for a recessive is q = square root of (mu / s).",
    "Inbreeding: F is the chance that two alleles are identical by descent; offspring of first cousins have F = 2 x (1/2) to the power 5 = 1/16, and selfing gives F = 1/2.",
    "With inbreeding, heterozygosity is H = H0 (1 minus F); in repeated selfing heterozygotes halve every generation.",
  ],
  production: [
    {"title":"Conservation","text":"Small populations lose variation by drift, as in northern elephant seals and cheetahs."},
    {"title":"Plant breeding","text":"Selfing gives pure lines and crossing them gives hybrid vigour in maize."},
    {"title":"Medical genetics","text":"Founder effect explains Ellis-van Creveld syndrome in the Amish; first-cousin couples have higher risk of recessive disease."},
  ],
  keyPoints: [
    "Selection, drift, migration and mutation change allele frequency; inbreeding changes genotype frequency only.",
    "Fitness w; s = 1 minus w; modes are directional, stabilizing, disruptive and balancing (heterozygote advantage).",
    "Drift is strongest in small populations; bottleneck and founder effects; heterozygosity falls by 1/2N.",
    "Gene flow: delta q = m (qm - q); mutation: q = mu / (mu + nu), a very slow force.",
    "Inbreeding coefficient F: first cousins 1/16, sibs 1/4, selfing 1/2; AA = p squared + Fpq, aa = q squared + Fpq.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Selection", '#3B82F6', "Differential fitness.", "Favours fitter genotype.", "Peppered moth.", "Only force that adapts."),
      node('n1', 170, 20, 130, 60, "Genetic drift", '#EF4444', "Random sampling error.", "Strong when N is small.", "Bottleneck, founder effect.", "Fixes or loses alleles."),
      node('n2', 20, 110, 130, 60, "Migration", '#F59E0B', "Gene flow between populations.", "delta q = m (qm - q).", "Pollen carrying resistance.", "Makes populations alike."),
      node('n3', 170, 110, 130, 60, "Mutation", '#10B981', "New alleles arise.", "q = mu / (mu + nu).", "Rates 10 to the minus 5 to minus 8.", "Very slow change."),
      node('n4', 20, 200, 130, 60, "Inbreeding", '#8B5CF6', "Mating of relatives.", "F raises homozygotes.", "First cousins F = 1/16.", "Alleles unchanged."),
      node('n5', 170, 200, 130, 60, "Balancing", '#3B82F6', "Variation is kept.", "Heterozygote advantage.", "Sickle-cell in malaria.", "Stable equilibrium."),
    ],
    edges: [],
    steps: [
      { title: "Selection", text: "Differential fitness. Favours fitter genotype.", highlight: ['n0'] },
      { title: "Genetic drift", text: "Random sampling error. Strong when N is small.", highlight: ['n1'] },
      { title: "Migration", text: "Gene flow between populations. delta q = m (qm - q).", highlight: ['n2'] },
      { title: "Mutation", text: "New alleles arise. q = mu / (mu + nu).", highlight: ['n3'] },
      { title: "Inbreeding", text: "Mating of relatives. F raises homozygotes.", highlight: ['n4'] },
      { title: "Balancing", text: "Variation is kept. Heterozygote advantage.", highlight: ['n5'] },
    ],
  },
};
