import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-replication-models",
  title: "Models of Replication",
  summary: "How Meselson and Stahl settled how DNA is copied.",
  what: "A replication model describes how the old strands of DNA are shared between the two new molecules. Three models were proposed: conservative, semi-conservative and dispersive. Experiments showed that replication is semi-conservative, meaning each new double helix has one parental strand and one newly made strand. This gives accurate copying because each old strand is a template.",
  why: "It is the classic example of testing competing ideas with one clear experiment.",
  history: [
    {"year":"1953","event":"Watson and Crick suggest each strand could be a template."},
    {"year":"1958","event":"Meselson and Stahl prove semi-conservative replication."},
    {"year":"1958","event":"Taylor's experiments on bean chromosomes support the same model in eukaryotes."},
  ],
  now: "Heavy and labelled nucleotides are still used to measure DNA synthesis.",
  how: [
    "E. coli was grown for many generations in heavy nitrogen-15.",
    "It was then moved to medium with normal nitrogen-14.",
    "DNA was separated by caesium chloride density gradient centrifugation.",
    "After one generation there was one band of intermediate density.",
    "After two generations there were intermediate and light bands.",
  ],
  production: [
    {"title":"Cell proliferation tests","text":"Labelled nucleotides show which cells are copying DNA."},
    {"title":"Isotope tracing","text":"Heavy isotopes follow molecules in metabolism."},
    {"title":"Teaching","text":"The design is a model for controlled experiments."},
  ],
  keyPoints: [
    "Semi-conservative: one old, one new.",
    "One generation rules out the conservative model.",
    "Two generations rule out the dispersive model.",
  ],
  diagram: {
    width: 320,
    height: 188,
    nodes: [
      node('n0', 50, 10, 220, 40, "Grown in N-15", '#3B82F6', "All DNA is heavy.", "Bacteria build bases from the heavy nitrogen.", "Band low in the tube.", "Generation 0."),
      node('n1', 50, 74, 220, 40, "First generation", '#EF4444', "All DNA is intermediate.", "Each molecule has one heavy and one light strand.", "A single middle band.", "Rejects conservative."),
      node('n2', 50, 138, 220, 40, "Second generation", '#F59E0B', "Half intermediate, half light.", "Old strands are kept intact.", "Two bands.", "Rejects dispersive."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }],
    steps: [
      { title: "Grown in N-15", text: "All DNA is heavy. Bacteria build bases from the heavy nitrogen.", highlight: ['n0'] },
      { title: "First generation", text: "All DNA is intermediate. Each molecule has one heavy and one light strand.", highlight: ['n1'] },
      { title: "Second generation", text: "Half intermediate, half light. Old strands are kept intact.", highlight: ['n2'] },
    ],
  },
};
