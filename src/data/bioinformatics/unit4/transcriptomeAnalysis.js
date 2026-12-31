import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bi-transcriptome-analysis",
  title: "Transcriptome and Microarray Data Analysis",
  summary: "Turning expression measurements into lists of changed genes and gene groups.",
  what: "A transcriptome is the full set of RNA transcripts in a cell at a given time, and expression analysis asks which genes go up or down between conditions. A DNA microarray is a chip with thousands of spots of gene-specific probes; labelled cDNA from two samples (for example red and green dye) hybridises to the probes and the signal shows the amount of each transcript. RNA-seq sequences the cDNA and counts reads per gene, and today it has largely replaced microarrays. Raw data first undergo quality control and normalisation to remove technical bias, then expression is compared as fold change, and tested for significance with a t-test or with count models in tools such as limma, DESeq2 and edgeR. Fold change = treated value divided by control value, usually reported as log2 fold change. Because thousands of genes are tested, p-values are corrected for multiple testing by Bonferroni or by the false discovery rate (Benjamini-Hochberg). A volcano plot shows log2 fold change against minus log10 p-value. Clustering groups genes or samples with similar patterns: hierarchical clustering builds a tree (dendrogram), k-means makes k groups, and PCA reduces many dimensions to two. The results are drawn as a heat map where each row is a gene, each column a sample, and colour (often red high, blue low) shows expression. Gene lists are then checked for enrichment of GO terms or KEGG pathways. Data are shared in the public databases GEO and ArrayExpress. Detailed transcriptomics is covered later in the Genomics and Proteomics subject.",
  why: "Expression analysis shows which genes respond to disease, drugs or stress and helps find biomarkers.",
  history: [
    {"year":"1995","event":"Schena, Brown and colleagues publish the first cDNA microarray measuring many genes at once."},
    {"year":"1998","event":"Eisen and co-workers introduce hierarchical clustering and the heat map for expression data."},
    {"year":"2008","event":"RNA-seq is described for mapping and counting whole transcriptomes."},
  ],
  now: "RNA-seq with DESeq2 or edgeR and single-cell methods are the standard, while microarray data remain in GEO.",
  how: [
    "Collect samples with replicates and measure expression by microarray or RNA-seq.",
    "Do quality control and normalise the data so that samples can be compared.",
    "Calculate fold change for each gene. Worked example: control 50, treated 200 gives fold change 4 and log2 fold change = log2(4) = 2.",
    "Test significance and correct for multiple testing. Example: Bonferroni threshold for 20000 genes is 0.05 / 20000 = 2.5 x 10^-6.",
    "Select genes with FDR below 0.05 and a chosen fold change cut-off, and show them in a volcano plot.",
    "Cluster genes and samples, draw the heat map, and run GO or pathway enrichment on each cluster.",
  ],
  production: [
    {"title":"Cancer subtyping","text":"Expression clusters separate tumour types with different outcome."},
    {"title":"Drug response","text":"Gene sets that change after a drug point to its mechanism and side effects."},
    {"title":"Biomarker discovery","text":"Differentially expressed genes are tested as diagnostic markers."},
  ],
  keyPoints: [
    "Microarray measures hybridisation signal; RNA-seq counts reads.",
    "Fold change = treated / control; log2 of 4 is 2; a 2-fold fall is log2 = -1.",
    "Multiple testing is corrected by Bonferroni (alpha / n) or by FDR (Benjamini-Hochberg).",
    "Hierarchical clustering gives a dendrogram; k-means needs k in advance.",
    "Heat map: rows genes, columns samples, colour shows expression level.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Raw data and QC", '#3B82F6', "Measured signal or read counts.", "Check quality and remove outliers.", "Array image or FASTQ files.", "Replicates are needed."),
      node('n1', 50, 74, 220, 40, "Normalisation", '#EF4444', "Removes technical bias.", "Scale samples to be comparable, then log transform.", "Quantile normalisation.", "Always before comparing."),
      node('n2', 50, 138, 220, 40, "Differential expression", '#F59E0B', "Finds changed genes.", "Fold change plus test; correct p-values by FDR.", "limma, DESeq2, edgeR.", "Report log2 fold change."),
      node('n3', 50, 202, 220, 40, "Clustering", '#10B981', "Groups similar genes or samples.", "Hierarchical, k-means or PCA.", "Cluster of stress genes.", "Dendrogram shows distance."),
      node('n4', 50, 266, 220, 40, "Heat map and enrichment", '#8B5CF6', "Shows patterns and meaning.", "Colour matrix then GO or KEGG enrichment.", "Cluster enriched in cell cycle.", "Name rows, columns and colour key."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Raw data and QC", text: "Measured signal or read counts. Check quality and remove outliers.", highlight: ['n0'] },
      { title: "Normalisation", text: "Removes technical bias. Scale samples to be comparable, then log transform.", highlight: ['n1'] },
      { title: "Differential expression", text: "Finds changed genes. Fold change plus test; correct p-values by FDR.", highlight: ['n2'] },
      { title: "Clustering", text: "Groups similar genes or samples. Hierarchical, k-means or PCA.", highlight: ['n3'] },
      { title: "Heat map and enrichment", text: "Shows patterns and meaning. Colour matrix then GO or KEGG enrichment.", highlight: ['n4'] },
    ],
  },
};
