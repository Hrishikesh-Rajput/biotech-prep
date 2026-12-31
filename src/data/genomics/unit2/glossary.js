export default [
  { term: "Expressed sequence tag", aliases: ["EST","ESTs"], def: "Short single-pass sequence of 200 to 800 bases read from a cDNA clone, used to mark expressed genes." },
  { term: "SAGE", aliases: ["serial analysis of gene expression"], def: "Method that reads a short tag from each transcript and counts the tags to measure expression." },
  { term: "RPKM", aliases: ["FPKM"], def: "Reads per kilobase of exon per million mapped reads, a unit that corrects RNA-seq counts for gene length and depth." },
  { term: "TPM", aliases: ["transcripts per million"], def: "RNA-seq unit in which reads per kilobase are divided by their sum, so all values add to one million." },
  { term: "Synteny", aliases: [], def: "Conserved order of genes on chromosomes of different species." },
  { term: "Ortholog", aliases: ["orthologs","orthologue"], def: "Gene in another species that came from the same ancestral gene by speciation." },
  { term: "Paralog", aliases: ["paralogs","paralogue"], def: "Gene in the same genome that arose by duplication of an ancestral gene." },
  { term: "Haplotype", aliases: [], def: "Set of alleles at nearby sites that are inherited together on one chromosome." },
  { term: "GWAS", aliases: ["genome-wide association study"], def: "Study that tests many SNPs in cases and controls to find alleles linked with a trait." },
  { term: "Odds ratio", aliases: ["OR"], def: "Measure of association equal to (a x d) / (b x c) from a 2 x 2 table of cases and controls." },
];
