import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gp-genome-projects",
  title: "Genome Projects: Human, Microbial, Plant and the 1000 Genomes Project",
  summary: "Landmark genome projects, what each achieved and what they taught us.",
  what: "The first genome sequenced was the RNA phage MS2 (1976), then the DNA phage phiX174 (5386 bp, Sanger 1977). Bacteria followed: Haemophilus influenzae (1.83 Mb, 1995) was the first free-living organism sequenced by whole-genome shotgun, closely followed by Mycoplasma genitalium (about 580 kb), among the smallest known genomes of a free-living cell; M. tuberculosis H37Rv (4.4 Mb, 1998) became a drug-target resource. The yeast Saccharomyces cerevisiae (12 Mb, 16 chromosomes, 1996) was the first eukaryote, C. elegans (about 100 Mb, 1998) the first animal, and Arabidopsis thaliana (about 135 Mb, 2000) the first plant; Drosophila followed in 2000 and rice (about 430 Mb) in 2002 as the first crop, with maize and wheat later, showing that plant genomes are large and repeat-rich. The Human Genome Project (HGP) began in 1990 as an international effort led by the US NIH and DOE with the UK Wellcome Trust, sequencing clone by clone, while Celera Genomics under Craig Venter used whole-genome shotgun; draft sequences appeared in February 2001 (Nature and Science), the finished euchromatic sequence in April 2003, and gene estimates fell from 100000 to about 20000 to 25000. The first truly complete human genome (T2T-CHM13, 3.055 Gb) was reported in 2022 using long reads. The 1000 Genomes Project (launched 2008, final analysis in 2015) sequenced 2504 people from 26 populations and catalogued about 88 million variants, mostly rare, and the Human Microbiome Project (2007) and metagenomics extended sequencing to microbial communities. Newer initiatives include the Earth BioGenome Project (2018) and population projects such as the Genome India Project, which aim to sequence and understand variation in diverse populations. Principles shared by these projects include open and rapid data release (the Bermuda principles of 1996).",
  why: "These projects built the reference sequences, tools and data policies on which all of modern genomics depends.",
  history: [
    {"year":"1995","event":"H. influenzae becomes the first free-living organism with a complete genome sequence."},
    {"year":"2001","event":"Draft human genome sequences are published by the public consortium and by Celera."},
    {"year":"2008","event":"The 1000 Genomes Project is launched to catalogue human genetic variation."},
  ],
  now: "Sequencing costs have fallen so far that population-scale and species-wide projects (Earth BioGenome, national genome programmes) are routine.",
  how: [
    "Step 1: choose the organism, set goals, and decide the strategy (clone-by-clone or shotgun).",
    "Step 2: generate and assemble the sequence, then check the quality and close gaps.",
    "Step 3: annotate genes and release the data to public databases (GenBank, Ensembl).",
    "Step 4: use the reference for comparison; for 1000 Genomes, sequence many people at low depth and call variants against it.",
    "Worked example: the HGP ran from 1990 to 2003, so about 13 years; the draft came in 2001 after 11 years.",
  ],
  production: [
    {"title":"Medicine","text":"The human reference allows gene discovery for Mendelian diseases, cancer genomics and personalised medicine."},
    {"title":"Agriculture","text":"Rice, maize and wheat genomes speed breeding for yield, drought and disease resistance."},
    {"title":"Public health","text":"Microbial genomes give drug targets, vaccine antigens and outbreak tracking."},
  ],
  keyPoints: [
    "HGP: started 1990, draft 2001, finished 2003, about 3 Gb, about 20000 genes; T2T complete genome 2022.",
    "Firsts: phiX174 (1977, DNA virus), H. influenzae (1995, free-living bacterium), yeast (1996, eukaryote), C. elegans (1998, animal), Arabidopsis (2000, plant).",
    "Public HGP used clone-by-clone with BACs; Celera used whole-genome shotgun.",
    "1000 Genomes: 2504 people, 26 populations, about 88 million variants, to map human variation.",
    "Rice (about 430 Mb) was the first crop genome; Bermuda principles required rapid public release.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "1977 phiX174", '#3B82F6', "First DNA genome, 5386 bp, by Sanger.", "Dideoxy method.", "Overlapping genes found.", "Know it as the first genome."),
      node('n1', 50, 74, 220, 40, "1995 H. influenzae", '#EF4444', "First free-living organism, 1.83 Mb.", "Whole-genome shotgun.", "Also Mycoplasma genitalium in 1995.", "Say shotgun method."),
      node('n2', 50, 138, 220, 40, "1996 to 2000 eukaryotes", '#F59E0B', "Yeast, C. elegans, Drosophila, Arabidopsis.", "Clone-by-clone and shotgun.", "Firsts: eukaryote, animal, plant.", "List year with organism."),
      node('n3', 50, 202, 220, 40, "2001 and 2003 Human", '#10B981', "Draft then finished human genome.", "Public clone-by-clone and Celera shotgun.", "About 20000 genes.", "Quote 1990, 2001, 2003."),
      node('n4', 50, 266, 220, 40, "2008 to 2015 1000 Genomes", '#8B5CF6', "Catalogue of human variation.", "2504 people from 26 populations.", "About 88 million variants.", "Say aim is variation not a new reference."),
      node('n5', 50, 330, 220, 40, "2022 T2T genome", '#3B82F6', "First complete human genome.", "Long reads fill centromeres and repeats.", "3.055 Gb with no gaps.", "Contrast with 2003 finished version."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "1977 phiX174", text: "First DNA genome, 5386 bp, by Sanger. Dideoxy method.", highlight: ['n0'] },
      { title: "1995 H. influenzae", text: "First free-living organism, 1.83 Mb. Whole-genome shotgun.", highlight: ['n1'] },
      { title: "1996 to 2000 eukaryotes", text: "Yeast, C. elegans, Drosophila, Arabidopsis. Clone-by-clone and shotgun.", highlight: ['n2'] },
      { title: "2001 and 2003 Human", text: "Draft then finished human genome. Public clone-by-clone and Celera shotgun.", highlight: ['n3'] },
      { title: "2008 to 2015 1000 Genomes", text: "Catalogue of human variation. 2504 people from 26 populations.", highlight: ['n4'] },
      { title: "2022 T2T genome", text: "First complete human genome. Long reads fill centromeres and repeats.", highlight: ['n5'] },
    ],
  },
};
