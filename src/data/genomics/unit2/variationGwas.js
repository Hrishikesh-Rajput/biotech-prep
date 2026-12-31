import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gp-variation-gwas",
  title: "Genome Variation: SNPs, Indels, CNVs, Haplotypes and GWAS",
  summary: "How differences between people are described and linked to disease.",
  what: "Two human genomes are about 99.9 percent identical, but the remaining 0.1 percent means millions of differences that explain traits and disease risk. A single nucleotide polymorphism (SNP) is a change of one base found in at least 1 percent of a population, and a person carries about 4 to 5 million SNPs and other differences from the reference. An indel is a small insertion or deletion, usually under 50 bases, and a copy number variant (CNV) is a gain or loss of a segment of 1,000 bases or more, which can include whole genes. Allele frequency is the share of an allele among all alleles in a group: p = (2 x number of AA + number of Aa) / (2 x N). For example in 100 people with AA = 36, Aa = 48 and aa = 16, p(A) = (72 + 48) / 200 = 0.6 and q(a) = 0.4. The less common allele is the minor allele, and its share is the minor allele frequency (MAF). SNPs that lie close together are inherited as a block called a haplotype, because of linkage disequilibrium (LD): alleles at nearby sites are not independent. So a few tag SNPs can stand for a whole haplotype block, and the HapMap and 1000 Genomes projects mapped these blocks. A genome-wide association study (GWAS) tests hundreds of thousands to millions of SNPs in many cases and controls and asks if an allele is more common in cases. For each SNP the allele counts form a 2 x 2 table, with a = allele in cases, b = other allele in cases, c = allele in controls and d = other allele in controls, and odds ratio OR = (a x d) / (b x c). For example a = 120, b = 80, c = 80 and d = 120 gives OR = (120 x 120) / (80 x 80) = 14,400 / 6,400 = 2.25, so the allele is linked with risk. Since about one million tests are made, the cut-off is p less than 5 x 10^-8 (0.05 / 1,000,000), which is -log10 p of about 7.3. Results are shown as a Manhattan plot, in which each dot is a SNP, the x axis is genome position, the y axis is -log10 p and a tall peak above the line marks a locus linked with the trait.",
  why: "Variation studies find the DNA changes behind disease risk and drug response, and so guide medicine.",
  history: [
    {"year":"2005","event":"Klein and colleagues find the CFH gene linked to age-related macular degeneration in one of the first successful GWAS."},
    {"year":"2007","event":"The Wellcome Trust Case Control Consortium tests 14,000 cases of seven diseases against 3,000 shared controls."},
    {"year":"2015","event":"The 1000 Genomes Project reports the genomes of 2,504 people from 26 populations."},
  ],
  now: "Large biobanks now run GWAS on hundreds of thousands of people and use the results for polygenic risk scores.",
  how: [
    "Collect DNA from cases and matched controls and genotype hundreds of thousands to millions of SNPs on an array, then impute missing SNPs from reference haplotypes.",
    "Clean the data: remove poor samples and SNPs and correct for ancestry differences (population stratification), for example by principal component analysis.",
    "Count alleles in a 2 x 2 table and compute OR = (a x d) / (b x c). Example: a = 120, b = 80, c = 80, d = 120 gives OR = 14,400 / 6,400 = 2.25.",
    "Compute allele frequency p = (2 x AA + Aa) / (2N). Example: AA 36, Aa 48, aa 16 in 100 people gives p = 120 / 200 = 0.6; in the 2 x 2 table the allele is 120/200 = 0.6 in cases and 80/200 = 0.4 in controls.",
    "Test each SNP for association and plot -log10 p against position as a Manhattan plot; the genome-wide cut-off is p = 5 x 10^-8, equal to -log10 p about 7.3.",
    "Follow up the peaks: fine-map the locus, find the causal variant and gene, and replicate the result in an independent group.",
  ],
  production: [
    {"title":"Disease risk loci","text":"GWAS have found thousands of loci for diabetes, heart disease, cancer and autoimmune disease."},
    {"title":"Polygenic risk scores","text":"The effects of many SNPs are summed to estimate a person's risk of a common disease."},
    {"title":"CNV and structural variants","text":"Deletions and duplications are tested in autism, schizophrenia and cancer."},
  ],
  keyPoints: [
    "SNP is a single-base change with allele frequency of 1 percent or more; indels are small and CNVs are 1 kb or more.",
    "Allele frequency p = (2 x AA + Aa) / 2N, and p + q = 1.",
    "Odds ratio = (a x d) / (b x c); OR above 1 means risk allele, below 1 means protective, 1 means no association.",
    "Haplotype is a set of linked alleles; LD lets tag SNPs represent blocks.",
    "GWAS significance is p less than 5 x 10^-8, shown as a peak above the line on a Manhattan plot.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "SNP, indel, CNV", '#3B82F6', "Types of variation differ in size.", "One base, a few bases, or 1 kb or more.", "SNP in a gene, 4-bp indel, gene duplication.", "Give size limits."),
      node('n1', 50, 74, 220, 40, "Allele frequency", '#EF4444', "Share of an allele among all alleles in a group.", "p = (2 x AA + Aa) / 2N.", "AA 36, Aa 48, aa 16 gives p = 0.6.", "p + q = 1."),
      node('n2', 50, 138, 220, 40, "Haplotype and LD", '#F59E0B', "Nearby SNPs travel together.", "Tag SNPs stand for a block.", "HapMap blocks.", "Say why LD makes GWAS possible."),
      node('n3', 50, 202, 220, 40, "Case-control test", '#10B981', "Allele counts of cases and controls are compared.", "2 x 2 table, OR = (a x d) / (b x c).", "a 120, b 80, c 80, d 120 gives OR 2.25.", "OR above 1 means risk."),
      node('n4', 50, 266, 220, 40, "Manhattan plot", '#8B5CF6', "Every SNP is a dot by position and -log10 p.", "Line at 5 x 10^-8 (7.3); peaks above it are hits.", "Peak at the CFH locus in AMD.", "Draw the plot and axes."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "SNP, indel, CNV", text: "Types of variation differ in size. One base, a few bases, or 1 kb or more.", highlight: ['n0'] },
      { title: "Allele frequency", text: "Share of an allele among all alleles in a group. p = (2 x AA + Aa) / 2N.", highlight: ['n1'] },
      { title: "Haplotype and LD", text: "Nearby SNPs travel together. Tag SNPs stand for a block.", highlight: ['n2'] },
      { title: "Case-control test", text: "Allele counts of cases and controls are compared. 2 x 2 table, OR = (a x d) / (b x c).", highlight: ['n3'] },
      { title: "Manhattan plot", text: "Every SNP is a dot by position and -log10 p. Line at 5 x 10^-8 (7.3); peaks above it are hits.", highlight: ['n4'] },
    ],
  },
};
