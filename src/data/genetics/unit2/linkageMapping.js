import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ge-linkage-mapping",
  title: "Linkage, Crossing Over and Gene Mapping",
  summary: "Two and three point crosses, interference and map distance.",
  what: "Linkage is the tendency of genes on the same chromosome to be inherited together. Crossing over is the exchange of segments between non-sister chromatids of homologues in prophase I, seen as chiasmata at diplotene. Bateson and Punnett found linkage in sweet pea in 1905, Morgan explained it in Drosophila, and Sturtevant drew the first map in 1913. In a test cross of a dihybrid (AB/ab x ab/ab) the two commonest classes are parental and the two rarest are recombinant. Recombination frequency RF = recombinant progeny / total progeny x 100, and 1 percent RF = 1 map unit = 1 centimorgan (cM). RF never exceeds 50 percent because a crossover involves only two of four chromatids; RF of 50 percent means unlinked. A three-point test cross has eight classes: the two commonest are parental, the two rarest are double crossovers (DCO), and the middle gene is the one that switches in the DCO. Interference is the reduction in double crossovers near a first one. Coefficient of coincidence CoC = observed DCO / expected DCO, expected DCO = d1 x d2 x N (d as fractions), and interference I = 1 - CoC.",
  why: "Maps place genes on chromosomes and help find disease genes and markers.",
  history: [
    {"year":"1905","event":"Bateson and Punnett report linkage in sweet pea."},
    {"year":"1913","event":"Sturtevant makes the first linkage map of Drosophila X-linked genes."},
    {"year":"1931","event":"Creighton and McClintock in maize and Stern in Drosophila prove crossing over is a physical exchange."},
  ],
  now: "Linkage maps support marker-assisted selection and positional cloning of disease genes.",
  how: [
    "Make the test cross AB/ab x ab/ab and count all progeny classes.",
    "Two-point: RF = recombinants / total x 100. Example: 70 + 60 = 130 recombinants out of 1000 gives RF = 13 percent = 13 cM.",
    "Three-point: find parentals (commonest) and DCO (rarest); the gene that differs between them is in the middle.",
    "Distance of each region = (single crossovers in that region + DCO) / N x 100. Example: a-b = (50+47+2+1)/1000 = 10 cM and b-c = (34+33+2+1)/1000 = 7 cM.",
    "Expected DCO = 0.10 x 0.07 x 1000 = 7; observed 3; CoC = 3/7 = 0.43; I = 1 - 0.43 = 0.57 (positive interference).",
  ],
  production: [
    {"title":"Mapping","text":"Genetic maps are the base for physical maps, QTL mapping and positional cloning."},
    {"title":"Family linkage","text":"LOD score above 3 shows a marker is linked to a disease gene (Huntington disease, cystic fibrosis)."},
    {"title":"Breeding","text":"Marker-assisted selection uses markers linked to resistance genes."},
  ],
  keyPoints: [
    "Linked genes give parental classes above 50 percent; recombinants below 50 percent.",
    "RF = recombinants / total x 100; 1 percent RF = 1 cM; maximum RF is 50 percent.",
    "Crossing over: prophase I, between non-sister chromatids; chiasma is the visible sign.",
    "Three-point: parentals commonest, DCO rarest, middle gene is the one that switches.",
    "CoC = observed DCO / expected DCO; I = 1 - CoC; I = 1 complete, I = 0 none, negative I is more DCO than expected.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Test cross", '#3B82F6', "Dihybrid x double recessive.", "AB/ab x ab/ab.", "1000 progeny counted.", "Always a test cross."),
      node('n1', 50, 74, 220, 40, "Identify classes", '#EF4444', "Parental and recombinant.", "Largest two are parental.", "440, 430 parental; 70, 60 recombinant.", "Coupling vs repulsion."),
      node('n2', 50, 138, 220, 40, "Calculate RF", '#F59E0B', "Recombinants over total.", "130/1000 x 100.", "13 percent = 13 cM.", "State the unit."),
      node('n3', 50, 202, 220, 40, "Three-point order", '#10B981', "Find the middle gene.", "Compare DCO with parental.", "a-b-c from a + c class.", "Rarest classes are DCO."),
      node('n4', 50, 266, 220, 40, "Distances and CoC", '#8B5CF6', "Add each region plus DCO.", "10 cM and 7 cM.", "CoC 0.43, I 0.57.", "Write the formulas."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Test cross", text: "Dihybrid x double recessive. AB/ab x ab/ab.", highlight: ['n0'] },
      { title: "Identify classes", text: "Parental and recombinant. Largest two are parental.", highlight: ['n1'] },
      { title: "Calculate RF", text: "Recombinants over total. 130/1000 x 100.", highlight: ['n2'] },
      { title: "Three-point order", text: "Find the middle gene. Compare DCO with parental.", highlight: ['n3'] },
      { title: "Distances and CoC", text: "Add each region plus DCO. 10 cM and 7 cM.", highlight: ['n4'] },
    ],
  },
};
