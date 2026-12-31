import { node } from '../../cellbiology/unit4/node';

export default {
  id: "en-purification",
  title: "Purification Methods and Purification Table",
  summary: "Step-by-step purification and how to judge it.",
  what: "Purification removes other proteins and keeps the enzyme active. Salting out uses high ammonium sulphate to make proteins precipitate by their solubility. Cold solvents such as acetone or ethanol also precipitate proteins. Ion-exchange chromatography separates by charge: DEAE is an anion exchanger and CM a cation exchanger, and bound proteins are eluted by a salt or pH gradient. Gel filtration (size exclusion on Sephadex or Sephacryl) separates by size, and large proteins elute first. Affinity chromatography uses a specific ligand such as a substrate analogue, a dye or a His-tag on nickel resin, and elutes with free ligand or imidazole. Hydrophobic interaction chromatography (HIC) binds proteins on phenyl groups at high salt and elutes with falling salt. Progress is recorded in a purification table with total protein, total units, specific activity, purification fold and percent yield. Purification fold = specific activity final / specific activity crude. Percent yield = total units final / total units crude x 100.",
  why: "Different uses need different purity: detergent enzymes are crude but clinical and analytical enzymes need high purity.",
  history: [
    {"year":"1946","event":"Sumner, Northrop and Stanley share the Nobel Prize for crystallising enzymes and virus proteins."},
    {"year":"1959","event":"Porath and Flodin introduce gel filtration with cross-linked dextran."},
    {"year":"1968","event":"Cuatrecasas, Wilchek and Anfinsen describe affinity chromatography."},
  ],
  now: "Recombinant enzymes with His-tags are purified in one step on nickel columns.",
  how: [
    "Start with cheap bulk steps: salting out with ammonium sulphate, then dialysis to remove salt.",
    "Use ion exchange next: bind at low salt, wash, and elute with a rising salt gradient.",
    "Use affinity or HIC for high selectivity; elute with ligand, imidazole or falling salt.",
    "Polish with gel filtration, which also removes aggregates and exchanges the buffer.",
    "Make the table. Specific activity = U / mg. Example: crude 20 000 U in 1000 mg gives 20 U/mg; after ion exchange 14 000 U in 40 mg gives 350 U/mg. Fold = 350 / 20 = 17.5. Yield = 14 000 / 20 000 x 100 = 70 percent.",
    "Final affinity step: 10 000 U in 4 mg gives 2500 U/mg, so fold = 125 and yield = 50 percent.",
  ],
  production: [
    {"title":"Research enzymes","text":"Restriction enzymes and polymerases are purified to remove contaminating nucleases."},
    {"title":"Therapeutic enzymes","text":"Asparaginase and streptokinase are purified to high standard."},
    {"title":"Industrial enzymes","text":"Only partial purification is used to keep cost low."},
  ],
  keyPoints: [
    "Salting out: ammonium sulphate; cheap, stabilising, high solubility.",
    "Ion exchange separates by charge, gel filtration by size, affinity by specific binding, HIC by hydrophobicity.",
    "Purification fold = SA final / SA crude; percent yield = total units final / total units crude x 100.",
    "Each step increases specific activity but loses some yield.",
    "Gel filtration: large molecules elute first.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Crude extract", '#3B82F6', "Starting material.", "Measure total protein and total units.", "1000 mg, 20 000 U.", "Fold 1, yield 100 percent."),
      node('n1', 50, 74, 220, 40, "Salting out", '#EF4444', "Precipitate proteins by salt.", "Add ammonium sulphate, centrifuge, dissolve the pellet.", "3.6 fold.", "Cheap early step."),
      node('n2', 50, 138, 220, 40, "Ion exchange", '#F59E0B', "Separate by charge.", "Bind then elute with salt gradient.", "DEAE column.", "Good capacity."),
      node('n3', 50, 202, 220, 40, "Affinity or HIC", '#10B981', "Select the enzyme.", "Bind a ligand or hydrophobic surface; elute specifically.", "Ni-NTA with His-tag.", "High fold in one step."),
      node('n4', 50, 266, 220, 40, "Gel filtration", '#8B5CF6', "Polish by size.", "Large molecules pass first.", "Sephadex or Sephacryl.", "Last step and buffer exchange."),
      node('n5', 50, 330, 220, 40, "Purification table", '#3B82F6', "Record the progress.", "Calculate SA, fold and yield for each step.", "Fold 125, yield 50 percent.", "Always shown in answers."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Crude extract", text: "Starting material. Measure total protein and total units.", highlight: ['n0'] },
      { title: "Salting out", text: "Precipitate proteins by salt. Add ammonium sulphate, centrifuge, dissolve the pellet.", highlight: ['n1'] },
      { title: "Ion exchange", text: "Separate by charge. Bind then elute with salt gradient.", highlight: ['n2'] },
      { title: "Affinity or HIC", text: "Select the enzyme. Bind a ligand or hydrophobic surface; elute specifically.", highlight: ['n3'] },
      { title: "Gel filtration", text: "Polish by size. Large molecules pass first.", highlight: ['n4'] },
      { title: "Purification table", text: "Record the progress. Calculate SA, fold and yield for each step.", highlight: ['n5'] },
    ],
  },
};
