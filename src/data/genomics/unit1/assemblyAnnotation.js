import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gp-assembly-annotation",
  title: "Assembly and Annotation: Contigs, Scaffolds, Coverage and N50",
  summary: "How reads are joined into a genome, how complete it is judged, and how genes and features are marked on it.",
  what: "Sequencing gives millions of short reads that have to be joined by finding overlaps. Overlapping reads are merged into a contig (contiguous consensus sequence with no gaps); contigs are ordered and oriented into a scaffold using paired-end or mate-pair reads, optical maps or Hi-C data, and the unknown stretches between contigs are filled with N characters. Two main algorithms exist: overlap-layout-consensus (OLC) suits long reads and was used for Sanger data, while de Bruijn graph methods break reads into k-mers and walk the graph, which suits huge numbers of short reads (Velvet, SPAdes). Repeats longer than the read length are the main cause of breaks, and polyploid or heterozygous genomes add difficulty; polishing with accurate reads corrects errors. Coverage (depth) is the average number of times each base is sequenced, and the Lander-Waterman model says the fraction of genome missed is about e to the power minus c, so 5x leaves about 0.7 percent uncovered, while 30x human genome sequencing is standard. Assembly quality is judged by number of contigs, total length, N50 (the contig length such that contigs of that size or longer contain half of the assembly) and completeness checks such as BUSCO. Annotation then adds meaning: repeat masking (RepeatMasker), structural annotation (finding genes, exons, introns, promoters and RNA genes by ab initio prediction, RNA evidence and homology) and functional annotation (assigning names, domains and GO terms by BLAST and Pfam). In bacteria, genes are mainly found as long open reading frames with a start codon, a stop codon and a ribosome binding site (Glimmer, Prodigal); in eukaryotes, tools such as GENSCAN and AUGUSTUS use splice sites, codon bias and CpG islands, and RNA-seq data greatly improves them. Annotated genomes are stored in GenBank, RefSeq and Ensembl.",
  why: "An assembly is only useful if it is complete and correct, and without annotation a genome is just a long string of letters.",
  history: [
    {"year":"1988","event":"Lander and Waterman publish the mathematics of random clone coverage in mapping and sequencing."},
    {"year":"1995","event":"Celera-style shotgun assembly is first applied to a whole bacterial genome (H. influenzae) with the TIGR assembler."},
    {"year":"2008","event":"Velvet and other de Bruijn graph assemblers make assembly of short NGS reads practical."},
  ],
  now: "Long-read assemblers and Hi-C scaffolding produce chromosome-level genomes, and annotation pipelines use RNA-seq and machine learning to predict genes.",
  how: [
    "Step 1: clean reads (trim adapters, remove low-quality bases) and count coverage.",
    "Step 2: assemble reads into contigs by overlap (OLC) or k-mer graph (de Bruijn).",
    "Step 3: order contigs into scaffolds with paired-end data and fill gaps with N; polish the sequence.",
    "Step 4: measure quality. Coverage = (read length x number of reads) / genome size. Worked example: 150 bp reads x 1,000,000 reads = 150 Mb for a 5 Mb bacterium, so coverage = 150 / 5 = 30x.",
    "Worked N50 example: contigs of 80, 70, 50, 40, 30 and 20 kb total 290 kb; half is 145 kb; adding from largest gives 80 then 150 kb, passing 145 at 70 kb, so N50 = 70 kb. L50 is the number of contigs needed, here 2.",
    "Step 5: annotate: mask repeats, predict genes (ORFs, exons), then assign function by homology and domains.",
  ],
  production: [
    {"title":"Reference genomes","text":"Assembled and annotated genomes act as the reference for read mapping, variant calling and expression studies."},
    {"title":"Quality control","text":"N50, BUSCO and coverage values are reported with every genome paper to show the reader how good the assembly is."},
    {"title":"Gene discovery","text":"Annotation reveals genes for drugs, vaccines (reverse vaccinology) and crop traits."},
  ],
  keyPoints: [
    "Contig = gap-free assembled sequence; scaffold = ordered contigs with gaps of N.",
    "Coverage = (read length x number of reads) / genome size; Lander-Waterman fraction missed is about e to the minus c.",
    "N50 = length of the contig at which half of the total assembly length is reached when contigs are sorted largest first; bigger N50 is better.",
    "Assembly methods: OLC for long reads, de Bruijn graph for short reads; repeats break assemblies.",
    "Annotation: structural (genes, exons, repeats) then functional (names, domains, GO); ORFs in bacteria, splice-site models in eukaryotes.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Reads", '#3B82F6', "Millions of short sequences from the sequencer.", "Trim adapters and low-quality ends.", "Illumina 150 bp reads.", "Start the diagram with reads."),
      node('n1', 50, 74, 220, 40, "Contigs", '#EF4444', "Reads merged by overlaps into gap-free sequence.", "OLC or de Bruijn graph.", "Contig lengths 80, 70, 50 kb.", "Say gap-free."),
      node('n2', 50, 138, 220, 40, "Scaffolds", '#F59E0B', "Contigs ordered and oriented with gaps of N.", "Paired-end, mate-pair, Hi-C or optical maps.", "Two contigs joined across a 2 kb gap.", "Show N-filled gap."),
      node('n3', 50, 202, 220, 40, "Quality: coverage and N50", '#10B981', "Depth of reads and contiguity.", "Coverage = read length x reads / genome size; N50 from sorted contigs.", "30x coverage, N50 70 kb.", "Write both formulas with a number."),
      node('n4', 50, 266, 220, 40, "Structural annotation", '#8B5CF6', "Find repeats, genes, exons and RNA genes.", "Mask repeats, ab initio prediction, RNA-seq evidence.", "ORFs with start, stop and RBS in bacteria.", "Name tools such as Glimmer or AUGUSTUS."),
      node('n5', 50, 330, 220, 40, "Functional annotation", '#3B82F6', "Assign names, domains and GO terms.", "BLAST and Pfam against databases.", "Gene named as a kinase with a kinase domain.", "Mention GenBank, Ensembl, RefSeq."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Reads", text: "Millions of short sequences from the sequencer. Trim adapters and low-quality ends.", highlight: ['n0'] },
      { title: "Contigs", text: "Reads merged by overlaps into gap-free sequence. OLC or de Bruijn graph.", highlight: ['n1'] },
      { title: "Scaffolds", text: "Contigs ordered and oriented with gaps of N. Paired-end, mate-pair, Hi-C or optical maps.", highlight: ['n2'] },
      { title: "Quality: coverage and N50", text: "Depth of reads and contiguity. Coverage = read length x reads / genome size; N50 from sorted contigs.", highlight: ['n3'] },
      { title: "Structural annotation", text: "Find repeats, genes, exons and RNA genes. Mask repeats, ab initio prediction, RNA-seq evidence.", highlight: ['n4'] },
      { title: "Functional annotation", text: "Assign names, domains and GO terms. BLAST and Pfam against databases.", highlight: ['n5'] },
    ],
  },
};
