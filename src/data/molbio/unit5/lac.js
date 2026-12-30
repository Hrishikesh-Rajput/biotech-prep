import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-lac-operon",
  title: "Lac Operon",
  summary: "The classic on-off switch for lactose use.",
  what: "An operon is a group of bacterial genes controlled together from one promoter. The lac operon of E. coli contains genes needed to take up and break down lactose. It is inducible: it is mostly off until lactose is present. It is also strongly expressed only when glucose is scarce.",
  why: "It is the model for gene regulation and the control switch in many expression vectors.",
  history: [
    {"year":"1961","event":"Jacob and Monod propose the operon model."},
    {"year":"1965","event":"Jacob, Monod and Lwoff receive the Nobel Prize."},
    {"year":"1966","event":"Gilbert and Müller-Hill isolate the lac repressor."},
  ],
  now: "IPTG is used to switch on genes placed under lac control.",
  how: [
    "lacI makes a repressor that binds the operator.",
    "Allolactose binds the repressor, which then leaves the operator.",
    "lacZ makes beta-galactosidase, lacY permease and lacA transacetylase.",
    "Low glucose raises cAMP.",
    "The cAMP-CAP complex helps RNA polymerase bind.",
  ],
  production: [
    {"title":"Protein induction","text":"IPTG starts production at the chosen time."},
    {"title":"Blue-white screening","text":"lacZ activity shows which colonies carry an insert."},
    {"title":"Biosensors","text":"Operon parts report the presence of chemicals."},
  ],
  keyPoints: [
    "Negative control by repressor, positive control by CAP.",
    "IPTG is an inducer that is not broken down.",
    "A little basal expression always occurs.",
  ],
  diagram: {
    width: 320,
    height: 252,
    nodes: [
      node('n0', 50, 10, 220, 40, "Repressor", '#3B82F6', "Keeps genes off.", "Binds the operator and hinders transcription.", "LacI.", "Negative control."),
      node('n1', 50, 74, 220, 40, "Inducer", '#EF4444', "Removes the block.", "Changes the repressor's shape.", "Allolactose or IPTG.", "Inducible system."),
      node('n2', 50, 138, 220, 40, "cAMP-CAP", '#F59E0B', "Boosts expression.", "Helps polymerase at the promoter.", "Glucose scarce.", "Catabolite repression."),
      node('n3', 50, 202, 220, 40, "Structural genes", '#10B981', "Make the enzymes.", "One polycistronic mRNA.", "lacZ, lacY, lacA.", "Z splits, Y brings in."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }],
    steps: [
      { title: "Repressor", text: "Keeps genes off. Binds the operator and hinders transcription.", highlight: ['n0'] },
      { title: "Inducer", text: "Removes the block. Changes the repressor's shape.", highlight: ['n1'] },
      { title: "cAMP-CAP", text: "Boosts expression. Helps polymerase at the promoter.", highlight: ['n2'] },
      { title: "Structural genes", text: "Make the enzymes. One polycistronic mRNA.", highlight: ['n3'] },
    ],
  },
};
