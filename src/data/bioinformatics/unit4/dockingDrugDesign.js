import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bi-docking-drug-design",
  title: "Molecular Docking and Computer Aided Drug Design",
  summary: "Predicting how a small molecule binds a protein and using this to find drugs.",
  what: "Computer aided drug design (CADD) uses computers to find and improve drug candidates. In structure-based design the 3D structure of the target protein, from X-ray, NMR, cryo-EM or homology modelling, is used. Molecular docking places a small molecule (ligand) into the binding site of the receptor and predicts its pose (orientation) and a score that estimates binding strength. A docking program has a search algorithm that tries many poses and conformations, and a scoring function that ranks them, usually as a binding energy in kcal per mol where a more negative value means tighter binding. The relation is delta G = RT ln Kd, so a lower Kd means a more negative delta G. Examples of programs are DOCK, AutoDock, AutoDock Vina and Glide. In ligand-based design the target structure is not needed; instead known active molecules are used to build a pharmacophore (the 3D pattern of features needed for activity) or a QSAR model, which links chemical descriptors to activity by a statistical equation. Virtual screening docks or filters thousands to millions of compounds from libraries such as ZINC to pick a small set for lab testing. Lipinski rule of five predicts oral drug-likeness: molecular weight below 500, logP below 5, not more than 5 hydrogen bond donors and not more than 10 acceptors. ADMET (absorption, distribution, metabolism, excretion, toxicity) is also predicted early to avoid failures.",
  why: "CADD cuts the time and cost of finding leads by testing compounds on the computer before the lab.",
  history: [
    {"year":"1982","event":"Kuntz and colleagues publish the DOCK method for geometric docking of ligands."},
    {"year":"1997","event":"Lipinski and co-workers describe the rule of five for drug-likeness."},
    {"year":"2010","event":"AutoDock Vina is released, making docking faster and easier."},
  ],
  now: "Docking, machine learning and AlphaFold models are combined in routine virtual screening for new drug leads.",
  how: [
    "Choose the target and get its structure from PDB; remove water, add hydrogens and set charges.",
    "Prepare the ligand: draw it, build 3D coordinates, minimise energy and set rotatable bonds.",
    "Define the binding site as a grid box around the active site or the co-crystal ligand.",
    "Run docking: the search algorithm generates poses and the scoring function ranks them by energy.",
    "Analyse the best poses for hydrogen bonds and hydrophobic contacts; check by redocking the native ligand, where RMSD below 2 angstrom is a good result.",
    "Worked example: a score of -9.0 kcal per mol at 298 K gives Kd = exp(delta G / RT) = exp(-9.0 / 0.593) which is about 2.6 x 10^-7 M, or about 0.26 micromolar.",
  ],
  production: [
    {"title":"HIV protease inhibitors","text":"Structure-based design led to drugs such as saquinavir, approved in 1995."},
    {"title":"Captopril","text":"One of the first drugs designed from knowledge of the target enzyme ACE."},
    {"title":"Virtual screening","text":"Large libraries are filtered by docking, then the top hits are tested in the lab."},
  ],
  keyPoints: [
    "Structure-based design needs a target structure; ligand-based design uses known actives (pharmacophore, QSAR).",
    "Docking = search algorithm + scoring function; output is pose and binding energy.",
    "More negative binding energy means stronger binding; delta G = RT ln Kd.",
    "Lipinski rule of five: MW below 500, logP below 5, donors 5 or fewer, acceptors 10 or fewer.",
    "Redocking validation: RMSD below 2 angstrom is accepted.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Target preparation", '#3B82F6', "Cleans the receptor structure.", "Remove water, add hydrogens and charges.", "Crystal structure of HIV protease from PDB.", "Structure quality decides the result."),
      node('n1', 50, 74, 220, 40, "Ligand preparation", '#EF4444', "Makes the small molecule ready.", "Build 3D form, minimise energy, set torsions.", "Compound from the ZINC library.", "Use correct protonation."),
      node('n2', 50, 138, 220, 40, "Grid and docking", '#F59E0B', "Defines the site and tries poses.", "Grid box over the active site; search plus scoring.", "AutoDock Vina run.", "Name search and scoring function."),
      node('n3', 50, 202, 220, 40, "Pose analysis", '#10B981', "Studies the best complex.", "Check hydrogen bonds, hydrophobic contacts and RMSD.", "Ligand fits the catalytic pocket.", "Redock native ligand to validate."),
      node('n4', 50, 266, 220, 40, "Lead selection", '#8B5CF6', "Chooses compounds for the lab.", "Apply Lipinski and ADMET filters.", "Top 50 hits sent for assay.", "Final proof is experimental."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Target preparation", text: "Cleans the receptor structure. Remove water, add hydrogens and charges.", highlight: ['n0'] },
      { title: "Ligand preparation", text: "Makes the small molecule ready. Build 3D form, minimise energy, set torsions.", highlight: ['n1'] },
      { title: "Grid and docking", text: "Defines the site and tries poses. Grid box over the active site; search plus scoring.", highlight: ['n2'] },
      { title: "Pose analysis", text: "Studies the best complex. Check hydrogen bonds, hydrophobic contacts and RMSD.", highlight: ['n3'] },
      { title: "Lead selection", text: "Chooses compounds for the lab. Apply Lipinski and ADMET filters.", highlight: ['n4'] },
    ],
  },
};
