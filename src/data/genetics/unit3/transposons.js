import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ge-transposons",
  title: "IS Elements, Transposons and Ac/Ds",
  summary: "Jumping genes in bacteria and maize.",
  what: "Transposable elements are DNA segments that move from one place in the genome to another, a process called transposition. An insertion sequence (IS) is the simplest bacterial element, 0.7 to 2.5 kb long, with terminal inverted repeats and a gene for transposase only. A composite transposon, such as Tn10 with tetracycline resistance, has two IS elements flanking other genes, while a non-composite transposon, such as Tn3, has its own inverted repeats and genes for transposase and resolvase. Transposition leaves short direct repeats of the target site because transposase makes a staggered cut and gaps are filled in. Cut-and-paste transposition (Tn10, Ac/Ds) moves the element, while replicative transposition (Tn3, Mu) copies it through a cointegrate that resolvase separates. In maize, Barbara McClintock found Ac (autonomous, makes transposase) and Ds (non-autonomous, moves only with Ac), which explain spotted kernels when Ds leaves the colour gene C.",
  why: "Transposons spread antibiotic resistance and shape genomes, and about 45 percent of human DNA comes from them.",
  history: [
    {"year":"1940s","event":"Barbara McClintock finds mobile controlling elements in maize."},
    {"year":"1960s","event":"IS elements are found in E. coli as insertions that give polar mutations."},
    {"year":"1983","event":"McClintock receives the Nobel Prize."},
  ],
  now: "Transposons are used for mutagenesis, gene tagging and gene delivery, and they drive antibiotic resistance spread.",
  how: [
    "Transposase binds the inverted repeats at the ends of the element.",
    "It makes a staggered cut in the target DNA.",
    "The element is joined to the protruding target ends and gaps are filled by DNA polymerase and ligase.",
    "This duplicates the target sequence as direct repeats on both sides.",
    "In replicative transposition the element is copied into a cointegrate and resolvase splits it into two molecules.",
    "Ac supplies transposase in trans; Ds leaves gene C early (large purple spot) or late (small spot).",
  ],
  production: [
    {"title":"Antibiotic resistance spread","text":"Tn3, Tn21 and Tn5 on plasmids move resistance genes between bacteria."},
    {"title":"Mutagenesis and tagging","text":"Tn5, Tn10 and Ac/Ds insert at random and mark genes for cloning."},
    {"title":"Gene delivery","text":"P element, Sleeping Beauty and piggyBac carry genes into animal cells."},
  ],
  keyPoints: [
    "IS element: inverted repeats plus transposase gene only, flanked by target direct repeats.",
    "Composite transposon has two IS ends (Tn10); non-composite has its own inverted repeats (Tn3).",
    "Cut-and-paste does not raise copy number; replicative raises it by one.",
    "Ac is autonomous; Ds needs Ac; Ds in gene C gives colourless kernels, excision gives purple spots.",
    "Retrotransposons (Ty1, LINE-1, Alu) copy through RNA with reverse transcriptase.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "IS element", '#3B82F6', "Simplest element.", "Inverted repeats plus transposase gene.", "IS1, IS10, IS50.", "No other genes."),
      node('n1', 170, 20, 130, 60, "Composite Tn", '#EF4444', "Two IS ends.", "Genes lie between the IS elements.", "Tn10 tetracycline resistance.", "IS may move alone."),
      node('n2', 20, 110, 130, 60, "Non-composite Tn", '#F59E0B', "Own inverted repeats.", "Transposase and resolvase genes.", "Tn3 ampicillin resistance.", "Target repeat of 5 bp."),
      node('n3', 170, 110, 130, 60, "Cut and paste", '#10B981', "Element is excised.", "Inserted at new site.", "Tn10, Ac/Ds.", "Copy number same."),
      node('n4', 20, 200, 130, 60, "Replicative", '#8B5CF6', "Element is copied.", "Cointegrate then resolvase.", "Tn3 and phage Mu.", "Copy number rises."),
      node('n5', 170, 200, 130, 60, "Ac and Ds", '#3B82F6', "Maize controlling elements.", "Ac gives transposase to Ds.", "Spotted kernels.", "McClintock."),
    ],
    edges: [],
    steps: [
      { title: "IS element", text: "Simplest element. Inverted repeats plus transposase gene.", highlight: ['n0'] },
      { title: "Composite Tn", text: "Two IS ends. Genes lie between the IS elements.", highlight: ['n1'] },
      { title: "Non-composite Tn", text: "Own inverted repeats. Transposase and resolvase genes.", highlight: ['n2'] },
      { title: "Cut and paste", text: "Element is excised. Inserted at new site.", highlight: ['n3'] },
      { title: "Replicative", text: "Element is copied. Cointegrate then resolvase.", highlight: ['n4'] },
      { title: "Ac and Ds", text: "Maize controlling elements. Ac gives transposase to Ds.", highlight: ['n5'] },
    ],
  },
};
