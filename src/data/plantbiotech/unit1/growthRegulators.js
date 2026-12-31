import { node } from '../../cellbiology/unit4/node';

export default {
  id: "pt-growth-regulators",
  title: "Plant Growth Regulators and Hormone Stocks",
  summary: "Auxins, cytokinins, gibberellins, ABA, ethylene and their ratio.",
  what: "Plant growth regulators (PGRs) are chemicals that control division, elongation and differentiation in culture. Auxins (IAA, IBA, NAA and synthetic 2,4-D) promote cell division, callus and root formation, and 2,4-D is the usual callus inducer. Cytokinins (kinetin, BAP, zeatin, 2iP and TDZ) promote cell division and shoot formation and delay senescence. Gibberellins (GA3) promote stem elongation and help germination of embryos. Abscisic acid (ABA) promotes dormancy, stress tolerance and the maturation of somatic embryos. Ethylene is a gas that causes fruit ripening, leaf fall and tissue stress; it builds up in closed vessels. Skoog and Miller (1957) showed that the ratio decides the pattern. A high auxin to cytokinin ratio gives roots, a high cytokinin to auxin ratio gives shoots, and a balanced ratio gives callus. Stocks are made in molar or mg per litre units: molarity (mol per L) = weight (g) divided by (molecular weight times volume in L). Auxins dissolve in a few drops of ethanol or 1 N NaOH, cytokinins in 1 N HCl or NaOH, and GA3 is filter sterilised.",
  why: "Hormones turn a growing callus into roots, shoots or embryos, so control of the ratio controls regeneration.",
  history: [
    {"year":"1955","event":"Miller and Skoog isolate kinetin from herring sperm DNA."},
    {"year":"1957","event":"Skoog and Miller report the auxin to cytokinin ratio effect."},
    {"year":"1963","event":"Letham isolates zeatin from maize."},
  ],
  now: "TDZ and BAP are widely used for shoot multiplication of woody and horticultural crops.",
  how: [
    "Choose the hormone and final concentration (mg per litre or µM).",
    "Calculate weight: grams = molarity x MW x volume (L).",
    "Dissolve in the right solvent, then make up the volume with water.",
    "Store the stock in a refrigerator; filter sterilise GA3 and zeatin.",
    "Use C1V1 = C2V2 to find the volume of stock for the medium.",
  ],
  production: [
    {"title":"Worked example 1","text":"For 100 mL of 1 mM BAP (MW 225.25): 0.001 x 225.25 x 0.1 = 0.0225 g, i.e. 22.5 mg."},
    {"title":"Worked example 2","text":"To get 2 µM BAP in 1 L from the 1 mM stock: 1000 µM x V = 2 µM x 1000 mL gives V = 2 mL."},
    {"title":"Ratio use","text":"High auxin gives roots, high cytokinin gives shoots, equal gives callus."},
  ],
  keyPoints: [
    "Molarity = weight (g) divided by (MW x volume in L).",
    "2,4-D induces callus; BAP and kinetin induce shoots; NAA and IBA induce roots.",
    "ABA matures somatic embryos; GA3 elongates shoots; ethylene is a gas.",
    "Ratio rule: auxin high gives root, cytokinin high gives shoot.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Auxin", '#3B82F6', "Division and rooting.", "IAA, IBA, NAA, 2,4-D.", "Callus with 2,4-D.", "High ratio gives roots."),
      node('n1', 170, 20, 130, 60, "Cytokinin", '#EF4444', "Division and shoots.", "Kinetin, BAP, zeatin, TDZ.", "Shoot multiplication.", "High ratio gives shoots."),
      node('n2', 20, 110, 130, 60, "Gibberellin", '#F59E0B', "Elongation.", "GA3.", "Dwarf shoots lengthen.", "Filter sterilise."),
      node('n3', 170, 110, 130, 60, "ABA", '#10B981', "Dormancy and stress.", "Embryo maturation.", "Somatic embryos.", "Inhibitor."),
      node('n4', 20, 200, 130, 60, "Ethylene", '#8B5CF6', "Gas hormone.", "Ripening, senescence.", "Closed vessels.", "Silver nitrate blocks it."),
      node('n5', 170, 200, 130, 60, "Ratio chart", '#3B82F6', "Pattern decider.", "Auxin versus cytokinin.", "Equal gives callus.", "Draw the three outcomes."),
    ],
    edges: [],
    steps: [
      { title: "Auxin", text: "Division and rooting. IAA, IBA, NAA, 2,4-D.", highlight: ['n0'] },
      { title: "Cytokinin", text: "Division and shoots. Kinetin, BAP, zeatin, TDZ.", highlight: ['n1'] },
      { title: "Gibberellin", text: "Elongation. GA3.", highlight: ['n2'] },
      { title: "ABA", text: "Dormancy and stress. Embryo maturation.", highlight: ['n3'] },
      { title: "Ethylene", text: "Gas hormone. Ripening, senescence.", highlight: ['n4'] },
      { title: "Ratio chart", text: "Pattern decider. Auxin versus cytokinin.", highlight: ['n5'] },
    ],
  },
};
