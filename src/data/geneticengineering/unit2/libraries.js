import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gx-libraries",
  title: "Genomic and cDNA Libraries",
  summary: "Collections of clones that together hold a genome or the expressed genes.",
  what: "A gene library is a collection of clones that together carry all the DNA fragments of a source. A genomic library is made from total chromosomal DNA that is partly digested (for example with Sau3A) so that overlapping fragments are made, then ligated into a vector and packaged or transformed. It contains introns, promoters and non-coding regions, and every cell type gives the same library. A cDNA library is made from mRNA, so it holds only genes that were expressed in that tissue at that time and contains no introns. To make it, mRNA with a poly-A tail is pulled out with oligo-dT, reverse transcriptase makes the first strand, RNase H and DNA polymerase I (or the Gubler and Hoffman method) make the second strand, and linkers or adaptors allow cloning. Vector choice depends on insert size: lambda replacement vectors take about 15 to 23 kb, cosmids about 35 to 45 kb, and BACs about 100 to 300 kb. A library should be big enough to hold a gene with a stated probability P. If f is the fraction of the genome in one clone (insert size divided by genome size), then N = ln(1 - P) / ln(1 - f). For a 4.6 Mb bacterial genome with 20 kb inserts and P = 0.99, f = 0.0043 so N is about 1,060 clones; for the human genome (about 3.2 x 10^9 bp) with 20 kb inserts, f = 6.25 x 10^-6 and N is about 740,000.",
  why: "Libraries are the starting point for finding a particular gene without knowing where it lies.",
  history: [
    {"year":"1976","event":"Clarke and Carbon make a pioneering E. coli genomic library (the Clarke-Carbon bank)."},
    {"year":"1978","event":"Maniatis and co-workers build one of the first complete eukaryotic genomic libraries (rabbit)."},
    {"year":"1982","event":"Okayama and Berg develop an efficient method for full-length cDNA cloning."},
  ],
  now: "BAC and YAC libraries supported the genome projects, and cDNA libraries still help find expressed genes.",
  how: [
    "Genomic library: isolate high molecular weight DNA, partially digest it to about 15 to 20 kb pieces, size select, and ligate into lambda or cosmid arms.",
    "Package the ligated DNA in vitro into phage heads and infect E. coli, or transform for plasmid and BAC vectors.",
    "cDNA library: extract mRNA, bind its poly-A tail to oligo-dT, and make first-strand cDNA with reverse transcriptase.",
    "Make the second strand with RNase H and DNA polymerase I, add linkers, cut and ligate into the vector.",
    "Work out library size with N = ln(1 - P) / ln(1 - f). Example: P = 0.99 and f = 0.0043 give N = ln(0.01) / ln(0.9957), which is -4.605 / -0.00431 = about 1,060 clones.",
    "Amplify, store and screen the library for the clone wanted.",
  ],
  production: [
    {"title":"Gene isolation","text":"A gene is found by screening a library with a probe."},
    {"title":"Expression studies","text":"A cDNA library shows which genes are active in a tissue."},
    {"title":"Genome projects","text":"Large insert BAC libraries were used to map and sequence genomes."},
  ],
  keyPoints: [
    "Genomic library has introns and regulatory DNA; cDNA library does not.",
    "cDNA depends on tissue and stage; genomic DNA does not.",
    "N = ln(1 - P) / ln(1 - f), with f = insert size / genome size.",
    "Partial digestion is used so that fragments overlap and genes are not cut in the middle.",
    "Reverse transcriptase makes DNA from RNA; oligo-dT binds the poly-A tail.",
  ],
  diagram: {
    width: 320,
    height: 200,
    nodes: [
      node('n0', 20, 20, 130, 60, "Genomic library", '#3B82F6', "Total DNA fragments.", "Partial digest and clone.", "Introns included.", "Same in all tissues."),
      node('n1', 170, 20, 130, 60, "cDNA library", '#EF4444', "Copies of mRNA.", "Reverse transcription.", "No introns.", "Tissue specific."),
      node('n2', 20, 110, 130, 60, "Vector size", '#F59E0B', "Insert limits.", "Choose by genome size.", "Cosmid 35 to 45 kb.", "BAC 100 to 300 kb."),
      node('n3', 170, 110, 130, 60, "Library size", '#10B981', "Clones needed.", "N = ln(1-P)/ln(1-f).", "About 1,060 for E. coli.", "Know the symbols."),
    ],
    edges: [],
    steps: [
      { title: "Genomic library", text: "Total DNA fragments. Partial digest and clone.", highlight: ['n0'] },
      { title: "cDNA library", text: "Copies of mRNA. Reverse transcription.", highlight: ['n1'] },
      { title: "Vector size", text: "Insert limits. Choose by genome size.", highlight: ['n2'] },
      { title: "Library size", text: "Clones needed. N = ln(1-P)/ln(1-f).", highlight: ['n3'] },
    ],
  },
};
