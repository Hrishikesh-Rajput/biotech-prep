import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gx-sequencing",
  title: "DNA Sequencing",
  summary: "Reading the order of bases, from Sanger to next-generation methods.",
  what: "DNA sequencing finds the exact order of A, T, G and C in a DNA molecule. The classical Sanger method (chain termination) copies the template with DNA polymerase, a primer, the four normal dNTPs and a small amount of dideoxynucleotides (ddNTPs). A ddNTP has no 3-OH group, so when it is added the chain cannot grow. This gives a set of fragments each ending at one base. Separating them by size shows the sequence. In automated sequencing each ddNTP carries a different fluorescent dye, so one reaction is run in a capillary and a laser reads the colours; reads are about 700 to 1000 bases. Next-generation sequencing (NGS) reads millions of short fragments at the same time. Illumina uses sequencing by synthesis: DNA clusters are made on a flow cell by bridge amplification, and reversible terminator nucleotides with dyes are added one base per cycle and imaged. Third-generation methods read single long molecules: PacBio SMRT detects light flashes of dye nucleotides in tiny wells, and Oxford Nanopore passes DNA through a protein pore and reads the change in current. Coverage (depth) tells how many times each base is read on average: Coverage = (L x N) / G, where L is read length in bases, N is number of reads and G is genome size in bases.",
  why: "Sequencing is the basis of genome projects, mutation detection, checking clones and molecular diagnosis.",
  history: [
    {"year":"1977","event":"Frederick Sanger publishes the chain termination method (Nobel Prize 1980)."},
    {"year":"1986","event":"Leroy Hood's group and Applied Biosystems introduce fluorescent automated sequencing."},
    {"year":"2003","event":"The Human Genome Project is completed."},
  ],
  now: "NGS makes a human genome sequence possible in about a day for a few hundred dollars, and long-read methods fill gaps in genomes.",
  how: [
    "Sanger: mix single-strand template, primer, DNA polymerase, the four dNTPs and a small amount of fluorescent ddNTPs.",
    "Polymerase extends the primer until a ddNTP is added by chance, which stops the chain; many fragments of every length are made.",
    "Separate the fragments by size in a capillary; the laser reads the dye at each fragment end, shortest first, giving the new strand 5 prime to 3 prime.",
    "Illumina: fragment the DNA, add adapters, form clusters on the flow cell by bridge amplification, then add labelled reversible terminators, image one base per cluster each cycle, remove the dye and the block, and repeat.",
    "Long reads: PacBio watches one polymerase molecule in a well; nanopore reads current changes as a single strand passes a pore. Reads can reach tens of kilobases or more.",
    "Coverage example: E. coli genome G = 4.6 million bases. With 1 million reads of 150 bases, coverage = (150 x 1,000,000) / 4,600,000 = about 33 times. For a human genome of 3 x 10 to the 9 bases at 30 times coverage with 150 base reads you need N = (30 x 3 x 10 to the 9) / 150 = 600 million reads.",
  ],
  production: [
    {"title":"Genome projects","text":"Reads are assembled by computer into whole genomes."},
    {"title":"Clone checking","text":"A Sanger run confirms the insert and its junctions with the vector."},
    {"title":"Medicine","text":"Exome and tumour sequencing finds disease mutations and guides treatment."},
  ],
  keyPoints: [
    "ddNTP lacks the 3-OH group so it stops chain elongation.",
    "Sanger reads up to about 1000 bases; Illumina reads are short (50 to 300 bases) but very many and accurate.",
    "PacBio and nanopore give long reads, useful for repeats and structural variants.",
    "Coverage = L x N / G (read length times reads divided by genome size).",
    "The last base of each fragment shows the dye, and the order of fragment sizes gives the sequence.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Sanger chain stop", '#3B82F6', "ddNTP stops growth.", "Polymerase, primer, dNTP and ddNTP.", "Clone insert check.", "ddNTP has no 3-OH."),
      node('n1', 170, 20, 130, 60, "Automated capillary", '#EF4444', "Dyes on ddNTPs.", "Laser reads the colour in a capillary.", "Gold standard for short targets.", "One reaction, four colours."),
      node('n2', 20, 110, 130, 60, "Illumina SBS", '#F59E0B', "Short reads in millions.", "Bridge clusters; reversible terminators.", "Whole genomes and RNA-seq.", "One base per cycle."),
      node('n3', 170, 110, 130, 60, "PacBio SMRT", '#10B981', "Long single-molecule reads.", "Light flash from each added base.", "Complete bacterial genomes.", "Reads over 10 kb."),
      node('n4', 20, 200, 130, 60, "Nanopore", '#8B5CF6', "Current change in a pore.", "DNA threads through a protein pore.", "Portable field sequencing.", "Very long reads."),
      node('n5', 170, 200, 130, 60, "Coverage", '#3B82F6', "Average times a base is read.", "L x N divided by G.", "150 bases x 1 million reads on 4.6 Mb gives 33x.", "Use the same units."),
    ],
    edges: [],
    steps: [
      { title: "Sanger chain stop", text: "ddNTP stops growth. Polymerase, primer, dNTP and ddNTP.", highlight: ['n0'] },
      { title: "Automated capillary", text: "Dyes on ddNTPs. Laser reads the colour in a capillary.", highlight: ['n1'] },
      { title: "Illumina SBS", text: "Short reads in millions. Bridge clusters; reversible terminators.", highlight: ['n2'] },
      { title: "PacBio SMRT", text: "Long single-molecule reads. Light flash from each added base.", highlight: ['n3'] },
      { title: "Nanopore", text: "Current change in a pore. DNA threads through a protein pore.", highlight: ['n4'] },
      { title: "Coverage", text: "Average times a base is read. L x N divided by G.", highlight: ['n5'] },
    ],
  },
};
