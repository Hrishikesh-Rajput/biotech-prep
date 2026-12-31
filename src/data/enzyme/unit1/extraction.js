import { node } from '../../cellbiology/unit4/node';

export default {
  id: "en-extraction",
  title: "Extraction and Cell Disruption",
  summary: "Releasing the enzyme and getting a clean concentrated extract.",
  what: "Extraction is the first step of recovery for intracellular enzymes. Cells are harvested by centrifugation or filtration and then broken open. Mechanical disruption uses bead mills, high-pressure homogenisers, sonication and the French press. Non-mechanical disruption uses lysozyme (for bacterial walls), detergents, osmotic shock, freeze-thaw, or solvents. The choice depends on the cell wall: Gram-negative bacteria break easily, yeast and moulds need bead milling, and Gram-positive bacteria need lysozyme. After breakage the extract is cloudy with debris, which is removed by centrifugation, or by filtration. Nucleic acids make the extract viscous and are removed with streptomycin sulphate, polyethyleneimine or protamine sulphate, or digested with DNase. The clarified extract is then concentrated by ultrafiltration, vacuum evaporation, precipitation or freeze-drying. Everything is done cold, in buffer, often with protease inhibitors, reducing agents and EDTA to protect the enzyme.",
  why: "Poor extraction loses activity early, and nothing later can bring it back.",
  history: [
    {"year":"1897","event":"Buchner grinds yeast with sand and kieselguhr and presses out active juice."},
    {"year":"1922","event":"Alexander Fleming discovers lysozyme, later used to break bacterial walls."},
    {"year":"1950s","event":"Aqueous two-phase systems with polyethylene glycol and dextran are developed for protein partition."},
  ],
  now: "High-pressure homogenisers are standard in industry for large volumes.",
  how: [
    "Harvest cells by centrifugation or microfiltration and suspend them in cold buffer.",
    "Break the cells by bead mill, homogeniser, sonication or lysozyme depending on the wall.",
    "Remove debris by centrifugation or filtration to get a clarified extract.",
    "Precipitate or digest nucleic acids, for example with streptomycin sulphate, polyethyleneimine or DNase.",
    "Concentrate by ultrafiltration, vacuum evaporation or precipitation; keep everything at 4 degrees C.",
  ],
  production: [
    {"title":"Intracellular enzymes","text":"Glucose isomerase and asparaginase are recovered after cell breakage."},
    {"title":"Laboratory preparation","text":"Sonication and lysozyme prepare small extracts from E. coli."},
    {"title":"Large scale","text":"Bead mills and homogenisers process tonnes of yeast."},
  ],
  keyPoints: [
    "Mechanical methods: bead mill, high-pressure homogeniser, sonication, French press.",
    "Non-mechanical methods: lysozyme, detergent, osmotic shock, freeze-thaw, solvents.",
    "Nucleic acids raise viscosity; remove with streptomycin, polyethyleneimine, protamine or DNase.",
    "Heat generated during breakage can denature the enzyme, so cool the extract.",
    "Concentration methods: ultrafiltration, evaporation, precipitation, freeze-drying.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Harvest cells", '#3B82F6', "Collect cells from the broth.", "Centrifuge or microfilter.", "Yeast paste.", "Starts the recovery."),
      node('n1', 50, 74, 220, 40, "Disrupt cells", '#EF4444', "Break walls and membranes.", "Bead mill, homogeniser, sonication or lysozyme.", "E. coli by sonication.", "Choose by cell type."),
      node('n2', 50, 138, 220, 40, "Remove debris", '#F59E0B', "Take out walls and fragments.", "Centrifuge or filter.", "Supernatant is kept.", "Gives a clarified extract."),
      node('n3', 50, 202, 220, 40, "Remove nucleic acids", '#10B981', "Lower viscosity.", "Streptomycin, polyethyleneimine or DNase.", "Add and centrifuge.", "Helps later columns."),
      node('n4', 50, 266, 220, 40, "Concentrate", '#8B5CF6', "Reduce volume.", "Ultrafiltration or precipitation.", "10 times concentration.", "Prepares for purification."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Harvest cells", text: "Collect cells from the broth. Centrifuge or microfilter.", highlight: ['n0'] },
      { title: "Disrupt cells", text: "Break walls and membranes. Bead mill, homogeniser, sonication or lysozyme.", highlight: ['n1'] },
      { title: "Remove debris", text: "Take out walls and fragments. Centrifuge or filter.", highlight: ['n2'] },
      { title: "Remove nucleic acids", text: "Lower viscosity. Streptomycin, polyethyleneimine or DNase.", highlight: ['n3'] },
      { title: "Concentrate", text: "Reduce volume. Ultrafiltration or precipitation.", highlight: ['n4'] },
    ],
  },
};
