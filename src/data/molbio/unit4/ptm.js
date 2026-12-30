import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-ptm",
  title: "Post-translational Modification",
  summary: "Changes made to a protein after synthesis.",
  what: "Post-translational modification is any chemical change to a protein during or after its synthesis. It may add groups such as phosphate or sugar, form disulphide bonds or cut the chain. These changes control activity, location, stability and interactions. They greatly increase the variety of proteins a cell can make.",
  why: "The right modifications decide whether a protein medicine works.",
  history: [
    {"year":"1954","event":"Enzyme phosphorylation is demonstrated."},
    {"year":"1967","event":"Proinsulin is discovered as the precursor of insulin."},
    {"year":"1970s","event":"Signal peptide cleavage is described."},
  ],
  now: "Host cells are chosen or engineered to give correct glycosylation.",
  how: [
    "Phosphorylation switches many proteins on or off.",
    "Glycosylation adds sugars in the ER and Golgi.",
    "Disulphide bonds stabilise secreted proteins.",
    "Proteolytic cleavage activates precursors.",
    "Acetylation, methylation and ubiquitination act as further signals.",
  ],
  production: [
    {"title":"Antibody production","text":"Sugar patterns affect antibody activity."},
    {"title":"Insulin","text":"The connecting peptide is removed to give active hormone."},
    {"title":"Diagnostics","text":"Glycated haemoglobin, a non-enzymatic change, tracks blood sugar."},
  ],
  keyPoints: [
    "Bacteria often cannot make human-type glycosylation.",
    "Kinases add phosphate; phosphatases remove it.",
    "Zymogens are activated by cutting.",
  ],
  diagram: {
    width: 320,
    height: 200,
    nodes: [
      node('n0', 20, 20, 130, 60, "Phosphorylation", '#3B82F6', "Phosphate added.", "A kinase uses ATP.", "Signalling enzymes.", "Serine, threonine, tyrosine."),
      node('n1', 170, 20, 130, 60, "Glycosylation", '#EF4444', "Sugar added.", "N-linked to Asn, O-linked to Ser or Thr.", "Antibodies.", "ER and Golgi."),
      node('n2', 20, 110, 130, 60, "Cleavage", '#F59E0B', "Chain is cut.", "Specific proteases act.", "Proinsulin to insulin.", "Irreversible."),
      node('n3', 170, 110, 130, 60, "Disulphide bond", '#10B981', "Cysteines linked.", "Oxidation in the ER.", "Insulin chains.", "Stabilises shape."),
    ],
    edges: [],
    steps: [
      { title: "Phosphorylation", text: "Phosphate added. A kinase uses ATP.", highlight: ['n0'] },
      { title: "Glycosylation", text: "Sugar added. N-linked to Asn, O-linked to Ser or Thr.", highlight: ['n1'] },
      { title: "Cleavage", text: "Chain is cut. Specific proteases act.", highlight: ['n2'] },
      { title: "Disulphide bond", text: "Cysteines linked. Oxidation in the ER.", highlight: ['n3'] },
    ],
  },
};
