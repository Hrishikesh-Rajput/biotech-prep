import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bi-gene-prediction",
  title: "Gene Prediction: Prokaryotic and Eukaryotic Genes, ORFs and HMMs",
  summary: "How software finds genes in raw DNA by searching for open reading frames, signals and statistical models.",
  what: "Gene prediction (gene finding) is the computer task of locating the protein-coding genes in a genome sequence. The basic unit is the open reading frame (ORF): a stretch of codons that starts with a start codon (usually ATG) and runs without interruption to a stop codon (TAA, TAG or TGA). DNA has six reading frames, three on the forward strand and three on the reverse complement strand. A stop codon appears by chance about once in every 21 codons (3 of 64 codons), so a long ORF, for example more than 100 codons, is unlikely to be random and is probably a real gene. In prokaryotes genes are densely packed (about 85 to 90 percent of the genome codes for protein), have no introns and are preceded by signals such as the Shine-Dalgarno sequence (about AGGAGG) a few bases before the start codon and promoter boxes at -35 (TTGACA) and -10 (TATAAT); long ORF plus codon-usage statistics works well, and tools such as GLIMMER (interpolated Markov models), GeneMark and Prodigal reach over 95 percent accuracy. Eukaryotic genes are harder: exons are separated by introns, coding DNA may be only about 1.5 percent of the human genome, and genes are split, so a finder must also detect splice sites (introns begin with GT and end with AG), the branch point and polypyrimidine tract, the Kozak sequence around the start codon, CpG islands near promoters and the AATAAA poly-A signal. Ab initio methods (GENSCAN, AUGUSTUS) use only the sequence and statistics, while evidence-based methods align ESTs, RNA-seq reads and homologous proteins to the genome; modern pipelines combine both. The statistical engine behind most modern predictors is the hidden Markov model (HMM): a set of hidden states (intergenic, exon, intron, start, stop) with transition probabilities between them and emission probabilities for each base, and the Viterbi algorithm finds the most probable path of states, which is the predicted gene structure.",
  why: "Every genome project starts with finding the genes, because annotation, function and drug-target studies all depend on correct gene models.",
  history: [
    {"year":"1977","event":"Sanger sequences the phiX174 genome and finds overlapping genes, showing that reading frames must be analysed carefully."},
    {"year":"1997","event":"Burge and Karlin publish GENSCAN, a generalised HMM that predicts complete exon-intron structures in human DNA."},
    {"year":"1998","event":"Salzberg and colleagues publish GLIMMER, which uses interpolated Markov models to find genes in bacterial genomes."},
  ],
  now: "Tools such as Prodigal, AUGUSTUS and the NCBI prokaryotic annotation pipeline combine ab initio models with RNA-seq and protein evidence to annotate new genomes.",
  how: [
    "Take the DNA sequence and write its six reading frames (three forward, three on the reverse complement).",
    "In each frame mark every stop codon, then pick ORFs that start with ATG and are long enough, for example 100 codons or more.",
    "Worked example: an ORF of 300 nucleotides = 300/3 = 100 codons = 99 amino acids plus the stop codon; the chance that 100 codons have no stop by luck is (61/64) to the power 100, about 0.8 percent, so it is probably a real gene.",
    "For a bacterium, score candidates with codon-usage and Shine-Dalgarno signals (GLIMMER, GeneMark, Prodigal) and keep the best start for each long ORF.",
    "For a eukaryote, run an HMM gene finder (GENSCAN, AUGUSTUS) that chains exon, intron and intergenic states; the Viterbi algorithm picks the most likely path.",
    "Check the predictions with evidence: BLAST against protein databases and alignment of cDNA or RNA-seq reads; assess the tool by sensitivity (true genes found) and specificity (predictions that are correct).",
  ],
  production: [
    {"title":"Genome annotation","text":"New bacterial and plant genomes are annotated by gene finders before they are submitted to GenBank."},
    {"title":"Biotechnology","text":"Finding ORFs in metagenomes and soil DNA reveals new enzymes and antibiotic gene clusters."},
    {"title":"Medicine","text":"Correct gene models are needed to interpret disease mutations in exons and splice sites."},
  ],
  keyPoints: [
    "ORF = start codon (ATG) to stop (TAA, TAG, TGA) in frame; six reading frames per DNA; a stop appears about every 21 codons by chance.",
    "Prokaryotic genes: no introns, dense, Shine-Dalgarno, -10 and -35 boxes; tools GLIMMER, GeneMark, Prodigal.",
    "Eukaryotic genes: exons and introns, GT-AG rule, branch point, Kozak sequence, CpG island, poly-A signal; tools GENSCAN, AUGUSTUS.",
    "HMM = hidden states plus transition and emission probabilities; the Viterbi algorithm gives the best path.",
    "Ab initio uses only the sequence; evidence-based uses ESTs, RNA-seq and homology; sensitivity and specificity measure accuracy.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Six-frame translation", '#3B82F6', "Three frames on each strand.", "Translate the DNA in all frames and look for long stretches without stops.", "A 3000 bp DNA gives six protein translations.", "Remember the reverse strand is the reverse complement."),
      node('n1', 50, 74, 220, 40, "ORF detection", '#EF4444', "Start codon to stop codon in frame.", "Find ATG, read codon by codon until TAA, TAG or TGA.", "A 300 nt ORF is 100 codons.", "Length cut-off such as 100 codons removes random ORFs."),
      node('n2', 50, 138, 220, 40, "Prokaryotic signals", '#F59E0B', "Signals that mark real bacterial genes.", "Look for Shine-Dalgarno, -10 and -35 promoter boxes and codon bias.", "Prodigal and GLIMMER use these.", "No introns in prokaryotes."),
      node('n3', 50, 202, 220, 40, "Eukaryotic signals", '#10B981', "Signals of split genes.", "Find GT-AG splice sites, branch point, Kozak sequence, CpG islands and poly-A signal.", "GENSCAN predicts exons and introns in human DNA.", "Coding part of human genome is only about 1.5 percent."),
      node('n4', 50, 266, 220, 40, "Hidden Markov model", '#8B5CF6', "Probability model with hidden gene states.", "Train transition and emission probabilities, then run the Viterbi algorithm.", "States: intergenic, exon, intron.", "Mention both probabilities and the best path."),
      node('n5', 50, 330, 220, 40, "Evidence and accuracy", '#3B82F6', "Confirm predictions with real data.", "Align ESTs, RNA-seq and homologous proteins; compute sensitivity and specificity.", "Evidence-based pipelines such as MAKER.", "Ab initio can miss short genes."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Six-frame translation", text: "Three frames on each strand. Translate the DNA in all frames and look for long stretches without stops.", highlight: ['n0'] },
      { title: "ORF detection", text: "Start codon to stop codon in frame. Find ATG, read codon by codon until TAA, TAG or TGA.", highlight: ['n1'] },
      { title: "Prokaryotic signals", text: "Signals that mark real bacterial genes. Look for Shine-Dalgarno, -10 and -35 promoter boxes and codon bias.", highlight: ['n2'] },
      { title: "Eukaryotic signals", text: "Signals of split genes. Find GT-AG splice sites, branch point, Kozak sequence, CpG islands and poly-A signal.", highlight: ['n3'] },
      { title: "Hidden Markov model", text: "Probability model with hidden gene states. Train transition and emission probabilities, then run the Viterbi algorithm.", highlight: ['n4'] },
      { title: "Evidence and accuracy", text: "Confirm predictions with real data. Align ESTs, RNA-seq and homologous proteins; compute sensitivity and specificity.", highlight: ['n5'] },
    ],
  },
};
