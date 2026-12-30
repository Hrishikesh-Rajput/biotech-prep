import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-transcription-inhibitors",
  title: "Inhibitors of Transcription",
  summary: "Chemicals that stop RNA synthesis.",
  what: "Transcription inhibitors are substances that prevent or slow the making of RNA. Some bind RNA polymerase, while others bind the DNA template. Those that act mainly on bacterial enzymes can be used as antibiotics. Others affect human cells too and serve as research tools or anticancer drugs.",
  why: "They show how transcription works and give important medicines.",
  history: [
    {"year":"1940","event":"Actinomycin is isolated by Waksman and Woodruff."},
    {"year":"1950s","event":"Rifamycins are discovered, leading to rifampicin."},
    {"year":"1960s","event":"Alpha-amanitin is found to block eukaryotic RNA polymerase."},
  ],
  now: "Rifampicin remains a core tuberculosis medicine.",
  how: [
    "Rifampicin binds the beta subunit of bacterial RNA polymerase.",
    "Actinomycin D slips into DNA at G-C sites.",
    "Alpha-amanitin from the death cap mushroom binds Pol II.",
    "Streptolydigin slows bacterial elongation.",
  ],
  production: [
    {"title":"Tuberculosis treatment","text":"Rifampicin is used in combination."},
    {"title":"Cancer treatment","text":"Actinomycin D is used for some childhood tumours."},
    {"title":"Research","text":"Actinomycin D is used to measure mRNA half-life."},
  ],
  keyPoints: [
    "Rifampicin blocks early elongation.",
    "Amanita phalloides poisoning damages the liver.",
    "Resistance arises through changes in the beta subunit gene rpoB.",
  ],
  diagram: {
    width: 320,
    height: 200,
    nodes: [
      node('n0', 20, 20, 130, 60, "Rifampicin", '#3B82F6', "Antibacterial.", "Blocks the exit path of new RNA.", "TB therapy.", "Beta subunit."),
      node('n1', 170, 20, 130, 60, "Actinomycin D", '#EF4444', "Binds DNA.", "Intercalates and blocks polymerase.", "Anticancer.", "Affects all cells."),
      node('n2', 20, 110, 130, 60, "Alpha-amanitin", '#F59E0B', "Fungal toxin.", "Stops Pol II movement.", "Death cap mushroom.", "Pol II most sensitive."),
      node('n3', 170, 110, 130, 60, "Streptolydigin", '#10B981', "Elongation blocker.", "Binds bacterial polymerase.", "Research use.", "Differs from rifampicin."),
    ],
    edges: [],
    steps: [
      { title: "Rifampicin", text: "Antibacterial. Blocks the exit path of new RNA.", highlight: ['n0'] },
      { title: "Actinomycin D", text: "Binds DNA. Intercalates and blocks polymerase.", highlight: ['n1'] },
      { title: "Alpha-amanitin", text: "Fungal toxin. Stops Pol II movement.", highlight: ['n2'] },
      { title: "Streptolydigin", text: "Elongation blocker. Binds bacterial polymerase.", highlight: ['n3'] },
    ],
  },
};
