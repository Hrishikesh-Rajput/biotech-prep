import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ab-subculture",
  title: "Subculture and Trypsinisation",
  summary: "Passaging cells and handling adherent versus suspension cultures.",
  what: "Subculture (passaging) means moving cells from a crowded culture into fresh vessels with fresh medium so that they keep growing. It is done when adherent cells reach about 70 to 90 percent confluence, because crowded cells stop dividing, change shape and may die. Adherent cells stick to the plastic and must be detached first. This is usually done with trypsin, a protease that cuts the adhesion proteins, together with EDTA, which removes calcium and magnesium that cell adhesion needs. Typical use is 0.25 percent trypsin-EDTA at 37 °C for 2 to 5 minutes, watched under a microscope until cells round up. Serum or a trypsin inhibitor then stops the enzyme, because too much trypsin damages cell surface proteins. Suspension cells such as lymphoid lines grow free in the medium and need no trypsin; they are simply diluted or spun down. The split ratio (for example 1:4) tells how much of the cell suspension goes into each new flask, and the passage number counts how many times the line has been subcultured. Cells with a high passage number can drift from the original line, so labs record passage number and limit it.",
  why: "Regular subculture keeps cells healthy, growing and available in the numbers needed for experiments and production.",
  history: [
    {"year":"1907","event":"Ross Harrison grows frog nerve fibres in a hanging drop of lymph, the start of tissue culture."},
    {"year":"1916","event":"Rous and Jones use trypsin to separate cells from tissue and to subculture them."},
    {"year":"1943","event":"Earle establishes the mouse L cell line that grows through repeated subculture."},
  ],
  now: "Gentle enzyme mixtures and non-enzymatic dissociation reagents are common for sensitive cells and for therapy-grade cell production.",
  how: [
    "Observe the flask under the microscope and confirm cells are 70 to 90 percent confluent and free of contamination.",
    "Remove the old medium and rinse the monolayer with calcium and magnesium-free PBS to remove serum, which blocks trypsin.",
    "Add warm trypsin-EDTA, incubate at 37 °C for 2 to 5 minutes and tap gently until cells detach and look round.",
    "Add medium containing serum to neutralise the trypsin, then pipette up and down to break clumps into single cells.",
    "Centrifuge if needed, resuspend, count the cells and seed new flasks by the split ratio. Example: a 1:4 split puts 1 mL of suspension plus 3 mL of fresh medium in each new vessel, or seeds at a chosen density.",
    "Label with cell name, date and passage number, and return to the CO2 incubator. Suspension cells: just dilute the culture with fresh medium to the seeding density.",
  ],
  production: [
    {"title":"Maintaining cell lines","text":"Routine passaging keeps HeLa, Vero and CHO available for years."},
    {"title":"Experiments and assays","text":"Cells are detached and counted to give equal numbers per well."},
    {"title":"Production","text":"Seed trains of cells are expanded stepwise before going into a large bioreactor."},
  ],
  keyPoints: [
    "Trypsin cuts adhesion proteins; EDTA chelates calcium and magnesium.",
    "Serum or soybean trypsin inhibitor stops trypsin; over-trypsinisation damages cells.",
    "Adherent cells need detaching; suspension cells are simply diluted.",
    "Passage number counts subcultures; split ratio is the dilution at each passage.",
    "Subculture at 70 to 90 percent confluence, before cells stop dividing.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Check confluence", '#3B82F6', "Cells cover most of the surface.", "Look under an inverted microscope.", "70 to 90 percent covered.", "Never wait for full crowding."),
      node('n1', 50, 74, 220, 40, "Wash with PBS", '#EF4444', "Removes serum and old medium.", "Rinse the monolayer once or twice.", "Ca and Mg-free PBS.", "Serum would block trypsin."),
      node('n2', 50, 138, 220, 40, "Trypsin-EDTA", '#F59E0B', "Detaches adherent cells.", "37 °C for 2 to 5 minutes.", "0.25 percent trypsin.", "EDTA removes Ca and Mg."),
      node('n3', 50, 202, 220, 40, "Neutralise", '#10B981', "Stops the enzyme.", "Add serum medium and pipette.", "Single-cell suspension.", "Trypsin must not stay too long."),
      node('n4', 50, 266, 220, 40, "Split and seed", '#8B5CF6', "Spread cells into new flasks.", "Use the split ratio.", "1:4 split.", "Record the passage number."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Check confluence", text: "Cells cover most of the surface. Look under an inverted microscope.", highlight: ['n0'] },
      { title: "Wash with PBS", text: "Removes serum and old medium. Rinse the monolayer once or twice.", highlight: ['n1'] },
      { title: "Trypsin-EDTA", text: "Detaches adherent cells. 37 °C for 2 to 5 minutes.", highlight: ['n2'] },
      { title: "Neutralise", text: "Stops the enzyme. Add serum medium and pipette.", highlight: ['n3'] },
      { title: "Split and seed", text: "Spread cells into new flasks. Use the split ratio.", highlight: ['n4'] },
    ],
  },
};
