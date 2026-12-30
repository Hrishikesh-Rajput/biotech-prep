import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bc-water-interactions",
  title: "Water and Non-covalent Interactions",
  summary: "Why water is special and the four weak forces that shape biomolecules.",
  what: "Water (H₂O) makes up about 70 % of a cell by mass and is the medium in which all metabolism happens. The molecule is bent, with an H-O-H angle of 104.5°, because the two lone pairs on oxygen push the bonds closer. Oxygen is more electronegative than hydrogen, so oxygen carries a partial negative charge (δ-) and each hydrogen a partial positive charge (δ+); water is therefore a polar molecule with a permanent dipole. Water forms hydrogen bonds: each molecule can donate two and accept two, so it can bond to up to four neighbours (about 20 kJ/mol each, compared with 460 kJ/mol for an O-H covalent bond). These bonds give water a high boiling point (100 °C), high specific heat (4.18 J/g/K), high heat of vaporization, high surface tension and a high dielectric constant (about 80), and they make ice less dense than liquid water. Water dissolves ionic and polar substances by forming hydration shells around them, but it excludes non-polar substances (hydrophobic). Four non-covalent interactions hold biomolecules in shape: hydrogen bonds (4-30 kJ/mol), ionic or electrostatic bonds (about 4-20 kJ/mol in water), van der Waals forces (0.4-4 kJ/mol per atom pair) and the hydrophobic effect (entropy-driven). Each is weak, only a few times the thermal energy RT (about 2.5 kJ/mol), so they break and re-form easily, but thousands together give a stable and flexible structure.",
  why: "Weak interactions decide how proteins fold, how DNA strands pair, how membranes form and how enzymes bind substrates.",
  history: [
    {"year":"1781","event":"Henry Cavendish shows that water is formed by burning hydrogen, so it is a compound and not an element."},
    {"year":"1920","event":"Latimer and Rodebush describe the hydrogen bond."},
    {"year":"1959","event":"Kauzmann proposes that the hydrophobic effect is the main driving force of protein folding."},
  ],
  now: "Drug design and protein engineering use these four interactions to match a drug or a mutation to its target.",
  how: [
    "Water has a bent shape and a dipole, so its hydrogens (δ+) are attracted to lone pairs on oxygen or nitrogen of neighbours to form hydrogen bonds.",
    "A salt such as NaCl dissolves when water oxygens surround Na⁺ and water hydrogens surround Cl⁻, forming hydration shells that keep the ions apart.",
    "Opposite charges on side chains attract (salt bridge, Asp⁻ with Lys⁺); the force follows Coulomb's law and is weaker in water than inside a protein core.",
    "Temporary dipoles in electron clouds attract atoms that are very close (van der Waals); atoms are most stable at the van der Waals contact distance.",
    "Non-polar groups force water into ordered cages; when they cluster, caged water is released and entropy rises, so ΔG = ΔH - TΔS becomes negative and folding or bilayer formation is favoured.",
  ],
  production: [
    {"title":"Drug design","text":"Drugs bind targets by hydrogen bonds, salt bridges, van der Waals contacts and hydrophobic pockets, which structure-based design tries to match."},
    {"title":"Denaturation","text":"Heat, urea, detergents and extreme pH break non-covalent bonds but not peptide bonds, which is the basis of sterilization and cooking."},
    {"title":"Laboratory methods","text":"Hydrophobic interaction and ion-exchange chromatography, SDS-PAGE and DNA melting in PCR all rely on these forces."},
  ],
  keyPoints: [
    "Water is bent (104.5°), polar and forms up to four hydrogen bonds; this explains its high boiling point, specific heat and solvent power.",
    "Hydrogen bond D-H...A is strongest when linear; 4-30 kJ/mol; examples: A=T has two, G≡C has three, α-helix C=O to N-H.",
    "Ionic bond follows Coulomb's law and is weakened by water, salt and pH change; salt bridge Asp⁻...Lys⁺.",
    "Van der Waals forces are induced-dipole attractions, 0.4-4 kJ/mol per pair, important because of the huge number of contacts.",
    "Hydrophobic effect is driven by entropy of released water; it is the main force in protein folding and bilayer formation.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Water molecule", '#3B82F6', "Bent polar molecule, 104.5°.", "Oxygen δ-, hydrogens δ+ form a dipole.", "Liquid at body temperature.", "Draw the dipole with δ+ and δ-."),
      node('n1', 170, 20, 130, 60, "Hydrogen bond", '#EF4444', "D-H...A between electronegative atoms.", "Straight line, 4-30 kJ/mol.", "DNA base pairs, α-helix.", "A=T two bonds, G≡C three."),
      node('n2', 20, 110, 130, 60, "Ionic bond", '#F59E0B', "Attraction of opposite charges.", "Coulomb's law; weak in water.", "Asp⁻ and Lys⁺ salt bridge.", "Weakened by pH and salt."),
      node('n3', 170, 110, 130, 60, "Van der Waals", '#10B981', "Induced dipole attraction.", "Very short range, 1/r⁶.", "Packing of protein core.", "0.4-4 kJ/mol per pair."),
      node('n4', 20, 200, 130, 60, "Hydrophobic effect", '#8B5CF6', "Non-polar groups cluster.", "Caged water is released, entropy rises.", "Lipid bilayer, protein core.", "Entropy driven, not a true bond."),
      node('n5', 170, 200, 130, 60, "Hydration shell", '#3B82F6', "Water surrounds ions.", "O towards cations, H towards anions.", "NaCl dissolving.", "Dielectric constant about 80."),
    ],
    edges: [],
    steps: [
      { title: "Water molecule", text: "Bent polar molecule, 104.5°. Oxygen δ-, hydrogens δ+ form a dipole.", highlight: ['n0'] },
      { title: "Hydrogen bond", text: "D-H...A between electronegative atoms. Straight line, 4-30 kJ/mol.", highlight: ['n1'] },
      { title: "Ionic bond", text: "Attraction of opposite charges. Coulomb's law; weak in water.", highlight: ['n2'] },
      { title: "Van der Waals", text: "Induced dipole attraction. Very short range, 1/r⁶.", highlight: ['n3'] },
      { title: "Hydrophobic effect", text: "Non-polar groups cluster. Caged water is released, entropy rises.", highlight: ['n4'] },
      { title: "Hydration shell", text: "Water surrounds ions. O towards cations, H towards anions.", highlight: ['n5'] },
    ],
  },
};
