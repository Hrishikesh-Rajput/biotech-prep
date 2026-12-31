import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bi-msa-phylogenetics",
  title: "Multiple Sequence Alignment and Phylogenetic Trees",
  summary: "Clustal, UPGMA, neighbour joining and parsimony.",
  what: "A multiple sequence alignment (MSA) aligns three or more sequences so that conserved columns reveal motifs, domains and important residues. Exact dynamic programming is far too slow for many sequences, so Clustal uses progressive alignment (Feng and Doolittle, 1987; CLUSTAL W, 1994; Clustal Omega, 2011): it first makes all pairwise alignments, builds a guide tree from their distances, then aligns the most similar sequences first and adds the others in the order of the tree. Other tools are MUSCLE, MAFFT and T-Coffee. A phylogenetic tree shows evolutionary relationships among taxa: tips (leaves) are the sequences, internal nodes are common ancestors, branch lengths show amount of change, and a clade is an ancestor with all its descendants. A tree may be rooted (shows direction, rooted using an outgroup) or unrooted. Distance methods first convert the alignment into a distance matrix. UPGMA (unweighted pair group method with arithmetic mean) joins the closest pair, recomputes distances by averaging, and assumes a constant rate of evolution (molecular clock), giving an ultrametric rooted tree. Neighbour joining (NJ, Saitou and Nei, 1987) does not assume a clock and gives an unrooted tree with different branch lengths. Maximum parsimony is a character method that chooses the tree needing the fewest changes, using informative sites only, and maximum likelihood chooses the tree that makes the data most probable. Bootstrap (Felsenstein, 1985) resamples alignment columns many times and reports the percentage of trees that contain each branch. The number of possible rooted trees is (2n - 3)!!, which is 15 for 4 taxa and 34,459,425 for 10 taxa.",
  why: "Alignments of many sequences show what evolution has conserved, and trees show how genes and species are related, which supports classification, outbreak tracing and function prediction.",
  history: [
    {"year":"1958","event":"Sokal and Michener introduce average linkage clustering, later called UPGMA."},
    {"year":"1987","event":"Saitou and Nei publish the neighbour-joining method; Feng and Doolittle publish progressive multiple alignment."},
    {"year":"1994","event":"Thompson, Higgins and Gibson release CLUSTAL W with position-specific gap penalties and weights."},
  ],
  now: "Clustal Omega, MAFFT and MUSCLE align thousands of sequences, and tools such as IQ-TREE and RAxML build maximum likelihood trees for genomes and outbreaks.",
  how: [
    "Collect homologous sequences in FASTA format.",
    "Align every pair and convert the scores into a distance matrix.",
    "Build the guide tree from this matrix, usually by neighbour joining.",
    "Align progressively: align the closest pair first, then add sequences and groups along the guide tree, keeping gaps once made.",
    "UPGMA worked example: distances AB = 2, AC = 6, AD = 10, BC = 8, BD = 10, CD = 8. Join A and B (lowest, 2) at height 1. New distances: d(AB,C) = (6 + 8)/2 = 7 and d(AB,D) = (10 + 10)/2 = 10; CD stays 8.",
    "Join AB with C (7) at height 3.5. Then d(ABC,D) = (10 + 10 + 8)/3 = 9.33, so D joins last at height 9.33/2 = 4.67. Branch lengths: A and B = 1, AB to ABC = 2.5, C = 3.5, ABC to root = 1.17, D = 4.67.",
    "For NJ, correct each distance for average divergence and join the pair with the lowest corrected value; for parsimony, count changes at informative sites on each tree and keep the tree with the fewest; test branches by bootstrap.",
  ],
  production: [
    {"title":"Conserved residues and motifs","text":"Clustal columns show active site residues and are used to build HMM profiles."},
    {"title":"Evolution and classification","text":"Trees of 16S rRNA place bacteria in families and show origins of species."},
    {"title":"Outbreak tracking","text":"Trees of viral genomes show how a virus spreads and mutates."},
  ],
  keyPoints: [
    "Clustal = progressive MSA: pairwise distances, guide tree, then align in order of the tree.",
    "UPGMA averages distances and assumes a constant rate (molecular clock); NJ makes no such assumption and gives unrooted trees.",
    "Parsimony picks the tree with the fewest changes; maximum likelihood picks the most probable tree.",
    "Bootstrap values show the percentage of resampled trees supporting a branch; above about 70 percent is good support.",
    "An outgroup is used to root the tree; rooted trees for n taxa number (2n - 3)!!.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Collect sequences", '#3B82F6', "Homologous sequences in FASTA.", "Get them from BLAST hits.", "Orthologues of one gene.", "Remove fragments and duplicates."),
      node('n1', 50, 74, 220, 40, "Pairwise distances", '#EF4444', "Compare every pair.", "Convert scores to a distance matrix.", "AB = 2, AC = 6.", "n(n - 1)/2 pairs."),
      node('n2', 50, 138, 220, 40, "Guide tree", '#F59E0B', "Order of alignment.", "Cluster the distances, often by NJ.", "Join A and B first.", "Closest sequences align first."),
      node('n3', 50, 202, 220, 40, "Progressive alignment", '#10B981', "Build the MSA.", "Add sequences along the guide tree.", "Once a gap, always a gap.", "Clustal is heuristic."),
      node('n4', 50, 266, 220, 40, "Build the tree", '#8B5CF6', "Choose a method.", "UPGMA averages, NJ corrects, parsimony counts changes.", "d(AB,C) = 7.", "UPGMA assumes a clock."),
      node('n5', 50, 330, 220, 40, "Test the tree", '#3B82F6', "Check confidence.", "Bootstrap resamples columns 100 to 1000 times.", "Node supported 95 percent.", "Report values on branches."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Collect sequences", text: "Homologous sequences in FASTA. Get them from BLAST hits.", highlight: ['n0'] },
      { title: "Pairwise distances", text: "Compare every pair. Convert scores to a distance matrix.", highlight: ['n1'] },
      { title: "Guide tree", text: "Order of alignment. Cluster the distances, often by NJ.", highlight: ['n2'] },
      { title: "Progressive alignment", text: "Build the MSA. Add sequences along the guide tree.", highlight: ['n3'] },
      { title: "Build the tree", text: "Choose a method. UPGMA averages, NJ corrects, parsimony counts changes.", highlight: ['n4'] },
      { title: "Test the tree", text: "Check confidence. Bootstrap resamples columns 100 to 1000 times.", highlight: ['n5'] },
    ],
  },
};
