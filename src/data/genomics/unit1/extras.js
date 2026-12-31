// Study tips and mnemonics for Unit 1.
export default {
  'gp-genome-organization': {
    tips: [
      "Draw three circles and a long bar: bacterium, mitochondrion, chloroplast, and a human bar with 1.5 percent shaded for exons.",
      "Learn numbers in sets: E. coli 4.6 Mb, yeast 12 Mb, C. elegans 100 Mb, Arabidopsis 135 Mb, human 3.1 Gb.",
      "For repeats make a two-branch tree: tandem (satellite, mini, micro) and interspersed (LINE, SINE).",
    ],
    mnemonics: [
      {"text":"SLIM: Satellite, LINE, Interspersed, Microsatellite","meaning":"Quick list of repeat types to name in the answer."},
    ],
  },
  'gp-genome-mapping': {
    tips: [
      "Draw one chromosome with three rows: bands and a FISH spot, a cM scale of markers, and overlapping BAC clones with STS dots.",
      "Compare maps in a table: unit (cM or bp), method, resolution.",
      "Always give the unit: genetic map in cM, physical map in bp.",
    ],
    mnemonics: [
      {"text":"GPS: Genetic = cM, Physical = bp, STS = landmark","meaning":"Three words to separate map types."},
    ],
  },
  'gp-sequencing-strategies': {
    tips: [
      "Draw four small panels: Sanger gel ladder, BAC tiling, random shotgun reads, flow-cell clusters.",
      "Make a table with read length, accuracy, cost and best use for Sanger, Illumina and long reads.",
      "Link each platform to its trick: ddNTP, bridge, H+, waveguide, pore.",
    ],
    mnemonics: [
      {"text":"Sanger stops, Illumina bridges, Nanopore threads","meaning":"One word per technology to recall the principle."},
    ],
  },
  'gp-assembly-annotation': {
    tips: [
      "Draw reads as stacked bars above a long contig, then a scaffold with a gap and a gene track below.",
      "Practise the N50 sum with three different lists until the sort-add-compare steps are automatic.",
      "Learn coverage with one easy case: 100 bp x 10 million reads on a 100 Mb genome is 10x.",
    ],
    mnemonics: [
      {"text":"SORT, ADD, HALF: N50 steps","meaning":"Sort contigs largest first, add up, stop at half the total."},
    ],
  },
  'gp-genome-projects': {
    tips: [
      "Draw a timeline axis and place 1977, 1995, 1996, 2001, 2003, 2008, 2022 with one organism each.",
      "Make a table of first genomes: virus, free-living bacterium, eukaryote, animal, plant, crop.",
      "Link each project with its method: public equals clone-by-clone, Celera equals shotgun.",
    ],
    mnemonics: [
      {"text":"PHYSH: phiX, Haemophilus, Yeast, Sapiens, Hundred-Thousand","meaning":"Order of landmark genomes from 1977 to 2008."},
    ],
  },
};
