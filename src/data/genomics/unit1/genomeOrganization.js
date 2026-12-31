import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gp-genome-organization",
  title: "Genome Organization: Prokaryotes, Eukaryotes, Organelles and Repeats",
  summary: "How genomes of bacteria, eukaryotes and organelles are arranged, why genome size does not match complexity, and what repeated DNA is.",
  what: "A genome is the complete set of DNA of a cell or organism (plus the genomes of its organelles), and genomics studies whole genomes rather than single genes. A prokaryotic genome is usually one circular chromosome in the nucleoid, small (E. coli K-12 is about 4.6 Mb with about 4300 genes), gene-dense (about 88 percent coding), with genes grouped in operons, few repeats and almost no introns; many bacteria also carry plasmids. A eukaryotic nuclear genome is split into several linear chromosomes inside a nucleus, wrapped on histones, and is far larger and less dense: yeast has about 12 Mb on 16 chromosomes with about 6000 genes, C. elegans about 100 Mb, Arabidopsis about 135 Mb, and human about 3.1 Gb in 23 pairs with only about 20000 protein-coding genes, of which coding exons make only about 1.5 percent of the DNA. Genes in higher eukaryotes have introns, long intergenic regions and regulatory sequences. Organelle genomes are small remnants of bacterial ancestors (endosymbiosis): the human mitochondrial genome is a 16569 bp circle with 37 genes (13 proteins, 22 tRNAs, 2 rRNAs) inherited from the mother, while chloroplast genomes are mostly 120 to 160 kb circles with about 110 to 130 genes; plant mitochondrial genomes vary widely from a few hundred kb to several Mb. The C-value is the haploid DNA content of a species; the C-value paradox (enigma) is that C-value does not track organism complexity or gene number, for example onion and wheat have about 16 Gb, many times the human genome, and lungfish and some amphibians are even larger, while the puffer fish Takifugu has only about 400 Mb. The extra DNA is mostly repeated sequence, polyploidy and transposons. Repeats are of two kinds: tandem repeats (satellite DNA at centromeres such as the 171 bp alpha satellite, minisatellites of 10 to 60 bp units, microsatellites or STRs of 1 to 6 bp units, and telomere repeats TTAGGG) and interspersed repeats from transposons, such as LINEs (LINE-1 about 17 percent of human DNA) and SINEs (Alu, about 300 bp, about 10 percent, over a million copies); in total about 45 percent of human DNA is transposon-derived.",
  why: "Knowing how a genome is built tells you where genes are, how big a sequencing job is, and why repeats make assembly and mapping hard.",
  history: [
    {"year":"1950","event":"H. Swift names the C-value, the constant DNA amount per haploid nucleus."},
    {"year":"1981","event":"Anderson and colleagues sequence the 16569 bp human mitochondrial genome."},
    {"year":"1997","event":"The 4.6 Mb genome of E. coli K-12 is published by Blattner and colleagues."},
  ],
  now: "Long-read sequencing now resolves centromeres, repeats and organelle genomes that older methods could not, giving complete telomere-to-telomere genomes.",
  how: [
    "Step 1: measure genome size as C-value in picograms or as length in bp (1 pg of DNA is about 0.978 Gb).",
    "Step 2: classify the DNA into coding genes, regulatory and non-coding DNA, and repeats, and compare gene density (genes per Mb).",
    "Step 3: compare prokaryote (circular, operons, dense), eukaryote (linear, introns, large intergenic DNA) and organelle (small circles, bacterial-like) genomes.",
    "Step 4: scan for repeats: tandem (satellites, mini- and microsatellites) and interspersed (LINEs, SINEs, DNA transposons, LTR elements).",
    "Worked example: a human haploid genome is 3.2 Gb and exons are about 1.5 percent, so coding DNA is about 3200 Mb x 0.015 = about 48 Mb; gene density is about 20000 genes over 3200 Mb, roughly 6 genes per Mb, against about 930 genes per Mb in E. coli (4300 / 4.6).",
  ],
  production: [
    {"title":"Forensics and identity","text":"Microsatellite (STR) repeat counts differ between people and are the basis of DNA fingerprinting and paternity tests."},
    {"title":"Ancestry and disease","text":"Mitochondrial DNA is maternally inherited, so it traces maternal lineages and explains mitochondrial diseases."},
    {"title":"Genome design","text":"Compact bacterial genomes such as Mycoplasma genitalium (about 580 kb) are used to find the minimal set of genes needed for life."},
  ],
  keyPoints: [
    "Prokaryote genome: circular, about 1 to 10 Mb, operons, about 88 percent coding in E. coli (4.6 Mb); eukaryote: linear chromosomes, introns, mostly non-coding.",
    "Human genome about 3.1 to 3.2 Gb, about 20000 protein-coding genes, about 1.5 percent coding, about 45 percent transposon-derived.",
    "Human mtDNA: 16569 bp circle, 37 genes (13 proteins, 22 tRNA, 2 rRNA), maternal inheritance; chloroplast DNA about 120 to 160 kb.",
    "C-value paradox: genome size does not correlate with complexity; the difference is repeats, transposons and polyploidy, not genes.",
    "Repeats: tandem (satellite, minisatellite, microsatellite) and interspersed (LINE, SINE such as Alu).",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Prokaryote genome", '#3B82F6', "One circular chromosome in the nucleoid, plus plasmids.", "Compact, operons, few repeats, no introns.", "E. coli K-12: 4.6 Mb, about 4300 genes.", "State circular, small, about 88 percent coding."),
      node('n1', 170, 20, 130, 60, "Eukaryote genome", '#EF4444', "Several linear chromosomes in a nucleus with histones.", "Introns, intergenic DNA and many repeats.", "Human 3.1 Gb, about 20000 genes, 1.5 percent coding.", "Give genome size and gene number."),
      node('n2', 20, 110, 130, 60, "Mitochondrial DNA", '#F59E0B', "Small circular genome from an ancestral bacterium.", "Multiple copies per cell; maternal inheritance.", "Human 16569 bp, 37 genes.", "Quote 13 proteins, 22 tRNA, 2 rRNA."),
      node('n3', 170, 110, 130, 60, "Chloroplast DNA", '#10B981', "Circular genome of plastids in plants and algae.", "Encodes photosynthesis and ribosome genes.", "About 120 to 160 kb, about 110 to 130 genes.", "Say it is a remnant of a cyanobacterium."),
      node('n4', 20, 200, 130, 60, "C-value paradox", '#8B5CF6', "Genome size does not match complexity.", "Extra DNA is repeats, transposons and polyploidy.", "Onion 16 Gb against human 3.2 Gb.", "Define C-value and explain with two examples."),
      node('n5', 170, 200, 130, 60, "Repeats", '#3B82F6', "Sequences present in many copies.", "Tandem: satellite, mini, micro; interspersed: LINE, SINE.", "Alu: about 300 bp, 10 percent of human DNA.", "Classify with one example each."),
    ],
    edges: [],
    steps: [
      { title: "Prokaryote genome", text: "One circular chromosome in the nucleoid, plus plasmids. Compact, operons, few repeats, no introns.", highlight: ['n0'] },
      { title: "Eukaryote genome", text: "Several linear chromosomes in a nucleus with histones. Introns, intergenic DNA and many repeats.", highlight: ['n1'] },
      { title: "Mitochondrial DNA", text: "Small circular genome from an ancestral bacterium. Multiple copies per cell; maternal inheritance.", highlight: ['n2'] },
      { title: "Chloroplast DNA", text: "Circular genome of plastids in plants and algae. Encodes photosynthesis and ribosome genes.", highlight: ['n3'] },
      { title: "C-value paradox", text: "Genome size does not match complexity. Extra DNA is repeats, transposons and polyploidy.", highlight: ['n4'] },
      { title: "Repeats", text: "Sequences present in many copies. Tandem: satellite, mini, micro; interspersed: LINE, SINE.", highlight: ['n5'] },
    ],
  },
};
