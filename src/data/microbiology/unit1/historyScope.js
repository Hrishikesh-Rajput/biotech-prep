import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-history-scope",
  title: "Definition, History, Scope and Branches",
  summary: "What microbial biotechnology is, how it grew, where it is used and its branches.",
  what: "Microbial biotechnology is the use of microorganisms (bacteria, archaea, yeasts, moulds, algae and viruses), their cells or their parts such as enzymes and genes, on a large scale to make useful products or to do useful jobs. It combines microbiology, biochemistry, genetics and chemical engineering. Microbes are chosen because they are tiny, grow fast, can live on cheap waste and have very varied metabolism, so they can make acids, alcohols, amino acids, vitamins, antibiotics, enzymes and polymers. The word biotechnology was first used by the Hungarian engineer Karl Ereky in 1919, but people made beer, bread, curd, cheese and vinegar long before they knew microbes did the work. The scope covers industrial products, health (antibiotics, vaccines, hormones), agriculture (biofertilizers, biopesticides), environment (wastewater, bioremediation, bioleaching, biogas), food (fermented foods, probiotics, single-cell protein), energy (ethanol, biodiesel) and research tools such as molecular biology enzymes. The main branches are industrial, medical or pharmaceutical, agricultural, environmental, food and beverage, and molecular or genetic microbial biotechnology, and they overlap with each other.",
  why: "It shows the student that a few simple microbes can replace costly chemistry and give medicines, food, fuel and a cleaner environment.",
  history: [
    {"year":"1676","event":"Antonie van Leeuwenhoek sees bacteria and protozoa with his microscope."},
    {"year":"1857","event":"Louis Pasteur shows that fermentation is caused by living microbes, and Robert Koch grows pure cultures on solid medium in 1881."},
    {"year":"1897","event":"Eduard Buchner shows that a cell-free yeast extract can ferment sugar."},
  ],
  now: "Genome sequencing, metabolic engineering, synthetic biology and CRISPR genome editing now design microbial strains far faster than random mutation.",
  how: [
    "Early stage: brewing, bread, curd and vinegar were made by experience only (empirical stage).",
    "Microscope and germ-theory stage: Leeuwenhoek 1676, Pasteur 1850s to 1860s, Koch pure cultures 1881, agar as gelling agent 1882, Buchner 1897.",
    "Antibiotic and fermentation stage: Fleming sees penicillin 1928, Florey and Chain develop it about 1940, deep-tank aerated fermentation in the 1940s, streptomycin 1943.",
    "Genetic engineering stage: DNA double helix 1953, recombinant DNA by Cohen and Boyer 1973, human insulin in E. coli approved 1982.",
    "Genomic stage: whole genome sequences from 1995, metabolic engineering, synthetic biology and CRISPR 2012.",
  ],
  production: [
    {"title":"Health","text":"Antibiotics such as penicillin and streptomycin, vaccines, recombinant insulin and monoclonal antibodies."},
    {"title":"Agriculture and environment","text":"Rhizobium biofertilizer, Bacillus thuringiensis biopesticide, sewage treatment, oil spill clean-up and copper bioleaching."},
    {"title":"Food and energy","text":"Curd, cheese, beer, Spirulina protein, bioethanol, biogas and biodiesel."},
  ],
  keyPoints: [
    "Microbial biotechnology = microbes or their parts used at large scale for products and processes.",
    "Pasteur: fermentation by living cells. Koch: pure culture. Buchner 1897: cell-free extract ferments.",
    "Deep-tank aerated penicillin production in the 1940s started the modern fermentation industry.",
    "Recombinant DNA 1973 and insulin 1982 began the genetic engineering stage.",
    "Karl Ereky coined the word biotechnology in 1919.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Empirical era", '#3B82F6', "Brewing, bread, curd and vinegar made by experience.", "Passed from generation to generation without knowing microbes.", "Curd, idli, wine.", "Before 1670s."),
      node('n1', 50, 74, 220, 40, "Microscope and germ theory", '#EF4444', "Microbes seen and linked to fermentation.", "Leeuwenhoek 1676, Pasteur, Koch 1881, Buchner 1897.", "Pure culture on agar.", "Name and year pairs."),
      node('n2', 50, 138, 220, 40, "Antibiotic era", '#F59E0B', "Drug production on a large scale.", "Fleming 1928, Florey and Chain, deep tank 1940s, streptomycin 1943.", "Penicillin in aerated tanks.", "Basis of modern fermenters."),
      node('n3', 50, 202, 220, 40, "Genetic engineering era", '#10B981', "Genes moved between organisms.", "Restriction enzymes, recombinant DNA 1973.", "Insulin in E. coli 1982.", "Cohen and Boyer 1973."),
      node('n4', 50, 266, 220, 40, "Genomic era", '#8B5CF6', "Whole genomes and designed strains.", "Sequencing, metabolic engineering, CRISPR 2012.", "Engineered yeast.", "Systems and synthetic biology."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Empirical era", text: "Brewing, bread, curd and vinegar made by experience. Passed from generation to generation without knowing microbes.", highlight: ['n0'] },
      { title: "Microscope and germ theory", text: "Microbes seen and linked to fermentation. Leeuwenhoek 1676, Pasteur, Koch 1881, Buchner 1897.", highlight: ['n1'] },
      { title: "Antibiotic era", text: "Drug production on a large scale. Fleming 1928, Florey and Chain, deep tank 1940s, streptomycin 1943.", highlight: ['n2'] },
      { title: "Genetic engineering era", text: "Genes moved between organisms. Restriction enzymes, recombinant DNA 1973.", highlight: ['n3'] },
      { title: "Genomic era", text: "Whole genomes and designed strains. Sequencing, metabolic engineering, CRISPR 2012.", highlight: ['n4'] },
    ],
  },
};
