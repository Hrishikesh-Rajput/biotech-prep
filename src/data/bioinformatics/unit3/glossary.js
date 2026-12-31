export default [
  { term: "Open reading frame", aliases: ["ORF"], def: "A stretch of DNA read in codons from a start codon to an in-frame stop codon, with no stop codon in between; a candidate protein-coding sequence." },
  { term: "Hidden Markov model", aliases: ["HMM"], def: "A probability model with hidden states, transition probabilities and emission probabilities, used for gene finding and protein family profiles." },
  { term: "Shine-Dalgarno sequence", aliases: ["SD sequence"], def: "A purine-rich site (about AGGAGG) just before the start codon of a bacterial gene that pairs with 16S rRNA to bind the ribosome." },
  { term: "Sequence motif", aliases: ["protein motif"], def: "A short conserved sequence pattern linked to a function, such as the P-loop or an N-glycosylation site." },
  { term: "Protein domain", aliases: ["domain"], def: "A part of a protein, usually 50 to 250 residues, that folds independently and often has its own function." },
  { term: "Homology modelling", aliases: ["comparative modelling"], def: "Building a 3D model of a protein from the known structure of a related template protein." },
  { term: "pLDDT", aliases: ["predicted lDDT"], def: "The per-residue confidence score of AlphaFold from 0 to 100; above 90 means very high confidence." },
  { term: "Ramachandran plot", aliases: ["phi-psi plot"], def: "A plot of backbone torsion angles phi against psi that shows the allowed conformations of each residue." },
  { term: "RMSD", aliases: ["root mean square deviation"], def: "A measure of difference between two superposed structures: the square root of the mean of squared distances between equivalent atoms." },
  { term: "GC clamp", aliases: ["3 prime clamp"], def: "One or two G or C bases at the 3' end of a primer that make binding strong at the point where the polymerase starts." },
];
