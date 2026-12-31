import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gp-metagenomics-agri",
  title: "Agricultural and Microbial Genomics, Metagenomics",
  summary: "Using genomes of crops, livestock and microbes, and sequencing whole microbial communities without culturing them.",
  what: "Agricultural genomics applies sequencing to crops and livestock to find genes for yield, quality, stress tolerance and disease resistance. Reference genomes exist for Arabidopsis (the first plant genome, about 135 Mb, 2000) and rice (about 430 Mb), and pan-genomes now capture the variation across many lines of one species. Markers found by genome-wide association help marker-assisted selection, and genomic selection predicts breeding value from thousands of SNPs, which is widely used in dairy cattle. Microbial genomics sequences bacteria, viruses and fungi; Haemophilus influenzae in 1995 was the first free-living organism sequenced. Pathogen genomes are used to trace outbreaks, detect antibiotic resistance genes and design vaccines. Most microbes cannot be grown in the lab, so metagenomics sequences DNA taken directly from an environment such as soil, sea water, rumen or the human gut. Two approaches are used. Amplicon sequencing of the 16S rRNA gene (bacteria and archaea) or ITS (fungi) tells who is present. Shotgun metagenomics sequences all DNA and tells who is present and what genes they carry, and the reads can be assembled into contigs and grouped by binning into metagenome-assembled genomes. Function-based metagenomics clones environmental DNA into a host and screens for activities such as new enzymes or antibiotics. The 16S gene has conserved regions for primers and variable regions (V1 to V9) for identification, and reads are clustered into OTUs or exact sequence variants (ASVs).",
  why: "It helps breed better crops and animals, track infectious disease and reach the large majority of microbes and their useful genes that culture cannot reach.",
  history: [
    {"year":"1995","event":"Haemophilus influenzae becomes the first free-living organism with a fully sequenced genome."},
    {"year":"1998","event":"Handelsman and colleagues use the word metagenome for the genes of soil microbes."},
    {"year":"2004","event":"Venter and colleagues sequence Sargasso Sea water and find a huge number of new genes."},
  ],
  now: "Soil, rumen, gut and wastewater metagenomes are used to improve crops, livestock feed efficiency and human health, and nanopore sequencers allow field outbreak tracking.",
  how: [
    "Collect the sample (soil, water, stool) and store it cold or in a stabiliser.",
    "Extract total DNA, then either amplify 16S rRNA (or ITS) with universal primers or prepare a shotgun library.",
    "Sequence on Illumina, or on long-read machines for better assembly, then trim and quality filter the reads.",
    "For amplicons, cluster into OTUs or ASVs and assign taxonomy against a reference such as SILVA or Greengenes; for shotgun, assemble, bin and annotate genes.",
    "Compare diversity between samples (alpha diversity inside a sample, beta diversity between samples) and link genes to function.",
    "Validate by culture, qPCR or experiments, for example screening a metagenomic clone for a new enzyme.",
  ],
  production: [
    {"title":"Crop improvement","text":"Genomic markers speed breeding for rice varieties tolerant to submergence, and soil microbiome studies find microbes that help plants take up nutrients."},
    {"title":"Livestock breeding","text":"Genomic selection picks young cattle with high milk breeding value without waiting for progeny tests, and rumen metagenomes guide feed efficiency."},
    {"title":"Public health and discovery","text":"Pathogen genomes trace outbreaks and resistance genes; metagenomes of soil, gut and extreme habitats give new enzymes and antibiotics."},
  ],
  keyPoints: [
    "Amplicon sequencing (16S rRNA, ITS) shows who is present; shotgun metagenomics shows who and what they can do.",
    "Metagenomics avoids culture because most microbes cannot be grown in the lab.",
    "16S has conserved regions for primers and variable regions (V1 to V9) for identification; reads are grouped into OTUs or ASVs.",
    "Alpha diversity is within one sample; beta diversity compares samples.",
    "Genomic selection uses many SNPs to predict breeding value; H. influenzae (1995) was the first free-living genome.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Sample", '#3B82F6', "Soil, water or gut content.", "Collect and freeze.", "Rumen fluid.", "Start of the workflow."),
      node('n1', 50, 74, 220, 40, "DNA extraction", '#EF4444', "Total community DNA.", "Lyse all cells.", "Soil DNA kit.", "Bias if lysis is poor."),
      node('n2', 50, 138, 220, 40, "Library and sequencing", '#F59E0B', "Amplicon or shotgun.", "PCR 16S or fragment DNA.", "Illumina or nanopore.", "Choose by question."),
      node('n3', 50, 202, 220, 40, "Quality control", '#10B981', "Remove poor reads.", "Trim adapters and filter.", "Remove host DNA.", "Needed before analysis."),
      node('n4', 50, 266, 220, 40, "Taxonomy and assembly", '#8B5CF6', "Who is there.", "OTUs or ASVs, or assembly and binning.", "SILVA reference.", "Name the databases."),
      node('n5', 50, 330, 220, 40, "Function and use", '#3B82F6', "What genes they carry.", "Annotate and screen.", "New enzyme or resistance gene.", "Link to application."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Sample", text: "Soil, water or gut content. Collect and freeze.", highlight: ['n0'] },
      { title: "DNA extraction", text: "Total community DNA. Lyse all cells.", highlight: ['n1'] },
      { title: "Library and sequencing", text: "Amplicon or shotgun. PCR 16S or fragment DNA.", highlight: ['n2'] },
      { title: "Quality control", text: "Remove poor reads. Trim adapters and filter.", highlight: ['n3'] },
      { title: "Taxonomy and assembly", text: "Who is there. OTUs or ASVs, or assembly and binning.", highlight: ['n4'] },
      { title: "Function and use", text: "What genes they carry. Annotate and screen.", highlight: ['n5'] },
    ],
  },
};
