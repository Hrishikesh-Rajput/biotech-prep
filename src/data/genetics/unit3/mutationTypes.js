import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ge-mutation-types",
  title: "Point, Frameshift and Chromosomal Mutations",
  summary: "Permanent changes in DNA, from one base to whole chromosomes.",
  what: "A mutation is a permanent, heritable change in the DNA sequence or in the structure or number of chromosomes. A point mutation changes one base pair: a transition swaps purine for purine or pyrimidine for pyrimidine, and a transversion swaps a purine for a pyrimidine. Because the code is degenerate, a substitution can be silent (same amino acid), missense (different amino acid, as in sickle-cell GAG to GUG, Glu to Val) or nonsense (a stop codon appears, so the protein is cut short). A frameshift is an insertion or deletion of bases not in multiples of three, so every codon after it is read wrongly; Crick and Brenner used this in 1961 to prove the code is a triplet. Chromosomal mutations include deletion, duplication, inversion (paracentric or pericentric) and translocation (reciprocal or Robertsonian), plus changes in chromosome number: aneuploidy from nondisjunction (trisomy 21, XXY, XO) and polyploidy (autopolyploid and allopolyploid). Somatic mutations are not inherited, while germline mutations are passed to children.",
  why: "Mutations are the source of all new alleles and of many genetic diseases and cancers.",
  history: [
    {"year":"1927","event":"H. J. Muller shows that X-rays raise the mutation rate in Drosophila."},
    {"year":"1959","event":"Lejeune finds that Down syndrome is caused by an extra chromosome 21."},
    {"year":"1961","event":"Crick, Barnett, Brenner and Watts-Tobin prove the triplet code using frameshifts in phage T4."},
  ],
  now: "Sequencing, karyotyping and FISH detect these mutations in diagnosis and cancer testing.",
  how: [
    "Point mutation: one base pair is replaced; classify it as transition or transversion.",
    "Read the effect on the codon: silent, missense or nonsense.",
    "Frameshift: add or remove 1 or 2 bases and every downstream codon changes; 3 bases keep the frame.",
    "Structural change: a chromosome breaks and rejoins wrongly, giving deletion, duplication, inversion or translocation.",
    "In an inversion heterozygote an inversion loop forms; a crossover in it gives a dicentric bridge plus acentric fragment (paracentric) or duplication-deficiency chromatids (pericentric).",
    "Numerical change: nondisjunction gives gametes with n+1 or n-1 chromosomes, hence trisomy or monosomy.",
  ],
  production: [
    {"title":"Molecular diagnosis","text":"Sickle-cell and thalassaemia mutations are found by PCR, restriction digests and sequencing."},
    {"title":"Cytogenetics","text":"Karyotype and FISH detect Down syndrome, Turner syndrome and the Philadelphia chromosome t(9;22) of leukaemia."},
    {"title":"Plant breeding","text":"Colchicine doubles chromosomes to give seedless triploid watermelon and large polyploid crops such as bread wheat (2n = 42)."},
  ],
  keyPoints: [
    "Transition is purine to purine or pyrimidine to pyrimidine; transversion is purine to pyrimidine.",
    "Silent, missense and nonsense effects follow from the degenerate code.",
    "Frameshift is an insertion or deletion not divisible by 3; all downstream codons change.",
    "Paracentric inversion crossover gives a dicentric bridge and acentric fragment; Robertsonian translocation fuses acrocentrics (45 chromosomes).",
    "Down is 47,+21; Klinefelter is 47,XXY; Turner is 45,X; allopolyploids come from a doubled species hybrid.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Substitution", '#3B82F6', "One base pair replaced.", "Transition or transversion.", "GAG to GUG in sickle-cell.", "Silent, missense or nonsense."),
      node('n1', 170, 20, 130, 60, "Frameshift", '#EF4444', "Insert or delete not a multiple of 3.", "Reading frame shifts.", "Tay-Sachs; proflavin in T4.", "Proved triplet code."),
      node('n2', 20, 110, 130, 60, "Deletion", '#F59E0B', "A segment is lost.", "Loop forms in heterozygote.", "Cri-du-chat (5p).", "Pseudodominance."),
      node('n3', 170, 110, 130, 60, "Duplication", '#10B981', "A segment is repeated.", "Tandem extra copy.", "Bar eye in Drosophila.", "Source of new genes."),
      node('n4', 20, 200, 130, 60, "Inversion", '#8B5CF6', "Segment turned 180 degrees.", "Inversion loop at meiosis.", "Balancer chromosomes.", "Para: no centromere."),
      node('n5', 170, 200, 130, 60, "Translocation", '#3B82F6', "Segment moves to a non-homologue.", "Quadrivalent at meiosis.", "Philadelphia t(9;22).", "Robertsonian gives 45."),
    ],
    edges: [],
    steps: [
      { title: "Substitution", text: "One base pair replaced. Transition or transversion.", highlight: ['n0'] },
      { title: "Frameshift", text: "Insert or delete not a multiple of 3. Reading frame shifts.", highlight: ['n1'] },
      { title: "Deletion", text: "A segment is lost. Loop forms in heterozygote.", highlight: ['n2'] },
      { title: "Duplication", text: "A segment is repeated. Tandem extra copy.", highlight: ['n3'] },
      { title: "Inversion", text: "Segment turned 180 degrees. Inversion loop at meiosis.", highlight: ['n4'] },
      { title: "Translocation", text: "Segment moves to a non-homologue. Quadrivalent at meiosis.", highlight: ['n5'] },
    ],
  },
};
