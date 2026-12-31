import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gp-multi-omics",
  title: "Metabolomics, Interactomics and Multi-omics",
  summary: "Reading the metabolome and the interactome, and joining all omics layers into one picture.",
  what: "The metabolome is the full set of small molecules (sugars, amino acids, lipids, organic acids, nucleotides) present in a cell, tissue or fluid at one moment. Metabolomics measures them using NMR spectroscopy or mass spectrometry, usually coupled to gas or liquid chromatography. Targeted metabolomics measures a chosen list of compounds accurately, while untargeted metabolomics scans everything it can detect. Because metabolites are the end products of gene and protein activity, they are the layer closest to the phenotype. Fluxomics goes one step further and measures the rate of reactions, often with 13C-labelled substrates. Interactomics maps the interactome, the complete set of molecular interactions in a cell, mainly protein-protein interactions found by yeast two-hybrid screens or affinity purification followed by mass spectrometry, and stored in databases such as BioGRID, IntAct and STRING. Multi-omics combines the layers genome (DNA variants), epigenome (methylation, histone marks), transcriptome (RNA), proteome (proteins), metabolome and phenome. Each layer is measured on the same samples and then integrated by statistics, correlation or machine learning. The layers do not match one to one: mRNA level predicts protein level only partly, because of translation rate, protein half-life and modification, which is exactly why several layers are needed together.",
  why: "No single layer explains a disease or a trait, so combining layers finds causes and biomarkers that one layer would miss.",
  history: [
    {"year":"1989","event":"Fields and Song publish the yeast two-hybrid system for detecting protein-protein interactions."},
    {"year":"1998","event":"The term metabolome is introduced by Oliver and colleagues."},
    {"year":"1999","event":"Nicholson, Lindon and Holmes define metabonomics using NMR of body fluids."},
  ],
  now: "Large studies now measure genome, RNA, proteins and metabolites together on thousands of patients, including single-cell multi-omics.",
  how: [
    "Collect matched samples (blood, tissue or urine) and quench metabolism quickly so metabolite levels do not change.",
    "Extract metabolites and run NMR or LC-MS or GC-MS; identify peaks by comparing mass or chemical shift with a reference library such as HMDB.",
    "Map interactions by yeast two-hybrid or by pulling down a bait protein and identifying its partners by mass spectrometry.",
    "Normalise each omics data set and remove batch effects so the layers can be compared.",
    "Integrate the layers by early integration (join all data in one table), intermediate integration (shared latent factors) or late integration (analyse each layer, then combine results).",
    "Interpret the result as pathways or networks and validate the key finding in a new cohort or experiment.",
  ],
  production: [
    {"title":"Disease biomarkers","text":"Blood or urine metabolite patterns separate patients from healthy people, as in diabetes, where branched-chain amino acids rise, and in inborn errors of metabolism screened from a dried blood spot."},
    {"title":"Drug and toxicity studies","text":"Metabolomics shows how a drug changes metabolic pathways and warns of liver or kidney damage early."},
    {"title":"Cancer subtyping","text":"Joining DNA mutations, RNA and protein data splits one tumour type into subtypes with different outcomes and drug responses."},
  ],
  keyPoints: [
    "Omics flow of information: genome, epigenome, transcriptome, proteome, metabolome, phenome; the metabolome is closest to the phenotype.",
    "Metabolomics uses NMR (non-destructive, quantitative, less sensitive) or MS (very sensitive, destructive); targeted measures a known list and untargeted scans all.",
    "The interactome is mapped by yeast two-hybrid (binary, in the nucleus of yeast) and affinity purification MS (complexes).",
    "mRNA and protein levels correlate only moderately, so one omics layer cannot replace another.",
    "Integration can be early, intermediate or late; batch correction and normalisation come first.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Genome", '#3B82F6', "DNA sequence and variants.", "Sequencing or genotyping.", "SNP in a drug gene.", "Static: same in all cells."),
      node('n1', 170, 20, 130, 60, "Epigenome", '#EF4444', "Methylation and histone marks.", "Bisulfite sequencing, ChIP-seq.", "Silenced promoter.", "Changes with age and diet."),
      node('n2', 20, 110, 130, 60, "Transcriptome", '#F59E0B', "All RNA made.", "RNA-seq.", "Up-regulated oncogene.", "Changes by the minute."),
      node('n3', 170, 110, 130, 60, "Proteome", '#10B981', "All proteins and modifications.", "LC-MS/MS.", "Phosphorylated kinase.", "Closer to function than RNA."),
      node('n4', 20, 200, 130, 60, "Metabolome", '#8B5CF6', "Small molecules.", "NMR or MS.", "Glucose, lactate.", "Closest to phenotype."),
      node('n5', 170, 200, 130, 60, "Interactome", '#3B82F6', "Who binds whom.", "Two-hybrid, AP-MS.", "Protein complex.", "Shown as a network."),
    ],
    edges: [],
    steps: [
      { title: "Genome", text: "DNA sequence and variants. Sequencing or genotyping.", highlight: ['n0'] },
      { title: "Epigenome", text: "Methylation and histone marks. Bisulfite sequencing, ChIP-seq.", highlight: ['n1'] },
      { title: "Transcriptome", text: "All RNA made. RNA-seq.", highlight: ['n2'] },
      { title: "Proteome", text: "All proteins and modifications. LC-MS/MS.", highlight: ['n3'] },
      { title: "Metabolome", text: "Small molecules. NMR or MS.", highlight: ['n4'] },
      { title: "Interactome", text: "Who binds whom. Two-hybrid, AP-MS.", highlight: ['n5'] },
    ],
  },
};
