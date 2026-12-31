import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gp-rna-seq",
  title: "RNA-seq and Expression Analysis: RPKM, TPM and Differential Expression",
  summary: "How RNA is sequenced, counted, normalised and compared between samples.",
  what: "RNA sequencing (RNA-seq) reads the RNA of a sample by high-throughput sequencing and counts how many reads come from each gene. RNA is first cleaned of ribosomal RNA, either by selecting poly-A mRNA or by removing rRNA, then fragmented and copied to cDNA. Adapters are added and the library is sequenced, giving millions of short reads, which can be single-end or paired-end. Reads are aligned to a reference genome with a splice-aware aligner such as STAR or HISAT2, or are assigned to transcripts directly, and a counting tool such as featureCounts gives one count per gene. Raw counts depend on gene length and on how deep the library was sequenced, so they must be normalised before genes or samples are compared. RPKM (reads per kilobase of exon per million mapped reads) is RPKM = reads x 10^9 / (gene length in bp x total mapped reads); for example a 2,000 bp gene with 600 reads in a library of 1,000,000 reads has RPKM = 600 x 10^9 / (2,000 x 1,000,000) = 300. TPM (transcripts per million) first divides reads by gene length in kb to give reads per kilobase (RPK), then divides each RPK by the sum of all RPK and multiplies by 10^6, so the TPM values of every sample add up to the same total of one million. Because of this TPM can be compared between samples better than RPKM, and FPKM is the same as RPKM for paired-end fragments. Differential expression compares groups (for example treated against control) using replicates; read counts are modelled with a negative binomial distribution in tools such as DESeq2 and edgeR, giving a log2 fold change and a p-value for each gene. Because thousands of genes are tested at once, p-values are corrected for multiple testing, usually by the Benjamini-Hochberg false discovery rate (adjusted p, FDR), and a gene is called differentially expressed if for example FDR is below 0.05 and the absolute log2 fold change is above 1.",
  why: "RNA-seq measures all genes, known and new, over a wide range, so it is the main tool for expression studies.",
  history: [
    {"year":"2008","event":"Mortazavi and colleagues introduce RPKM and map and quantify mouse transcripts by RNA-seq; Nagalakshmi and colleagues report the yeast transcriptome the same year."},
    {"year":"2010","event":"Robinson, McCarthy and Smyth publish edgeR, a count-based method for differential expression."},
    {"year":"2012","event":"Wagner, Kin and Lynch propose TPM as a better unit than RPKM for comparing samples."},
  ],
  now: "RNA-seq, including single-cell RNA-seq, is the standard method for transcriptome studies in research and diagnostics.",
  how: [
    "Extract RNA, remove rRNA or select poly-A mRNA, fragment it and make cDNA with adapters (the library).",
    "Sequence the library to get millions of reads and check read quality; trim adapters and poor bases.",
    "Align reads to the reference genome with a splice-aware aligner (STAR, HISAT2) and count reads per gene.",
    "Normalise. Example with total 1,000,000 reads: gene A is 2,000 bp with 600 reads, gene B is 1,000 bp with 500 reads, gene C is 4,000 bp with 800 reads. RPKM = reads x 10^9 / (length x total) gives A = 300, B = 500, C = 200.",
    "For TPM find RPK = reads / length in kb: A = 600/2 = 300, B = 500/1 = 500, C = 800/4 = 200, sum = 1,000. TPM = RPK / sum x 10^6 gives A = 300,000, B = 500,000, C = 200,000.",
    "Test for differential expression between groups with replicates (DESeq2 or edgeR), correct p-values by FDR, and show results in a volcano plot or heat map.",
  ],
  production: [
    {"title":"Disease biomarkers","text":"Comparing tumour and normal RNA finds genes that are up or down and may be used as markers or drug targets."},
    {"title":"Novel transcripts and splicing","text":"RNA-seq finds new genes, fusion genes, splice isoforms and non-coding RNAs that arrays cannot see."},
    {"title":"Response studies","text":"Time-course or treated-versus-control studies show which pathways respond to a drug, stress or infection."},
  ],
  keyPoints: [
    "RPKM = reads x 10^9 / (gene length in bp x total mapped reads); it corrects for gene length and depth.",
    "TPM = (reads / length in kb) / sum of all (reads / length in kb) x 10^6; TPM sums to 10^6 in every sample, so it is better for comparing samples.",
    "Differential expression uses replicates, a negative binomial model, log2 fold change and an FDR-adjusted p-value.",
    "RNA-seq needs no probes, finds new transcripts and has a wider dynamic range than microarrays.",
    "A volcano plot shows log2 fold change on x and -log10 p on y.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Library preparation", '#3B82F6', "RNA is cleaned, fragmented and copied to cDNA with adapters.", "Select poly-A mRNA or deplete rRNA.", "Illumina library kit.", "Give why rRNA must be removed (it is most of the RNA)."),
      node('n1', 50, 74, 220, 40, "Sequencing", '#EF4444', "The library is read on a sequencer.", "Millions of short reads, single or paired-end.", "50 to 150 base reads.", "Reads give counts, not just presence."),
      node('n2', 50, 138, 220, 40, "Align and count", '#F59E0B', "Reads are mapped to the genome and counted per gene.", "Use a splice-aware aligner such as STAR or HISAT2.", "featureCounts gives a count table.", "Exon-spanning reads need splice-aware tools."),
      node('n3', 50, 202, 220, 40, "Normalise", '#10B981', "Counts are corrected for gene length and depth.", "RPKM or TPM; DESeq2 size factors for counts.", "Gene A 2,000 bp, 600 reads, 10^6 total gives RPKM 300.", "Write the RPKM formula."),
      node('n4', 50, 266, 220, 40, "Differential expression", '#8B5CF6', "Groups are compared with replicates.", "Negative binomial model, log2 fold change, FDR below 0.05.", "DESeq2 or edgeR.", "Say why p-values are corrected."),
      node('n5', 50, 330, 220, 40, "Interpret", '#3B82F6', "Significant genes are shown and explained.", "Volcano plot, heat map and pathway analysis.", "Up genes in tumour versus normal.", "Explain a volcano plot."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Library preparation", text: "RNA is cleaned, fragmented and copied to cDNA with adapters. Select poly-A mRNA or deplete rRNA.", highlight: ['n0'] },
      { title: "Sequencing", text: "The library is read on a sequencer. Millions of short reads, single or paired-end.", highlight: ['n1'] },
      { title: "Align and count", text: "Reads are mapped to the genome and counted per gene. Use a splice-aware aligner such as STAR or HISAT2.", highlight: ['n2'] },
      { title: "Normalise", text: "Counts are corrected for gene length and depth. RPKM or TPM; DESeq2 size factors for counts.", highlight: ['n3'] },
      { title: "Differential expression", text: "Groups are compared with replicates. Negative binomial model, log2 fold change, FDR below 0.05.", highlight: ['n4'] },
      { title: "Interpret", text: "Significant genes are shown and explained. Volcano plot, heat map and pathway analysis.", highlight: ['n5'] },
    ],
  },
};
