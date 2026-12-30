import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ge-testcross",
  title: "Test Cross and Back Cross",
  summary: "Finding an unknown genotype and moving genes in breeding.",
  what: "A test cross is a cross of an individual with the dominant phenotype but unknown genotype (A_) with a homozygous recessive (aa). The recessive parent gives only the a allele, so every allele of the unknown parent shows in the offspring. If the unknown is TT, all offspring are Tt and tall. If the unknown is Tt, offspring are 1 tall : 1 dwarf. A dihybrid test cross RrYy x rryy gives 1 : 1 : 1 : 1 when the genes are unlinked, while other ratios suggest linkage. A back cross is a cross of the F1 hybrid with either of its parents. With the recessive parent it is also a test cross and gives 1 : 1; with the dominant parent (Tt x TT) all offspring look dominant. Breeders use repeated back crosses to move one useful gene from a donor into an elite recurrent parent.",
  why: "It tells us the hidden genotype and detects linkage without any lab test.",
  history: [
    {"year":"1900s","event":"Mendel's followers use the recessive tester to reveal hybrid genotypes."},
    {"year":"1910s","event":"Morgan's group uses test crosses of dihybrids to find linkage in Drosophila."},
    {"year":"1990s","event":"Marker-assisted back crossing speeds up gene transfer in crops."},
  ],
  now: "Marker-assisted back crossing is routine in crop and animal breeding.",
  how: [
    "Pick the individual with the dominant phenotype whose genotype is unknown.",
    "Cross it with a homozygous recessive tester (aa), which makes only a gametes.",
    "Count the offspring: all dominant means homozygous; 1 dominant : 1 recessive means heterozygous.",
    "For a dihybrid, expect 1 : 1 : 1 : 1; a different ratio with many parental types shows linkage.",
    "For back cross breeding, cross donor x recurrent parent, then back cross the F1 to the recurrent parent again and again. Recurrent parent genome after n back crosses = 1 - (1/2)^(n+1). Example: BC3 gives 1 - 1/16 = 93.75 percent.",
  ],
  production: [
    {"title":"Purity checks","text":"Breeders test whether a show animal or seed stock is homozygous."},
    {"title":"Carrier detection","text":"A dog suspected of carrying a recessive gene is test crossed."},
    {"title":"Introgression","text":"Disease resistance from a wild donor is moved into an elite crop variety."},
  ],
  keyPoints: [
    "Test cross = unknown (A_) x aa. Homozygous gives all dominant; heterozygous gives 1 : 1.",
    "Dihybrid test cross RrYy x rryy gives 1 : 1 : 1 : 1 if genes are unlinked.",
    "Back cross = F1 x either parent; with the recessive parent it is also a test cross.",
    "Back cross with the dominant parent gives all dominant phenotype, so it cannot show genotypes.",
    "Recurrent parent genome after n back crosses = 1 - (1/2)^(n+1): 75, 87.5, 93.75 percent.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Unknown parent", '#3B82F6', "Shows dominant trait.", "Genotype could be AA or Aa.", "Tall pea TT or Tt.", "Write A_ for it."),
      node('n1', 50, 74, 220, 40, "Cross with aa", '#EF4444', "Homozygous recessive tester.", "Tester gives only a.", "Dwarf tt plant.", "Always the recessive."),
      node('n2', 50, 138, 220, 40, "Count offspring", '#F59E0B', "Look at phenotype ratio.", "All dominant or 1 : 1.", "20 tall and 0 dwarf.", "Say what it proves."),
      node('n3', 50, 202, 220, 40, "Decide genotype", '#10B981', "Read the ratio.", "All dominant = AA; 1:1 = Aa.", "Tt x tt gives 1 : 1.", "Draw both squares."),
      node('n4', 50, 266, 220, 40, "Back cross use", '#8B5CF6', "Gene transfer.", "F1 x recurrent parent repeatedly.", "Rust resistance in wheat.", "1 - (1/2)^(n+1)."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Unknown parent", text: "Shows dominant trait. Genotype could be AA or Aa.", highlight: ['n0'] },
      { title: "Cross with aa", text: "Homozygous recessive tester. Tester gives only a.", highlight: ['n1'] },
      { title: "Count offspring", text: "Look at phenotype ratio. All dominant or 1 : 1.", highlight: ['n2'] },
      { title: "Decide genotype", text: "Read the ratio. All dominant = AA; 1:1 = Aa.", highlight: ['n3'] },
      { title: "Back cross use", text: "Gene transfer. F1 x recurrent parent repeatedly.", highlight: ['n4'] },
    ],
  },
};
