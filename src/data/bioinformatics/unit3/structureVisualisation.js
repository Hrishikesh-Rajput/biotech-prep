import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bi-structure-visualisation",
  title: "Structure Visualisation and Validation: Viewers, Ramachandran Plot and RMSD",
  summary: "How 3D structures are viewed and compared, and how their quality is checked.",
  what: "A structure file (PDB or mmCIF) lists the x, y, z coordinates of every atom, and viewers turn it into pictures. Common programs are PyMOL, UCSF Chimera and ChimeraX, RasMol, Jmol and Swiss-PdbViewer, and the browser viewer Mol* in the PDB. Display styles include wireframe, sticks, ball-and-stick, spacefill (van der Waals spheres), cartoon or ribbon (shows helices and sheets) and molecular surface; colouring by chain, secondary structure or B-factor shows different features. Validation tests whether a model is physically reasonable. The Ramachandran plot, introduced by G. N. Ramachandran in 1963, plots the backbone torsion angle phi (C-N-CA-C) against psi (N-CA-C-N) for each residue; steric clashes make most combinations impossible, so points fall in allowed regions: the beta-sheet region (phi about -120, psi about +130), the right-handed alpha-helix region (about -57, -47) and a small left-handed helix region (about +57, +47). Glycine has no side chain and can occupy more of the plot, while proline is restricted to phi near -63. A good structure has over 90 percent of residues in the most favoured regions and very few outliers; PROCHECK, MolProbity and WHAT_CHECK carry out this and other checks such as bond lengths, clashes and rotamers. Two structures are compared by superposing them and calculating the root mean square deviation RMSD = sqrt(sum of d^2 / N), where d is the distance between each pair of equivalent atoms (usually C-alpha) and N is the number of pairs; a smaller RMSD means a better match.",
  why: "A model or crystal structure is useful only if its quality is checked and it can be compared with other structures.",
  history: [
    {"year":"1963","event":"G. N. Ramachandran, C. Ramakrishnan and V. Sasisekharan publish the allowed conformations of the polypeptide backbone."},
    {"year":"1976","event":"Wolfgang Kabsch publishes the algorithm for the best superposition of two sets of points, still used to compute RMSD."},
    {"year":"1993","event":"PROCHECK is released to check the stereochemical quality of protein structures."},
  ],
  now: "MolProbity and the wwPDB validation report are used for every deposited structure, and RMSD, TM-score and GDT score evaluate predictions in CASP.",
  how: [
    "Download the PDB file (for example 1CRN) and open it in PyMOL or ChimeraX; choose cartoon for fold and sticks for the active site.",
    "Run a validation server (PROCHECK, MolProbity); read the percentage of residues in favoured, allowed and outlier regions of the Ramachandran plot.",
    "Read the plot: points near phi -57, psi -47 are right-handed helix; near phi -120, psi +130 are beta strand; points in forbidden areas are outliers, except for glycine.",
    "To compare two structures, superpose them (Kabsch least squares fit) so that equivalent C-alpha atoms overlap.",
    "Worked example 1 (RMSD): four C-alpha pairs are 1, 2, 2 and 1 angstrom apart. Sum of d^2 = 1 + 4 + 4 + 1 = 10; divided by N = 4 gives 2.5; square root = 1.58 angstrom.",
    "Worked example 2: three pairs with d = 1, 2 and 2 angstrom give (1 + 4 + 4)/3 = 3, RMSD = 1.73 angstrom. RMSD of 0 means identical; below about 2 angstrom the folds are considered very similar; one large outlier raises RMSD sharply.",
  ],
  production: [
    {"title":"Structure quality","text":"Journals and the PDB require validation reports before a structure is released."},
    {"title":"Model checking","text":"Homology and AlphaFold models are validated by Ramachandran plots before docking."},
    {"title":"Structure comparison","text":"RMSD shows how much a protein changes on ligand binding or between mutants."},
  ],
  keyPoints: [
    "Viewers: PyMOL, Chimera, ChimeraX, RasMol, Jmol; styles: wireframe, stick, ball-and-stick, spacefill, cartoon, surface.",
    "Ramachandran plot: phi against psi; alpha-helix region about (-57, -47), beta region about (-120, +130); Gly flexible, Pro restricted.",
    "Good structure: over 90 percent residues in most favoured regions; tools PROCHECK, MolProbity.",
    "RMSD = sqrt(sum d^2 / N), in angstrom, over equivalent C-alpha atoms; lower is better.",
    "Superposition by the Kabsch algorithm must be done before RMSD is calculated.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Structure file", '#3B82F6', "Atom coordinates in PDB format.", "Read ATOM records with x, y, z values.", "PDB entry 1CRN is crambin.", "Name PDB and mmCIF formats."),
      node('n1', 50, 74, 220, 40, "Viewers", '#EF4444', "Programs that display structures.", "Load the file; pick style and colour.", "PyMOL, ChimeraX, Jmol.", "List five styles."),
      node('n2', 50, 138, 220, 40, "Torsion angles", '#F59E0B', "Phi and psi of the backbone.", "Measure rotation about N-CA and CA-C bonds.", "Each residue has one phi and one psi.", "Define both angles."),
      node('n3', 50, 202, 220, 40, "Ramachandran plot", '#10B981', "Plot of phi versus psi.", "Plot every residue and look at regions.", "Helix about (-57, -47); sheet about (-120, +130).", "Gly and Pro are special."),
      node('n4', 50, 266, 220, 40, "Validation tools", '#8B5CF6', "Quality checks for a structure.", "Run PROCHECK or MolProbity; check clashes and outliers.", "Good model has above 90 percent in favoured region.", "Name two programs."),
      node('n5', 50, 330, 220, 40, "RMSD", '#3B82F6', "Average distance between two structures.", "Superpose, square the distances, average and take the square root.", "Distances 1, 2, 2, 1 give 1.58 angstrom.", "Write the formula and the unit."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Structure file", text: "Atom coordinates in PDB format. Read ATOM records with x, y, z values.", highlight: ['n0'] },
      { title: "Viewers", text: "Programs that display structures. Load the file; pick style and colour.", highlight: ['n1'] },
      { title: "Torsion angles", text: "Phi and psi of the backbone. Measure rotation about N-CA and CA-C bonds.", highlight: ['n2'] },
      { title: "Ramachandran plot", text: "Plot of phi versus psi. Plot every residue and look at regions.", highlight: ['n3'] },
      { title: "Validation tools", text: "Quality checks for a structure. Run PROCHECK or MolProbity; check clashes and outliers.", highlight: ['n4'] },
      { title: "RMSD", text: "Average distance between two structures. Superpose, square the distances, average and take the square root.", highlight: ['n5'] },
    ],
  },
};
