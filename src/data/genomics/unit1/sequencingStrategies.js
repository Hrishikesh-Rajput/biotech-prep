import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gp-sequencing-strategies",
  title: "Sequencing Strategies: Sanger, Clone-by-Clone, Shotgun and NGS",
  summary: "How DNA is read and how whole genomes are sequenced, from chain termination to massively parallel and long-read platforms.",
  what: "Sanger sequencing (1977) copies a template with DNA polymerase and a mix of normal dNTPs and a few dideoxynucleotides (ddNTPs) that lack the 3 prime OH group, so a chain stops whenever a ddNTP is added; with four fluorescent dyes the fragments are separated by size in a capillary and read as a chromatogram, giving reads of about 800 to 1000 bp at over 99.9 percent accuracy (Maxam-Gilbert chemical sequencing appeared the same year but was dropped). Because a read is short, a genome must be broken up. In the clone-by-clone (hierarchical shotgun) strategy used by the public Human Genome Project, genomic DNA is cut into large pieces of 100 to 200 kb cloned in BACs, the clones are placed in order on a physical map, and each clone is then shotgun sequenced and assembled separately; this is slow but gives a map and handles repeats well. In whole-genome shotgun (WGS), used first for Haemophilus influenzae (1995) and by Celera for the human genome, the whole genome is sheared at random, cloned into small plasmids, sequenced from both ends (paired reads) and assembled by computer; it is faster and cheaper but repeats confuse assembly. Next-generation sequencing (NGS, from 2005) sequences millions of fragments in parallel: 454 used pyrosequencing, Illumina uses bridge amplification of clusters on a flow cell and sequencing by synthesis with reversible fluorescent terminators (reads 50 to 300 bp, very accurate, cheap), and Ion Torrent detects the H+ released on each base addition. Third-generation (long-read, single-molecule) platforms need no amplification: PacBio SMRT watches polymerase add fluorescent nucleotides in zero-mode waveguides (HiFi reads of about 15 to 20 kb at high accuracy) and Oxford Nanopore measures changes in ionic current as one DNA strand passes through a protein nanopore (reads from a few kb to over 100 kb). Short reads give accuracy and depth; long reads span repeats, so the two are often combined.",
  why: "The strategy decides cost, speed, accuracy and how well repeats and structural variants can be resolved.",
  history: [
    {"year":"1977","event":"Sanger, Nicklen and Coulson publish chain-termination sequencing; the phage phiX174 genome is read the same year."},
    {"year":"1995","event":"Fleischmann, Venter and colleagues sequence H. influenzae by whole-genome shotgun."},
    {"year":"2005","event":"Margulies and colleagues introduce 454 pyrosequencing, the first commercial next-generation platform."},
  ],
  now: "Illumina short reads, PacBio HiFi and Nanopore long reads are used together, and a human genome can now be sequenced for roughly one thousand dollars or less, against about 2.7 billion dollars for the first one.",
  how: [
    "Sanger: template, primer, polymerase, dNTPs plus labelled ddNTPs give fragments ending at every base; capillary electrophoresis reads the last base in size order.",
    "Clone-by-clone: cut genome into BAC clones, map and order them, pick a minimal tiling path, shotgun each BAC, assemble each, then join.",
    "Whole-genome shotgun: shear the genome, size-select, sequence both ends of fragments, then assemble all reads with a computer.",
    "Illumina NGS: fragment and add adapters, bind to flow cell, bridge-amplify into clusters, add one labelled reversible terminator base per cycle, image, remove label and repeat.",
    "Long reads: PacBio reads a single polymerase in a waveguide; Nanopore reads current changes as the strand passes the pore, so no amplification is needed.",
  ],
  production: [
    {"title":"Genome projects","text":"Clone-by-clone gave the public human genome, and WGS plus NGS sequenced thousands of microbes, plants and animals."},
    {"title":"Clinical sequencing","text":"Exome and genome sequencing of patients finds disease variants, and tumour sequencing guides therapy."},
    {"title":"Field sequencing","text":"Portable nanopore devices sequence viral outbreaks such as Ebola and Zika close to the patient."},
  ],
  keyPoints: [
    "Sanger uses ddNTPs without 3 prime OH to terminate chains; reads 800 to 1000 bp; Sanger also used to confirm variants.",
    "Clone-by-clone: map BAC clones first then sequence each (public HGP); WGS: random shear and assemble by computer (Celera, H. influenzae).",
    "Illumina: bridge amplification and reversible terminators (sequencing by synthesis); Ion Torrent detects H+; 454 used pyrosequencing.",
    "Third generation reads single molecules without PCR: PacBio SMRT (fluorescence) and Nanopore (ionic current), long reads over 10 kb.",
    "Short reads are accurate and cheap but struggle with repeats; long reads span repeats but have been more error-prone.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Sanger", '#3B82F6', "Chain termination with ddNTPs.", "Fluorescent ddNTPs, capillary gel, base by base.", "1977; reads 800 to 1000 bp.", "Say ddNTP lacks 3 prime OH."),
      node('n1', 170, 20, 130, 60, "Clone-by-clone", '#EF4444', "Map BACs first, then sequence each.", "100 to 200 kb clones, tiling path, local shotgun.", "Public Human Genome Project.", "Slow but orderly; repeats easier."),
      node('n2', 20, 110, 130, 60, "Whole-genome shotgun", '#F59E0B', "Random shear, sequence, assemble all together.", "Paired ends help ordering.", "H. influenzae 1995; Celera human.", "Fast and cheap; repeats confuse."),
      node('n3', 170, 110, 130, 60, "Illumina NGS", '#10B981', "Millions of short reads in parallel.", "Bridge amplification, reversible terminators.", "50 to 300 bp reads, very accurate.", "Mention flow cell and clusters."),
      node('n4', 20, 200, 130, 60, "Long reads", '#8B5CF6', "Single molecule reads of 10 kb or more.", "PacBio waveguide; Nanopore current.", "Complete human genome 2022.", "Great for repeats and structural variants."),
    ],
    edges: [],
    steps: [
      { title: "Sanger", text: "Chain termination with ddNTPs. Fluorescent ddNTPs, capillary gel, base by base.", highlight: ['n0'] },
      { title: "Clone-by-clone", text: "Map BACs first, then sequence each. 100 to 200 kb clones, tiling path, local shotgun.", highlight: ['n1'] },
      { title: "Whole-genome shotgun", text: "Random shear, sequence, assemble all together. Paired ends help ordering.", highlight: ['n2'] },
      { title: "Illumina NGS", text: "Millions of short reads in parallel. Bridge amplification, reversible terminators.", highlight: ['n3'] },
      { title: "Long reads", text: "Single molecule reads of 10 kb or more. PacBio waveguide; Nanopore current.", highlight: ['n4'] },
    ],
  },
};
