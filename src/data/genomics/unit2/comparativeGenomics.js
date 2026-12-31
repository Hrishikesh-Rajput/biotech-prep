import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gp-comparative-genomics",
  title: "Comparative Genomics: Synteny, Orthologs, Paralogs and Horizontal Gene Transfer",
  summary: "How genomes of different species are compared to find conserved genes, duplications and gene sharing.",
  what: "Comparative genomics compares whole genomes of different species to find what is shared, what is new and how genomes have changed. Regions that are conserved between species are usually important, so comparing genomes helps to find genes, regulatory elements and non-coding DNA under selection. Synteny means that genes lie in the same order on a chromosome in two species; blocks of synteny can be seen as parallel lines in a synteny map, and breaks in the lines show inversions, translocations and fusions. For example, large parts of the human and mouse genomes fall into conserved blocks, and about 40 percent of the human genome can be aligned to mouse at nucleotide level. Orthologs are genes in different species that came from one gene in the last common ancestor by speciation, and they usually keep the same function, as human HBB and mouse Hbb do. Paralogs are genes in the same genome that came from a gene duplication, and they often evolve new roles, as the alpha and beta globin genes did. Orthologs are found by reciprocal best BLAST hits or tools such as OrthoFinder, and a gene tree is used to separate orthologs from paralogs. Horizontal gene transfer (HGT) is the passing of genes between organisms that are not parent and offspring, by transformation, transduction or conjugation, and it is common in bacteria. HGT is suspected when a gene has a different GC content or codon use from the rest of the genome, or when its tree does not match the species tree; in E. coli about 18 percent of the genome is thought to have come in by transfer in the last 100 million years. HGT spreads antibiotic resistance and virulence genes, and it makes the family tree of bacteria look like a net rather than a tree.",
  why: "Comparison shows which parts of a genome matter, how species are related and how new genes arise.",
  history: [
    {"year":"1970","event":"Susumu Ohno publishes Evolution by Gene Duplication, the idea that paralogs give raw material for new functions."},
    {"year":"1998","event":"Lawrence and Ochman estimate that a large part of the E. coli genome came by horizontal transfer."},
    {"year":"2002","event":"The mouse genome is published and compared with the human genome, showing wide conserved synteny."},
  ],
  now: "Large databases such as Ensembl and OrthoDB hold ortholog and synteny data for hundreds of species, and they are used to transfer function from model organisms to human genes.",
  how: [
    "Align the genomes of two or more species with tools that find conserved regions.",
    "Find genes that match in both species, for example by reciprocal best BLAST hits, to propose orthologs.",
    "Build a gene tree to decide whether two similar genes are orthologs (split by speciation) or paralogs (split by duplication).",
    "Draw a synteny map: plot the genes of species A against species B and look for long runs in the same order, and breaks that show rearrangements.",
    "Test for HGT by checking GC content, codon usage and gene-tree conflict against the rest of the genome.",
    "Use conserved non-coding regions to predict regulatory elements, and use orthologs to infer gene function.",
  ],
  production: [
    {"title":"Function transfer","text":"A gene of unknown function in human can be studied in its mouse or fly ortholog."},
    {"title":"Evolution studies","text":"Synteny and divergence show how species are related and how chromosomes were rearranged."},
    {"title":"Resistance tracking","text":"Finding HGT explains how antibiotic resistance and virulence genes spread among bacteria."},
  ],
  keyPoints: [
    "Orthologs arise by speciation (usually same function); paralogs arise by duplication (often new function).",
    "Synteny means conserved gene order; breaks in synteny show inversions or translocations.",
    "HGT is gene transfer between unrelated organisms; clues are different GC content, codon use and tree conflict.",
    "Reciprocal best BLAST hit is a common way to propose orthologs.",
    "About 40 percent of the human genome aligns with mouse; conserved non-coding DNA often has a regulatory role.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Align genomes", '#3B82F6', "Two genomes are compared along their length.", "Whole-genome alignment finds conserved blocks.", "Human and mouse.", "Conserved means likely functional."),
      node('n1', 50, 74, 220, 40, "Find orthologs", '#EF4444', "Genes with common ancestry across species are paired.", "Reciprocal best BLAST hits and gene trees.", "Human HBB and mouse Hbb.", "Orthologs: speciation."),
      node('n2', 50, 138, 220, 40, "Find paralogs", '#F59E0B', "Gene copies within one genome are listed.", "Duplicates found by self-comparison.", "Alpha and beta globin genes.", "Paralogs: duplication."),
      node('n3', 50, 202, 220, 40, "Synteny map", '#10B981', "Gene order is plotted for two species.", "Parallel lines show conserved blocks; crossings show inversions.", "Mouse chromosome blocks in human.", "Draw a synteny map."),
      node('n4', 50, 266, 220, 40, "Detect HGT", '#8B5CF6', "Foreign genes are spotted in a genome.", "GC content, codon use and tree conflict.", "Resistance genes between bacteria.", "Say how HGT is detected."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Align genomes", text: "Two genomes are compared along their length. Whole-genome alignment finds conserved blocks.", highlight: ['n0'] },
      { title: "Find orthologs", text: "Genes with common ancestry across species are paired. Reciprocal best BLAST hits and gene trees.", highlight: ['n1'] },
      { title: "Find paralogs", text: "Gene copies within one genome are listed. Duplicates found by self-comparison.", highlight: ['n2'] },
      { title: "Synteny map", text: "Gene order is plotted for two species. Parallel lines show conserved blocks; crossings show inversions.", highlight: ['n3'] },
      { title: "Detect HGT", text: "Foreign genes are spotted in a genome. GC content, codon use and tree conflict.", highlight: ['n4'] },
    ],
  },
};
