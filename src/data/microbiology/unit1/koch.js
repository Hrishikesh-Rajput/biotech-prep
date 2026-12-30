import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mc-koch",
  title: "Germ Theory and Koch's Postulates",
  summary: "Proving that a microbe causes a disease.",
  what: "The germ theory states that specific microorganisms cause specific diseases. Koch's postulates are four conditions used to show that a particular organism causes a particular disease. They require finding it in the sick, growing it pure, reproducing the disease and recovering it again. They have limits, because some pathogens cannot be grown and some carriers show no illness.",
  why: "It gave medicine a method for finding the cause of infections.",
  history: [
    {"year":"1876","event":"Koch studies the life cycle of the anthrax bacterium."},
    {"year":"1884","event":"Friedrich Loeffler publishes the postulates in a clear form."},
    {"year":"1988","event":"Stanley Falkow proposes molecular Koch's postulates for virulence genes."},
  ],
  now: "Genetic methods are used to link microbes to disease when culture fails.",
  how: [
    "The organism is present in every case of the disease.",
    "It is isolated and grown in pure culture.",
    "The culture causes the disease in a healthy susceptible host.",
    "The same organism is isolated again from that host.",
  ],
  production: [
    {"title":"Outbreak study","text":"New pathogens are confirmed as causes."},
    {"title":"Vaccine work","text":"The right organism must be targeted."},
    {"title":"Food safety","text":"Sources of illness are traced."},
  ],
  keyPoints: [
    "Viruses need living cells, so they cannot grow on ordinary media.",
    "Mycobacterium leprae has not been grown in ordinary artificial media.",
    "Asymptomatic carriers break the first postulate.",
  ],
  diagram: {
    width: 320,
    height: 252,
    nodes: [
      node('n0', 50, 10, 220, 40, "Find it", '#3B82F6', "Present in all cases.", "Examine diseased tissue.", "Anthrax rods in blood.", "Absent in healthy, ideally."),
      node('n1', 50, 74, 220, 40, "Grow it", '#EF4444', "Pure culture.", "Isolate on media.", "Single colonies.", "No mixtures."),
      node('n2', 50, 138, 220, 40, "Infect", '#F59E0B', "Disease reproduced.", "Inoculate a susceptible host.", "Laboratory animal.", "Same symptoms."),
      node('n3', 50, 202, 220, 40, "Recover it", '#10B981', "Same organism again.", "Isolate and compare.", "Identical culture.", "Completes the proof."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }],
    steps: [
      { title: "Find it", text: "Present in all cases. Examine diseased tissue.", highlight: ['n0'] },
      { title: "Grow it", text: "Pure culture. Isolate on media.", highlight: ['n1'] },
      { title: "Infect", text: "Disease reproduced. Inoculate a susceptible host.", highlight: ['n2'] },
      { title: "Recover it", text: "Same organism again. Isolate and compare.", highlight: ['n3'] },
    ],
  },
};
