import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gp-ptm-structural",
  title: "Post-translational Modifications and Structural Proteomics",
  summary: "PTM types and mapping, then X-ray, NMR and cryo-EM structures.",
  what: "Post-translational modifications (PTMs) are chemical changes made to proteins after translation; they switch activity, location, stability and binding. Common PTMs are phosphorylation of Ser, Thr or Tyr (adds 79.966 Da), glycosylation (N-linked at Asn in Asn-X-Ser or Thr, and O-linked), acetylation (adds 42.011 Da), methylation (adds 14.016 Da), ubiquitination, SUMOylation, lipidation, disulfide bond formation and proteolytic cleavage. In MS a PTM appears as a mass shift on a peptide, often after enrichment of modified peptides, for example phosphopeptides on TiO2 or IMAC beads, and the site is found from MS/MS fragments. Structural proteomics aims to determine three-dimensional structures of many proteins. X-ray crystallography grows protein crystals, records diffraction, solves the phase problem and builds a model into an electron density map; resolution is given in angstroms. NMR spectroscopy studies small proteins in solution (usually below about 30 to 50 kDa) using 15N and 13C labelling and distance restraints from NOEs. Cryo-electron microscopy flash-freezes protein particles in thin ice, images many single particles and averages them to give maps of large complexes, often close to atomic resolution. Structures are deposited in the Protein Data Bank (PDB).",
  why: "PTMs regulate protein function and disease, and structures show how proteins work and how to design drugs.",
  history: [
    {"year":"1958","event":"Kendrew solves the first protein structure, myoglobin, by X-ray crystallography."},
    {"year":"1971","event":"The Protein Data Bank is founded as the archive of structures."},
    {"year":"2017","event":"Dubochet, Frank and Henderson receive the Nobel Prize in Chemistry for cryo-electron microscopy."},
  ],
  now: "Cryo-EM and AlphaFold-type predictions now complement crystallography and NMR to cover many more proteins.",
  how: [
    "Enrich modified peptides (phosphopeptides on TiO2 or IMAC, glycopeptides with lectins, ubiquitin remnants with antibodies).",
    "Run LC-MS/MS and search with variable modifications; a mass shift locates the residue. Worked example: a peptide of 1000.000 Da with one phosphate has 1000.000 + 79.966 = 1079.966 Da; loss of 98 Da (H3PO4) in MS/MS supports phosphorylation.",
    "X-ray: purify the protein, grow crystals, collect diffraction data, solve the phases, build and refine the model into the electron density map.",
    "NMR: prepare a concentrated, 15N and 13C labelled protein in solution, record multi-dimensional spectra, assign peaks and use NOE distances to calculate an ensemble of structures.",
    "Cryo-EM: freeze the sample in vitreous ice, record thousands of particle images, classify and average them and reconstruct a 3D density map.",
    "Deposit the final coordinates in the PDB and check quality (resolution, R-factor).",
  ],
  production: [
    {"title":"Cancer signalling","text":"Phosphoproteomics maps kinase pathways that are active in tumours."},
    {"title":"Drug design","text":"Structures of drug targets show binding pockets for structure-based design."},
    {"title":"Large machines","text":"Cryo-EM solves ribosomes, spliceosomes and viral spike proteins."},
  ],
  keyPoints: [
    "PTM masses: phosphorylation +79.966, acetylation +42.011, methylation +14.016 Da.",
    "X-ray needs crystals; NMR gives solution structures of small proteins; cryo-EM suits large complexes without crystals.",
    "Phosphopeptide enrichment uses TiO2 or IMAC; phosphopeptides can lose 98 Da in MS/MS.",
    "PTMs include phosphorylation, glycosylation, acetylation, methylation, ubiquitination, SUMOylation and lipidation.",
    "Structures are archived in the Protein Data Bank.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Phosphorylation", '#3B82F6', "Adds a phosphate to Ser, Thr or Tyr.", "Kinases add, phosphatases remove.", "Plus 79.966 Da.", "Most studied PTM."),
      node('n1', 50, 74, 220, 40, "Glycosylation", '#EF4444', "Adds sugar chains.", "N-linked at Asn-X-Ser or Thr; O-linked at Ser or Thr.", "Antibody Fc glycan.", "Two types."),
      node('n2', 50, 138, 220, 40, "Ubiquitin and others", '#F59E0B', "Tags or marks proteins.", "Ubiquitin to proteasome; acetyl and methyl on histones.", "Lys48 chain for degradation.", "Know examples."),
      node('n3', 50, 202, 220, 40, "X-ray crystallography", '#10B981', "Structure from crystals.", "Diffraction pattern gives electron density.", "Myoglobin.", "Needs crystals."),
      node('n4', 50, 266, 220, 40, "NMR", '#8B5CF6', "Structure in solution.", "Isotope labelling, NOE distances.", "Small domains.", "Size limited."),
      node('n5', 50, 330, 220, 40, "Cryo-EM", '#3B82F6', "Structure of frozen particles.", "Single-particle averaging.", "Ribosome.", "2017 Nobel Prize."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Phosphorylation", text: "Adds a phosphate to Ser, Thr or Tyr. Kinases add, phosphatases remove.", highlight: ['n0'] },
      { title: "Glycosylation", text: "Adds sugar chains. N-linked at Asn-X-Ser or Thr; O-linked at Ser or Thr.", highlight: ['n1'] },
      { title: "Ubiquitin and others", text: "Tags or marks proteins. Ubiquitin to proteasome; acetyl and methyl on histones.", highlight: ['n2'] },
      { title: "X-ray crystallography", text: "Structure from crystals. Diffraction pattern gives electron density.", highlight: ['n3'] },
      { title: "NMR", text: "Structure in solution. Isotope labelling, NOE distances.", highlight: ['n4'] },
      { title: "Cryo-EM", text: "Structure of frozen particles. Single-particle averaging.", highlight: ['n5'] },
    ],
  },
};
