export default [
  { term: "Percent identity", aliases: ["sequence identity"], def: "Matches divided by alignment length times 100." },
  { term: "Dot plot", aliases: ["dot matrix"], def: "Grid picture of two sequences with a dot at each matching pair of residues." },
  { term: "Traceback", aliases: [], def: "The path back through a dynamic programming matrix that writes out the alignment." },
  { term: "Substitution matrix", aliases: ["scoring matrix"], def: "Table of scores for aligning each pair of residues, such as BLOSUM62 or PAM250." },
  { term: "Affine gap penalty", aliases: [], def: "Gap cost with a large opening part plus a smaller extension part for each added position." },
  { term: "High-scoring segment pair", aliases: ["HSP"], def: "A local alignment with a score above the BLAST threshold." },
  { term: "E-value", aliases: ["expect value"], def: "Number of hits with a score at least as good expected by chance in a search of that size." },
  { term: "Guide tree", aliases: [], def: "Tree of pairwise distances that decides the order of progressive alignment." },
  { term: "UPGMA", aliases: [], def: "Clustering method that averages distances and assumes a constant rate of evolution." },
  { term: "Bootstrap", aliases: [], def: "Resampling of alignment columns to give percentage support for each branch of a tree." },
];
