import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ab-toxicity-screening",
  title: "Cell Culture in Toxicity Testing, Cancer Research and Drug Screening",
  summary: "Using cultured cells to test chemicals and drugs, and replace animal tests.",
  what: "Cultured cells let scientists test how a chemical or drug affects living cells without using a whole animal. In cytotoxicity tests, cells are grown in 96-well plates, exposed to different doses and then checked for survival. The MTT assay uses a yellow dye that living cells turn into purple formazan, and the colour is read at about 570 nm. Percentage viability equals absorbance of treated cells divided by absorbance of control cells times 100. The dose that kills half of the cells is the IC50. In cancer research, tumour cell lines such as HeLa and MCF-7 are used to screen drugs, and the NCI-60 panel tests compounds against 60 cancer lines. High-throughput screening uses robots to test thousands of compounds in 384-well plates. The 3Rs of Russell and Burch (replace, reduce, refine) drive alternatives such as reconstructed human skin for irritation tests, 3D spheroids and organ-on-chip devices.",
  why: "It gives cheaper, faster and more humane safety and efficacy data than animal testing.",
  history: [
    {"year":"1959","event":"Russell and Burch publish the 3Rs principle of replacement, reduction and refinement."},
    {"year":"1983","event":"Mosmann describes the MTT assay for cell viability."},
    {"year":"2014","event":"India bans animal testing for cosmetics and the import of animal-tested cosmetics."},
  ],
  now: "Human cell models, organoids and organ-on-chip systems are increasingly accepted by regulators instead of animal tests.",
  how: [
    "Seed cells in a multi-well plate and let them attach.",
    "Add the test compound in a range of doses, with untreated control wells.",
    "Incubate for a set time, such as 24 to 72 hours.",
    "Add the assay reagent, such as MTT, and read the colour in a plate reader.",
    "Calculate percentage viability and plot dose against viability to find the IC50.",
  ],
  production: [
    {"title":"Cytotoxicity","text":"MTT and similar assays give the toxic dose of a chemical."},
    {"title":"Cancer drug screening","text":"NCI-60 and tumour lines show which drugs kill cancer cells."},
    {"title":"Alternatives to animals","text":"Reconstructed human epidermis tests skin irritation without rabbits."},
  ],
  keyPoints: [
    "MTT is reduced by living cells to purple formazan, read near 570 nm.",
    "Percentage viability = (A treated / A control) x 100; example 0.45 / 0.90 x 100 = 50 per cent.",
    "IC50 is the dose that gives 50 per cent inhibition.",
    "The 3Rs are replace, reduce and refine.",
    "NCI-60 is a panel of 60 human cancer cell lines.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Seed cells", '#3B82F6', "Cells placed in the plate.", "Pipette equal numbers per well.", "96-well plate.", "Same density in each well."),
      node('n1', 50, 74, 220, 40, "Add compound", '#EF4444', "Test chemical added.", "Serial dilutions plus controls.", "Drug at several doses.", "Control wells show 100 per cent viability."),
      node('n2', 50, 138, 220, 40, "Incubate", '#F59E0B', "Cells exposed to the compound.", "37 degrees C with 5 per cent CO2 for 24 to 72 hours.", "CO2 incubator.", "Time is fixed for all wells."),
      node('n3', 50, 202, 220, 40, "Add reagent", '#10B981', "Viability dye added.", "MTT turns into formazan in live cells.", "Purple wells.", "Dead cells stay colourless."),
      node('n4', 50, 266, 220, 40, "Read plate", '#8B5CF6', "Colour is measured.", "Plate reader at about 570 nm.", "Absorbance values.", "Higher absorbance means more live cells."),
      node('n5', 50, 330, 220, 40, "Analyse", '#3B82F6', "Results are calculated.", "Viability and dose-response curve.", "IC50 value.", "Plot viability against log dose."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Seed cells", text: "Cells placed in the plate. Pipette equal numbers per well.", highlight: ['n0'] },
      { title: "Add compound", text: "Test chemical added. Serial dilutions plus controls.", highlight: ['n1'] },
      { title: "Incubate", text: "Cells exposed to the compound. 37 degrees C with 5 per cent CO2 for 24 to 72 hours.", highlight: ['n2'] },
      { title: "Add reagent", text: "Viability dye added. MTT turns into formazan in live cells.", highlight: ['n3'] },
      { title: "Read plate", text: "Colour is measured. Plate reader at about 570 nm.", highlight: ['n4'] },
      { title: "Analyse", text: "Results are calculated. Viability and dose-response curve.", highlight: ['n5'] },
    ],
  },
};
