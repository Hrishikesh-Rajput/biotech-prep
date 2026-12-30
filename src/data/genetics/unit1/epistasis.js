import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ge-epistasis",
  title: "Gene Interaction and Epistasis",
  summary: "Complementary, supplementary, dominant and recessive epistasis.",
  what: "Gene interaction happens when two or more different genes affect the same character. Epistasis, named by Bateson in 1907, is when an allele of one gene (epistatic) masks the effect of another gene (hypostatic). Dominance is between alleles of one gene, but epistasis is between different genes. The dihybrid F2 still has 16 combinations, but some phenotype classes look alike, so ratios change. Complementary genes give 9 : 7, as in sweet pea where both C and P are needed for purple flowers. Supplementary or recessive epistasis gives 9 : 3 : 4, as in mouse coat colour and Labrador dogs where ee gives yellow whatever the B genotype. Dominant epistasis gives 12 : 3 : 1, as in squash fruit colour where W masks Y. Other ratios are 13 : 3 (inhibitory), 15 : 1 (duplicate dominant) and 9 : 6 : 1 (polymeric). A human example is the Bombay phenotype, where hh blocks the H antigen so A and B cannot form.",
  why: "Each ratio points to a biochemical pathway, so gene interaction shows how genes work together.",
  history: [
    {"year":"1905","event":"Bateson and Punnett find 9 : 7 ratios in sweet pea."},
    {"year":"1907","event":"Bateson introduces the word epistasis."},
    {"year":"1952","event":"Bhende reports the Bombay blood group in Mumbai."},
  ],
  now: "Epistasis is used to map pathways and explain hidden genes in disease.",
  how: [
    "Write the cross as AaBb x AaBb and group the F2 as A_B_ 9, A_bb 3, aaB_ 3, aabb 1.",
    "Compare the observed ratio with standard ones: 9:7, 9:3:4, 12:3:1, 13:3, 15:1, 9:6:1; the parts always add to 16.",
    "Decide which classes merge: in 9 : 7 the last three merge; in 9 : 3 : 4 the aaB_ and aabb merge; in 12 : 3 : 1 the first two merge.",
    "Draw the pathway: a blocked early step hides the later gene (ee, hh, cc, W_).",
    "Check the fit with chi-square (see the probability topic).",
  ],
  production: [
    {"title":"Pathway mapping","text":"Each ratio shows a two-step pathway or an inhibition step."},
    {"title":"Coat colour","text":"Breeders predict coat colour in dogs, mice and horses."},
    {"title":"Human genetics","text":"Bombay phenotype explains odd ABO typing results."},
  ],
  keyPoints: [
    "Epistasis is one gene masking another non-allelic gene; total of ratio parts is 16.",
    "Complementary 9 : 7; supplementary and recessive 9 : 3 : 4; dominant 12 : 3 : 1.",
    "Inhibitory 13 : 3; duplicate dominant 15 : 1; polymeric 9 : 6 : 1.",
    "Sweet pea CCpp x ccPP gives all purple F1; F2 9 purple : 7 white.",
    "Bombay phenotype: hh masks IA and IB so the person types as O.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Complementary", '#3B82F6', "Both genes needed.", "C and P enzymes in a chain.", "Sweet pea 9 : 7.", "Both dominants = purple."),
      node('n1', 170, 20, 130, 60, "Supplementary", '#EF4444', "Second gene modifies.", "C makes pigment; A bands it.", "Mouse 9 : 3 : 4.", "cc hides A."),
      node('n2', 20, 110, 130, 60, "Recessive epist.", '#F59E0B', "Homozygous recessive masks.", "ee blocks pigment.", "Labrador 9 : 3 : 4.", "Black, brown, yellow."),
      node('n3', 170, 110, 130, 60, "Dominant epistasis", '#10B981', "Dominant allele masks.", "W blocks colour.", "Squash 12 : 3 : 1.", "White, yellow, green."),
      node('n4', 20, 200, 130, 60, "Inhibitory", '#8B5CF6', "Inhibitor plus recessive.", "I stops colour.", "Fowl 13 : 3.", "Only ii C_ coloured."),
      node('n5', 170, 200, 130, 60, "Duplicate genes", '#3B82F6', "Either gene gives trait.", "A_ or B_ is enough.", "Shepherd's purse 15 : 1.", "Polymeric is 9 : 6 : 1."),
    ],
    edges: [],
    steps: [
      { title: "Complementary", text: "Both genes needed. C and P enzymes in a chain.", highlight: ['n0'] },
      { title: "Supplementary", text: "Second gene modifies. C makes pigment; A bands it.", highlight: ['n1'] },
      { title: "Recessive epist.", text: "Homozygous recessive masks. ee blocks pigment.", highlight: ['n2'] },
      { title: "Dominant epistasis", text: "Dominant allele masks. W blocks colour.", highlight: ['n3'] },
      { title: "Inhibitory", text: "Inhibitor plus recessive. I stops colour.", highlight: ['n4'] },
      { title: "Duplicate genes", text: "Either gene gives trait. A_ or B_ is enough.", highlight: ['n5'] },
    ],
  },
};
