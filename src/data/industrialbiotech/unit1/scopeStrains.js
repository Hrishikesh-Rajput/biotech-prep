import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ib-scope-strains",
  title: "Scope, History, Industrial Strains and Their Improvement",
  summary: "What industrial biotechnology covers, how it grew, and how better strains are made.",
  what: "Industrial biotechnology uses microbes, cells and enzymes to make products on a large scale: alcohols, acids, amino acids, vitamins, antibiotics, enzymes, vaccines, biofuels and bioplastics. Its scope runs from food and drink to medicines, chemicals and energy. The work is done in a bioprocess plant, so the aim is always a product that is good enough and cheap enough to sell. The workers are industrial strains, which are selected or improved microbes such as yeast, Aspergillus niger, Penicillium chrysogenum, Corynebacterium glutamicum and E. coli. A good industrial strain gives a high yield, grows fast on cheap medium, stays genetically stable, makes few by-products, is safe (not toxic, often GRAS) and is easy to separate from the broth. Strains come from soil and other natural sources or from culture collections such as ATCC, DSMZ, MTCC and NCIM. Strain improvement raises yield by random mutation (UV light, X-rays or chemicals such as NTG) followed by screening, by protoplast fusion and genome shuffling, and by rational recombinant DNA engineering. Improvement is a repeated cycle of mutate, screen, select the best and repeat.",
  why: "A better strain is the cheapest way to cut cost, because a higher titre means smaller tanks and less recovery work.",
  history: [
    {"year":"1857","event":"Louis Pasteur shows that fermentation is caused by living microbes."},
    {"year":"1897","event":"Eduard Buchner shows that a cell-free yeast extract can ferment sugar."},
    {"year":"1928","event":"Alexander Fleming observes penicillin; deep-tank production starts in the 1940s and strain improvement raises yields enormously."},
    {"year":"1982","event":"Human insulin made in E. coli (Humulin) is the first recombinant drug approved."},
  ],
  now: "Modern plants combine classical mutants with genome sequencing, metabolic engineering and synthetic biology.",
  how: [
    "Collect samples (soil, water, plants) or take strains from a culture collection.",
    "Primary screening on plates finds organisms that make the product, for example a clear zone around antibiotic producers.",
    "Secondary screening in shake flasks measures the actual yield of each isolate.",
    "Mutate the best strain with UV, X-rays or a chemical mutagen such as NTG, then plate to get single colonies.",
    "Screen thousands of mutants, keep the best, and repeat the cycle; or use protoplast fusion or gene engineering for planned changes.",
    "Preserve the final strain as a master stock by freeze-drying or in liquid nitrogen so that it does not drift.",
  ],
  production: [
    {"title":"Penicillin strains","text":"Fleming's mould made a very small amount; repeated mutation of Penicillium chrysogenum raised the titre from milligrams to tens of grams per litre."},
    {"title":"Recombinant drugs","text":"E. coli and yeast strains are engineered to make insulin, growth hormone and enzymes."},
    {"title":"Amino acid strains","text":"Auxotrophic and regulatory mutants of Corynebacterium glutamicum overproduce glutamic acid and lysine."},
  ],
  keyPoints: [
    "Industrial strain traits: high yield, fast growth, genetic stability, cheap medium, safe, easy recovery.",
    "Strain improvement cycle: mutate, screen, select, repeat; random mutation needs screening of very many colonies.",
    "Primary screening is quick and qualitative; secondary screening is quantitative.",
    "Master and working cell banks keep the strain stable; subculturing too many times causes strain degeneration.",
    "Buchner 1897 proved that enzymes, not only living cells, carry out fermentation.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Natural isolation", '#3B82F6', "Find producers in soil or water.", "Enrich and plate samples.", "Streptomyces from soil.", "Source of new strains."),
      node('n1', 50, 74, 220, 40, "Primary screening", '#EF4444', "Quick test for the product.", "Zones on plates.", "Clear zone of antibiotic.", "Qualitative."),
      node('n2', 50, 138, 220, 40, "Secondary screening", '#F59E0B', "Measure the yield.", "Shake flask and assay.", "Titre in g per L.", "Quantitative."),
      node('n3', 50, 202, 220, 40, "Mutation", '#10B981', "Random DNA changes.", "UV, X-rays, NTG.", "Penicillium mutants.", "Needs large screening."),
      node('n4', 50, 266, 220, 40, "Selection", '#8B5CF6', "Keep the best mutant.", "Pick high yielders.", "Top 1 percent.", "Repeat the cycle."),
      node('n5', 50, 330, 220, 40, "Recombinant methods", '#3B82F6', "Planned changes.", "Protoplast fusion or gene cloning.", "Insulin in E. coli.", "Fast and precise."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Natural isolation", text: "Find producers in soil or water. Enrich and plate samples.", highlight: ['n0'] },
      { title: "Primary screening", text: "Quick test for the product. Zones on plates.", highlight: ['n1'] },
      { title: "Secondary screening", text: "Measure the yield. Shake flask and assay.", highlight: ['n2'] },
      { title: "Mutation", text: "Random DNA changes. UV, X-rays, NTG.", highlight: ['n3'] },
      { title: "Selection", text: "Keep the best mutant. Pick high yielders.", highlight: ['n4'] },
      { title: "Recombinant methods", text: "Planned changes. Protoplast fusion or gene cloning.", highlight: ['n5'] },
    ],
  },
};
