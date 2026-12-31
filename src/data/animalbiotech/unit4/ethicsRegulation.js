import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ab-ethics-regulation",
  title: "Ethics, Animal Welfare, Biosafety and Patenting",
  summary: "Rules for humane animal use, safe work with organisms, and patents on animals.",
  what: "Ethics asks whether a use of animals or cells is justified and humane. In India the Prevention of Cruelty to Animals Act 1960 set up the Committee for the Purpose of Control and Supervision of Experiments on Animals (CPCSEA) in 1964. The Breeding of and Experiments on Animals (Control and Supervision) Rules 1998 require each institute to register with CPCSEA and form an Institutional Animal Ethics Committee (IAEC), which approves every experiment and the animals needed. The 3Rs, replacement, reduction and refinement, and the Five Freedoms of animal welfare guide the work. Biosafety rules cover work with genetically modified organisms: the Institutional Biosafety Committee (IBSC), the Review Committee on Genetic Manipulation (RCGM) of DBT, and the Genetic Engineering Appraisal Committee (GEAC) under the Environment Protection Act 1986. Labs work at biosafety levels BSL-1 to BSL-4 according to the risk of the agent. On patenting, the Harvard oncomouse was the first animal patent, granted in the US in 1988, but Indian Patents Act Section 3(j) does not allow patents on animals or plants as a whole, though microorganisms and cell lines may be patentable.",
  why: "Rules protect animals, workers and the environment and keep public trust in biotechnology.",
  history: [
    {"year":"1959","event":"Russell and Burch propose the 3Rs for humane experimental technique."},
    {"year":"1964","event":"CPCSEA is set up in India under the Prevention of Cruelty to Animals Act 1960."},
    {"year":"1988","event":"The Harvard oncomouse becomes the first patented animal in the United States."},
  ],
  now: "Ethical review is required for every animal experiment in recognised Indian institutes, and many journals demand it.",
  how: [
    "The researcher writes a protocol that states aim, species, number of animals and pain level.",
    "The Institutional Animal Ethics Committee reviews and approves the protocol.",
    "The institute is registered with CPCSEA, which inspects animal houses and sends a nominee to the IAEC.",
    "The experiment uses refinement, humane endpoints and trained staff, with records kept.",
    "Work with modified organisms also needs IBSC and, where needed, RCGM and GEAC approval, and any patent follows the national patent law.",
  ],
  production: [
    {"title":"Animal houses","text":"CPCSEA registration sets standards for housing, food and care."},
    {"title":"Biosafety control","text":"BSL levels and IBSC approval keep GM work contained."},
    {"title":"Patent decisions","text":"Section 3(j) blocks animal patents in India while cell lines can be protected."},
  ],
  keyPoints: [
    "CPCSEA was set up in 1964 under the PCA Act 1960; each institute has an IAEC.",
    "The 3Rs are replacement, reduction and refinement.",
    "The Five Freedoms are freedom from hunger and thirst, discomfort, pain and injury, fear and distress, and freedom to show normal behaviour.",
    "Biosafety bodies: IBSC at the institute, RCGM at DBT and GEAC under the Environment Protection Act.",
    "Harvard oncomouse was the first animal patent; Section 3(j) of the Indian Patents Act excludes animals.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Researcher protocol", '#3B82F6', "Plan of the experiment.", "Aim, species, numbers and pain level.", "Mouse toxicity study.", "Justify the number of animals."),
      node('n1', 50, 74, 220, 40, "IAEC review", '#EF4444', "Local ethics committee checks it.", "Members include a CPCSEA nominee.", "Approval or changes asked.", "No animal work without approval."),
      node('n2', 50, 138, 220, 40, "CPCSEA", '#F59E0B', "National supervising body.", "Registers and inspects facilities.", "Animal house registration.", "Set up in 1964."),
      node('n3', 50, 202, 220, 40, "Biosafety committees", '#10B981', "Check GM and risky work.", "IBSC then RCGM then GEAC.", "GM animal experiment.", "Biosafety levels BSL-1 to BSL-4."),
      node('n4', 50, 266, 220, 40, "Patent office", '#8B5CF6', "Decides on patents.", "Applies the Patents Act.", "Cell line patent.", "Animals not patentable in India."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Researcher protocol", text: "Plan of the experiment. Aim, species, numbers and pain level.", highlight: ['n0'] },
      { title: "IAEC review", text: "Local ethics committee checks it. Members include a CPCSEA nominee.", highlight: ['n1'] },
      { title: "CPCSEA", text: "National supervising body. Registers and inspects facilities.", highlight: ['n2'] },
      { title: "Biosafety committees", text: "Check GM and risky work. IBSC then RCGM then GEAC.", highlight: ['n3'] },
      { title: "Patent office", text: "Decides on patents. Applies the Patents Act.", highlight: ['n4'] },
    ],
  },
};
