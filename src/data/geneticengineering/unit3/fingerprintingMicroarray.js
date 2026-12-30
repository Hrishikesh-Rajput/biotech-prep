import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gx-fingerprinting-microarray",
  title: "DNA Fingerprinting and Microarray",
  summary: "Using repeat patterns to identify people and arrays to study many genes at once.",
  what: "DNA fingerprinting identifies a person from variable regions of their DNA, which are different in everyone except identical twins. RFLP (restriction fragment length polymorphism) compares fragment lengths made by a restriction enzyme: a base change that creates or destroys a site changes the fragment size, which is detected by a Southern blot. VNTRs (variable number tandem repeats, minisatellites) have repeat units of about 9 to 100 bases, and STRs (short tandem repeats, microsatellites) have units of 2 to 6 bases; the number of repeats varies between people, so the length differs. Modern profiling amplifies STR loci by PCR with fluorescent primers and sizes them by capillary electrophoresis. A child inherits one allele from each parent, so every band must match the mother or the father, which is used in paternity tests. A DNA microarray (DNA chip) is a glass slide or chip with thousands of different DNA probes fixed in known spots. Labelled cDNA from a sample hybridises to matching spots, and the glow at each spot shows how much of that gene is expressed. Microarrays can also detect SNPs and pathogens.",
  why: "These methods give a legal identity test and let researchers study thousands of genes in one experiment.",
  history: [
    {"year":"1984","event":"Alec Jeffreys at Leicester discovers minisatellite DNA fingerprints."},
    {"year":"1986","event":"DNA fingerprinting is first used in a murder case and clears an innocent suspect (the Pitchfork case in England)."},
    {"year":"1995","event":"Schena, Brown and colleagues publish the cDNA microarray for gene expression."},
  ],
  now: "STR profiling is the standard for crime labs and databases, while RNA sequencing is replacing many expression microarrays.",
  how: [
    "Collect a sample (blood, hair root, saliva, semen) and extract DNA.",
    "RFLP method: cut the DNA with a restriction enzyme, run on a gel, do a Southern blot and hybridise with a VNTR probe to give a band pattern.",
    "STR method: amplify chosen STR loci by PCR with dye-labelled primers, separate the products by capillary electrophoresis and compare the peak sizes with the suspect or family.",
    "Interpret: a match means every locus is the same; the chance of a random match is the product of the allele frequencies at each locus. In paternity, the child's bands must each come from the mother or the alleged father.",
    "Microarray: extract mRNA from test and control cells, make cDNA labelled with Cy5 (red) for the test and Cy3 (green) for the control, mix them, hybridise to the chip, wash and scan with a laser.",
    "Read the colours: red means higher in the test, green means higher in the control, yellow means equal and black means none.",
  ],
  production: [
    {"title":"Forensics","text":"Crime scene DNA is matched to a suspect or database."},
    {"title":"Paternity and kinship","text":"A child's profile is compared with the parents and used for immigration or inheritance cases."},
    {"title":"Gene expression and diagnosis","text":"Arrays compare cancer and normal tissue, find SNPs and detect pathogens."},
  ],
  keyPoints: [
    "RFLP depends on a changed restriction site; VNTR and STR depend on repeat number.",
    "VNTR repeat unit is about 9 to 100 bases and STR repeat unit is 2 to 6 bases.",
    "Each person has two alleles at a locus, one from each parent; identical twins have the same profile.",
    "Microarray works by hybridisation of labelled cDNA to fixed probes; Cy3 is green and Cy5 is red.",
    "Match probability is the product of the allele frequencies (product rule).",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "RFLP", '#3B82F6', "Fragment length differences.", "Cut, gel, Southern blot, probe.", "Early forensic testing.", "Needs much DNA."),
      node('n1', 170, 20, 130, 60, "VNTR minisatellite", '#EF4444', "Repeat unit 9 to 100 bases.", "Number of repeats varies.", "Jeffreys fingerprint.", "Longer repeats."),
      node('n2', 20, 110, 130, 60, "STR microsatellite", '#F59E0B', "Repeat unit 2 to 6 bases.", "PCR and capillary sizing.", "Forensic databases.", "Works with tiny samples."),
      node('n3', 170, 110, 130, 60, "Paternity test", '#10B981', "Compare child and parents.", "Each band from mother or father.", "Finds the biological father.", "Child has half from each."),
      node('n4', 20, 200, 130, 60, "Microarray", '#8B5CF6', "Thousands of spots on a chip.", "Labelled cDNA hybridises to probes.", "Red and green gene expression map.", "Cy5 red and Cy3 green."),
    ],
    edges: [],
    steps: [
      { title: "RFLP", text: "Fragment length differences. Cut, gel, Southern blot, probe.", highlight: ['n0'] },
      { title: "VNTR minisatellite", text: "Repeat unit 9 to 100 bases. Number of repeats varies.", highlight: ['n1'] },
      { title: "STR microsatellite", text: "Repeat unit 2 to 6 bases. PCR and capillary sizing.", highlight: ['n2'] },
      { title: "Paternity test", text: "Compare child and parents. Each band from mother or father.", highlight: ['n3'] },
      { title: "Microarray", text: "Thousands of spots on a chip. Labelled cDNA hybridises to probes.", highlight: ['n4'] },
    ],
  },
};
