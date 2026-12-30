import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bc-amino-acids-proteins",
  title: "Amino Acids and Protein Structure",
  summary: "Amino acids, the peptide bond, four levels of protein structure and denaturation.",
  what: "Proteins are polymers of 20 standard L-α-amino acids. Each amino acid has a central α-carbon bonded to an amino group, a carboxyl group, a hydrogen and a variable side chain R; glycine (R = H) is the only achiral one. Amino acids are grouped by R as non-polar, aromatic, polar uncharged, basic or acidic. At neutral pH an amino acid is a zwitterion (NH₃⁺ and COO⁻, net charge zero). The isoelectric point pI is the pH of zero net charge: for a neutral amino acid it is the average of the two pKa values, as for glycine (2.34 + 9.60)/2 = 5.97. The carboxyl of one amino acid joins the amino group of the next by a peptide bond (an amide, with loss of water); it is planar, usually trans and has partial double-bond character, so only the φ and ψ angles rotate. Primary structure is the sequence (a change such as Glu6→Val gives sickle-cell disease); secondary structure is the local fold held by backbone hydrogen bonds, the α-helix (3.6 residues per turn, C=O of n to N-H of n+4) and the β-sheet; tertiary structure is the 3-D fold of one chain, held by a hydrophobic core, hydrogen bonds, ionic bonds and disulfide bonds; quaternary structure is the assembly of subunits, as in haemoglobin α₂β₂. Denaturation is loss of 2°, 3° and 4° structure and activity (not the peptide bonds) by heat, extreme pH, urea, detergents or heavy metals; Anfinsen showed that the sequence alone can direct refolding.",
  why: "Protein shape decides function, so a change in sequence or folding can cause disease.",
  history: [
    {"year":"1902","event":"Emil Fischer and Franz Hofmeister propose that amino acids are linked by peptide bonds."},
    {"year":"1951","event":"Pauling and Corey describe the α-helix and β-sheet."},
    {"year":"1955","event":"Frederick Sanger completes the sequence of insulin, the first protein sequenced."},
  ],
  now: "AlphaFold-type programs predict protein folds from sequence, and engineered proteins are used as drugs and enzymes.",
  how: [
    "Draw the amino acid with α-carbon, NH₃⁺, COO⁻, H and R; place it in the class given by R.",
    "Join the COOH of one amino acid to the NH₂ of the next with loss of water to form a peptide bond; write the chain from N-terminus to C-terminus.",
    "The sequence is the primary structure; hydrogen bonds between C=O and N-H of the backbone fold it into α-helices and β-sheets.",
    "Side chains interact (hydrophobic core, H-bonds, salt bridges, disulfide bridges) to give the tertiary fold of the chain.",
    "Several folded chains assemble into a quaternary structure, for example haemoglobin α₂β₂.",
    "Worked example: pI of glycine = (pKa₁ + pKa₂)/2 = (2.34 + 9.60)/2 = 5.97; it is a cation below, an anion above this pH.",
  ],
  production: [
    {"title":"Disease","text":"Sickle-cell disease (Glu6→Val), prion diseases and Alzheimer's amyloid are due to a changed sequence or misfolding."},
    {"title":"Laboratory methods","text":"SDS-PAGE, isoelectric focusing, ion-exchange chromatography, the Bradford assay, the biuret test and the ninhydrin test depend on charge and structure."},
    {"title":"Medicine and industry","text":"Insulin and monoclonal antibodies are protein drugs; autoclaving and alcohol kill microbes by denaturing their proteins."},
  ],
  keyPoints: [
    "20 standard L-α-amino acids; classes: non-polar, aromatic, polar uncharged, basic and acidic.",
    "Zwitterion at neutral pH; pI is the average of the two pKa values around the neutral form (glycine 5.97).",
    "Peptide bond is planar, trans and partly double bonded; only φ and ψ rotate.",
    "1° sequence; 2° α-helix (n→n+4, 3.6 per turn) and β-sheet; 3° R-group interactions; 4° subunits.",
    "Denaturation destroys 2°-4° structure but not the peptide bonds; Anfinsen showed that sequence decides fold.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Amino acid and zwitterion", '#3B82F6', "Amine, acid, H and R on an α-carbon.", "NH₃⁺ and COO⁻ at neutral pH.", "Glycine pI 5.97.", "20 standard L-amino acids."),
      node('n1', 50, 74, 220, 40, "Peptide bond", '#EF4444', "Amide link between amino acids.", "Condensation, loss of water.", "Insulin has 51 residues.", "Planar, trans, partial double bond."),
      node('n2', 50, 138, 220, 40, "Primary structure", '#F59E0B', "Amino acid sequence.", "Peptide bonds, written N to C.", "Glu6→Val in sickle haemoglobin.", "Decided by the gene."),
      node('n3', 50, 202, 220, 40, "Secondary structure", '#10B981', "Local backbone folds.", "Hydrogen bonds C=O to N-H.", "α-helix and β-sheet.", "Helix 3.6 residues per turn."),
      node('n4', 50, 266, 220, 40, "Tertiary and quaternary", '#8B5CF6', "Fold of one chain, then of subunits.", "R-group bonds and hydrophobic core.", "Haemoglobin α₂β₂.", "Disulfides are covalent."),
      node('n5', 50, 330, 220, 40, "Denaturation", '#3B82F6', "Loss of 2°-4° structure.", "Heat, pH, urea, SDS, heavy metals.", "Boiled egg white.", "Peptide bonds stay intact."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Amino acid and zwitterion", text: "Amine, acid, H and R on an α-carbon. NH₃⁺ and COO⁻ at neutral pH.", highlight: ['n0'] },
      { title: "Peptide bond", text: "Amide link between amino acids. Condensation, loss of water.", highlight: ['n1'] },
      { title: "Primary structure", text: "Amino acid sequence. Peptide bonds, written N to C.", highlight: ['n2'] },
      { title: "Secondary structure", text: "Local backbone folds. Hydrogen bonds C=O to N-H.", highlight: ['n3'] },
      { title: "Tertiary and quaternary", text: "Fold of one chain, then of subunits. R-group bonds and hydrophobic core.", highlight: ['n4'] },
      { title: "Denaturation", text: "Loss of 2°-4° structure. Heat, pH, urea, SDS, heavy metals.", highlight: ['n5'] },
    ],
  },
};
