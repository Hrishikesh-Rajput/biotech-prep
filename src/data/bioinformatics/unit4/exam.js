// Unit 4 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'bi-u4-exam',
  title: 'Exam: Unit 4',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"Conserved gene order between related genomes is called","options":["synteny","paralogy","polymorphism","penetrance"],"answer":0,"why":"Synteny means shared gene order."},
      {"q":"Genes in different species that arose from a common ancestral gene by speciation are","options":["paralogs","pseudogenes","analogs","orthologs"],"answer":3,"why":"Paralogs arise by duplication."},
      {"q":"Which file format lists gene features with start, end and strand?","options":["FASTQ","PDB","GFF3","SBML"],"answer":2,"why":"GFF3 and GTF are annotation formats."},
      {"q":"BUSCO is used to assess","options":["protein folding energy","completeness of a genome or annotation","primer melting point","network hubs"],"answer":1,"why":"It searches for conserved single-copy orthologs."},
      {"q":"In docking, the scoring function","options":["ranks poses by estimated binding energy","generates the ligand","builds the receptor","sequences the target"],"answer":0,"why":"The search algorithm makes poses."},
      {"q":"A more negative docking score in kcal per mol indicates","options":["weaker binding","no binding","a toxic compound","tighter predicted binding"],"answer":3,"why":"Lower energy means better binding."},
      {"q":"Lipinski rule of five states molecular weight should be below","options":["50","1500","500","5000"],"answer":2,"why":"Also logP below 5, donors 5 or fewer, acceptors 10 or fewer."},
      {"q":"A pharmacophore is","options":["a type of microarray","the 3D arrangement of features needed for activity","a metabolic matrix","a sequence motif database"],"answer":1,"why":"It is used in ligand-based design."},
      {"q":"Fold change for control 50 and treated 200 expressed as log2 is","options":["2","4","0.25","-2"],"answer":0,"why":"200/50 = 4 and log2(4) = 2."},
      {"q":"Multiple testing of 20000 genes at alpha 0.05 gives a Bonferroni threshold of","options":["0.05","1 x 10^-2","4 x 10^-4","2.5 x 10^-6"],"answer":3,"why":"0.05 / 20000."},
      {"q":"In a heat map of expression, each column usually represents","options":["a gene","a pathway","a sample","a primer"],"answer":2,"why":"Rows are genes."},
      {"q":"A node with a very large number of links in a network is a","options":["motif","hub","module","leaf"],"answer":1,"why":"Hubs are often essential."},
      {"q":"Flux balance analysis assumes steady state, written as","options":["S v = 0","S + v = 1","v = S squared","S / v = 100"],"answer":0,"why":"S is the stoichiometric matrix and v the fluxes."},
      {"q":"The standard format to exchange systems biology models is","options":["FASTA","GFF3","BLAST","SBML"],"answer":3,"why":"Systems Biology Markup Language."},
      {"q":"A Type I error is","options":["a false negative","a missing value","a false positive","a normalisation step"],"answer":2,"why":"Rejecting a true null hypothesis."},
    ],
    theory: [
      {"marks":2,"q":"What is synteny?","points":["conserved gene order between genomes","found by whole genome alignment","helps find orthologs"],"more":{"what":"Order of genes along chromosomes shared by species.","where":"Genomes of related organisms.","how":"Aligned with MUMmer or Mauve.","real":"Transfer of gene function between species."}},
      {"marks":5,"q":"Describe the steps of a genome annotation pipeline.","points":["repeat masking","gene prediction ab initio and evidence based","functional annotation by BLAST HMMER GO","GFF3 output","comparative genomics synteny orthologs","BUSCO check"],"more":{"what":"Marking genes and their function in a sequenced genome.","where":"Prokaryote and eukaryote genome projects.","how":"Mask, predict, annotate, compare, check.","real":"Rapid annotation of a new pathogen genome."}},
      {"marks":5,"q":"Explain the workflow of molecular docking and virtual screening.","points":["prepare receptor from PDB","prepare ligand","define grid box","search algorithm and scoring function","analyse poses and RMSD below 2 angstrom","filter by Lipinski and ADMET","test hits in lab"],"more":{"what":"Predicting ligand pose and binding energy in a protein site.","where":"Structure-based drug design.","how":"Docking programs such as AutoDock Vina.","real":"Lead discovery for HIV protease and other targets."}},
      {"marks":5,"q":"Describe analysis of microarray or RNA-seq data from raw data to heat map.","points":["quality control","normalisation","fold change","test and FDR correction","volcano plot","hierarchical clustering","heat map","GO enrichment","GEO data"],"more":{"what":"Finding differentially expressed genes.","where":"Transcriptome studies.","how":"Stepwise pipeline using limma or DESeq2.","real":"Cancer subtyping and biomarker discovery."}},
      {"marks":10,"q":"Explain network analysis and flux balance analysis in systems biology.","points":["nodes and edges","degree and hubs","scale-free","motifs","KEGG Reactome STRING Cytoscape","stoichiometric matrix S","steady state S v = 0","objective biomass","linear programming","gene knockout simulation","SBML"],"more":{"what":"Studying the cell as a connected system.","where":"Protein, regulatory and metabolic networks.","how":"Build network, measure it, model metabolism with FBA.","real":"Metabolic engineering and drug target discovery."}},
      {"marks":10,"q":"Discuss the role of programming, statistics and ethics in bioinformatics.","points":["Python Biopython SeqIO","R Bioconductor","script flow input process output","null hypothesis p-value alpha 0.05","Type I and II errors","Bonferroni and FDR","consent privacy GDPR GINA","FAIR","reproducible code"],"more":{"what":"Computer and statistical skills with responsible data use.","where":"Every bioinformatics project.","how":"Read, process, test, report, share with consent and FAIR rules.","real":"Automating sequence tasks and sharing human genome data safely."}},
    ],
  },
};
