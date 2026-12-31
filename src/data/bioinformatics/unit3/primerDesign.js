import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bi-primer-design",
  title: "Primer Design and Restriction Mapping Tools",
  summary: "The rules for PCR primers and the programs that design primers and map restriction sites.",
  what: "A PCR primer is a short single-stranded DNA oligonucleotide that anneals to the template and gives the DNA polymerase a 3' end to extend; a PCR needs a forward primer that binds the antisense strand and a reverse primer that binds the sense strand, and the product between them is the amplicon. Primer design programs apply rules to get specific and efficient amplification. Length is 18 to 25 nucleotides; GC content is 40 to 60 percent; the melting temperature Tm is 55 to 65 degrees Celsius, with forward and reverse primers within 5 degrees of each other; the annealing temperature is usually about 5 degrees below Tm; the 3' end should have a GC clamp (one or two G or C in the last five bases, but not more than three); runs of four or more identical bases should be avoided; and the primer must not form hairpins (self-complementary regions), self-dimers or primer-dimers. A simple estimate of Tm is the Wallace rule Tm = 2(A+T) + 4(G+C) degrees Celsius for short primers, or Tm = 64.9 + 41 x (G+C - 16.4)/N for longer ones; nearest-neighbour thermodynamics, used by Primer3, is more accurate. Popular tools are Primer3, NCBI Primer-BLAST (which also checks specificity against a genome), OligoAnalyzer and Benchling. Restriction mapping predicts where restriction enzymes cut a DNA sequence. Each enzyme recognises a palindromic site, for example EcoRI G^AATTC (sticky ends), BamHI G^GATCC, HindIII A^AGCTT and SmaI CCC^GGG (blunt ends); an enzyme with a site of n bases cuts on average once every 4^n base pairs, so every 256 bp for a 4-cutter and every 4096 bp for a 6-cutter. Programs such as NEBcutter, Restriction Mapper, EMBOSS restrict and Benchling list enzymes, cut positions and fragment sizes, and show which enzymes cut once (useful for cloning) or not at all.",
  why: "A badly designed primer gives no product, wrong bands or primer-dimers, and a restriction map is needed to plan cloning and to check plasmids.",
  history: [
    {"year":"1970","event":"Hamilton Smith and Kent Wilcox isolate the first useful type II restriction enzyme, HindII; Arber, Nathans and Smith share the 1978 Nobel Prize."},
    {"year":"1985","event":"Saiki, Mullis and colleagues publish PCR; Kary Mullis receives the Nobel Prize in 1993."},
    {"year":"2000","event":"Rozen and Skaletsky release Primer3, still the core of many primer design tools."},
  ],
  now: "Primer-BLAST, Primer3 and Benchling design primers for PCR, qPCR, sequencing and cloning, while NEBcutter and similar tools map restriction sites in seconds.",
  how: [
    "Obtain the target sequence (for example from GenBank) and mark the region to amplify; choose an amplicon size such as 100 to 1000 bp (70 to 200 bp for qPCR).",
    "Enter the sequence in Primer3 or Primer-BLAST and set length 18 to 25, GC 40 to 60 percent, Tm 55 to 65 degrees Celsius and a 3' GC clamp.",
    "The program tests every candidate for hairpins, self-dimers and primer-dimers and, in Primer-BLAST, for other binding sites in the genome; choose the highest-ranking pair.",
    "Worked example: a 20-mer primer has 10 G or C and 10 A or T. GC = 10/20 = 50 percent. Wallace: Tm = 2 x 10 + 4 x 10 = 60 degrees Celsius. Formula for longer primers: 64.9 + 41 x (10 - 16.4)/20 = 51.8 degrees Celsius, the two estimates differ, so a tool using nearest-neighbour values is preferred; Ta is set about 5 degrees below Tm.",
    "For cloning, add a restriction site and 3 to 6 extra bases to the 5' end of each primer, because enzymes cut poorly at the very end of DNA; write the reverse primer as the reverse complement of the template end.",
    "Paste the sequence in NEBcutter to see cut positions. Worked example: a 5000 bp linear DNA cut at positions 1000 and 3500 gives fragments of 1000, 2500 and 1500 bp; a circular plasmid with 2 cuts gives 2 fragments. A 12 kb DNA is expected to have 12000/4096 = about 2.9 sites for a 6-cutter.",
  ],
  production: [
    {"title":"PCR and qPCR","text":"Primer pairs are designed for each gene to be amplified, cloned or measured."},
    {"title":"Cloning","text":"Restriction maps show the unique enzymes for inserting a gene into a vector and for checking the clone."},
    {"title":"Diagnostics","text":"Specific primers detect pathogens such as SARS-CoV-2 and mutations in genes."},
  ],
  keyPoints: [
    "Primer: 18 to 25 nt, GC 40 to 60 percent, Tm 55 to 65 degrees Celsius, forward and reverse Tm within 5 degrees, GC clamp at 3' end.",
    "Avoid hairpins, self-dimers, primer-dimers and runs of four or more identical bases; Ta is about 5 degrees below Tm.",
    "Wallace rule Tm = 2(A+T) + 4(G+C); longer primers Tm = 64.9 + 41 (G+C - 16.4)/N; Primer3 uses nearest-neighbour thermodynamics.",
    "Restriction sites are palindromes: EcoRI G^AATTC, BamHI G^GATCC, HindIII A^AGCTT; a site of n bases occurs every 4^n bp on average.",
    "Tools: Primer3, Primer-BLAST, OligoAnalyzer for primers; NEBcutter, Restriction Mapper, EMBOSS restrict for enzymes.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Template and amplicon", '#3B82F6', "Target region between two primers.", "Choose the start and end of the region.", "Amplicon of 100 to 1000 bp.", "Draw forward and reverse arrows."),
      node('n1', 50, 74, 220, 40, "Primer length and GC", '#EF4444', "Basic composition rules.", "Use 18 to 25 nt with 40 to 60 percent GC.", "20-mer with 10 G or C = 50 percent.", "Give both ranges."),
      node('n2', 50, 138, 220, 40, "Melting temperature", '#F59E0B', "Temperature where half the duplex melts.", "Wallace rule or nearest-neighbour method.", "20-mer with 10 G or C gives 60 degrees by Wallace rule.", "Ta about 5 degrees below Tm."),
      node('n3', 50, 202, 220, 40, "GC clamp and 3' end", '#10B981', "End where polymerase starts.", "Put 1 to 2 G or C in last five bases, not more than 3.", "Strong end gives good priming.", "Avoid a long run of G or C at the 3' end."),
      node('n4', 50, 266, 220, 40, "Secondary structures", '#8B5CF6', "Unwanted pairing.", "Check hairpins, self-dimers and primer-dimers.", "Primer3 gives a dimer score.", "Dimers use up primers."),
      node('n5', 50, 330, 220, 40, "Restriction mapping", '#3B82F6', "Predict enzyme cut sites.", "Find palindromic sites in the sequence with NEBcutter and list fragment sizes.", "EcoRI cuts G^AATTC.", "A 6-cutter cuts about every 4096 bp."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Template and amplicon", text: "Target region between two primers. Choose the start and end of the region.", highlight: ['n0'] },
      { title: "Primer length and GC", text: "Basic composition rules. Use 18 to 25 nt with 40 to 60 percent GC.", highlight: ['n1'] },
      { title: "Melting temperature", text: "Temperature where half the duplex melts. Wallace rule or nearest-neighbour method.", highlight: ['n2'] },
      { title: "GC clamp and 3' end", text: "End where polymerase starts. Put 1 to 2 G or C in last five bases, not more than 3.", highlight: ['n3'] },
      { title: "Secondary structures", text: "Unwanted pairing. Check hairpins, self-dimers and primer-dimers.", highlight: ['n4'] },
      { title: "Restriction mapping", text: "Predict enzyme cut sites. Find palindromic sites in the sequence with NEBcutter and list fragment sizes.", highlight: ['n5'] },
    ],
  },
};
