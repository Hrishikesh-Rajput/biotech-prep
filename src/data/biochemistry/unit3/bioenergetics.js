import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bc-bioenergetics",
  title: "Free Energy, Redox and ATP",
  summary: "Energy change of reactions, redox potentials and why ATP is the energy currency.",
  what: "Bioenergetics studies energy changes in living cells. The Gibbs free energy change ΔG tells whether a reaction can proceed. If ΔG is negative the reaction is exergonic and spontaneous, if positive it is endergonic and needs energy, and at ΔG = 0 the system is at equilibrium. The actual change is ΔG = ΔG°′ + RT ln Q, where ΔG°′ is the standard value at pH 7, R is 0.008314 kJ/(mol K), T is the temperature in kelvin and Q = [products]/[reactants]. At equilibrium, ΔG°′ = -RT ln K′eq. Endergonic reactions are driven by coupling them to ATP hydrolysis (ΔG°′ about -30.5 kJ/mol) so that the total ΔG is negative. ATP is a high-energy compound because its phosphoanhydride bonds are strained, the products are stabilised by resonance and ionisation, and ADP and Pi are favoured by solvation. Other high-energy compounds are phosphoenolpyruvate, 1,3-bisphosphoglycerate, creatine phosphate and acyl-CoA. Oxidation-reduction reactions transfer electrons, and the standard reduction potential E°′ (volts) is higher for a better electron acceptor. For redox, ΔG°′ = -nFΔE°′, with n electrons and F = 96.485 kJ/(V mol). Coenzymes NAD+, NADP+ and FAD carry electrons.",
  why: "Cells need free energy to move, build and keep order, and ΔG tells us which way a pathway will run.",
  history: [
    {"year":"1878","event":"Josiah Willard Gibbs defines free energy."},
    {"year":"1929","event":"Karl Lohmann discovers ATP."},
    {"year":"1941","event":"Fritz Lipmann proposes ATP as the energy currency."},
  ],
  now: "Energy charge and redox state are monitored in metabolic engineering and cancer research.",
  how: [
    "Write the reaction and find ΔG°′ from tables, with T in kelvin (K = °C + 273).",
    "Calculate Q from the actual concentrations and use ΔG = ΔG°′ + RT ln Q. A negative result means the reaction runs forward.",
    "Worked example: ATP hydrolysis at 310 K, ΔG°′ = -30.5, Q = [ADP][Pi]/[ATP] = 5 x 10 to the -4. RT = 2.577 and ln Q = -7.60, so ΔG = -30.5 - 19.6 = about -50 kJ/mol.",
    "Coupling: add an endergonic reaction (for example glucose + Pi, ΔG°′ +13.8) to ATP hydrolysis (-30.5) to give a net negative ΔG (-16.7, hexokinase).",
    "Redox: ΔE°′ = E°′(acceptor) - E°′(donor) and ΔG°′ = -nFΔE°′. For NADH to O2: 0.816 - (-0.320) = 1.136 V, so ΔG°′ = -2 x 96.485 x 1.136 = about -219 kJ/mol.",
  ],
  production: [
    {"title":"Metabolism","text":"ATP couples catabolism to anabolism, muscle contraction and active transport."},
    {"title":"Muscle","text":"Creatine phosphate buffers ATP during short bursts."},
    {"title":"Biotechnology","text":"ΔG calculations predict whether an engineered pathway will work."},
  ],
  keyPoints: [
    "ΔG = ΔG°′ + RT ln Q. ΔG°′ = -RT ln K′eq. Negative ΔG means spontaneous (exergonic).",
    "ΔG°′ of ATP hydrolysis is -30.5 kJ/mol (about -7.3 kcal/mol); the actual cell value is about -50 kJ/mol.",
    "Phosphate transfer potential: PEP > 1,3-BPG > creatine phosphate > ATP > glucose 6-phosphate.",
    "ΔG°′ = -nFΔE°′ with F = 96.485 kJ/(V mol). NADH to O2 gives about -219 kJ/mol.",
    "Enzymes do not change ΔG, only the rate.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Free energy ΔG", '#3B82F6', "Tells direction of a reaction.", "Negative is spontaneous.", "ΔG = ΔG°′ + RT ln Q.", "Equilibrium when ΔG = 0."),
      node('n1', 50, 74, 220, 40, "Equilibrium constant", '#EF4444', "Links ΔG°′ to K′eq.", "ΔG°′ = -RT ln K′eq.", "ΔG°′ of -30.5 gives K about 2 x 10 to the 5.", "Use T in kelvin."),
      node('n2', 50, 138, 220, 40, "Coupled reactions", '#F59E0B', "Energy moves between reactions.", "Share a common intermediate.", "Hexokinase uses ATP to phosphorylate glucose.", "Net ΔG must be negative."),
      node('n3', 50, 202, 220, 40, "ATP structure", '#10B981', "Adenine, ribose and three phosphates.", "Hydrolysis of the terminal bond releases energy.", "ATP to ADP + Pi.", "Strain, resonance and solvation."),
      node('n4', 50, 266, 220, 40, "Redox potential", '#8B5CF6', "Tendency to accept electrons.", "Electrons pass to higher E°′.", "NAD+/NADH -0.32 V, O2/H2O +0.816 V.", "ΔG°′ = -nFΔE°′."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Free energy ΔG", text: "Tells direction of a reaction. Negative is spontaneous.", highlight: ['n0'] },
      { title: "Equilibrium constant", text: "Links ΔG°′ to K′eq. ΔG°′ = -RT ln K′eq.", highlight: ['n1'] },
      { title: "Coupled reactions", text: "Energy moves between reactions. Share a common intermediate.", highlight: ['n2'] },
      { title: "ATP structure", text: "Adenine, ribose and three phosphates. Hydrolysis of the terminal bond releases energy.", highlight: ['n3'] },
      { title: "Redox potential", text: "Tendency to accept electrons. Electrons pass to higher E°′.", highlight: ['n4'] },
    ],
  },
};
