import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bp-cell-disruption-separation",
  title: "Cell Disruption and Solid-Liquid Separation",
  summary: "Breaking cells open and removing cells and debris from the broth.",
  what: "Downstream processing is everything done after the fermenter to turn broth into a pure product. The first stage is to separate cells from the liquid (if the product is outside the cell) or to break the cells open (if the product is inside, such as an enzyme or recombinant protein). Mechanical disruption includes the high-pressure homogenizer (cell slurry forced through a narrow valve at about 500 to 1500 bar, so shear, impact and sudden pressure drop break the wall), the bead mill (a stirred chamber of glass beads about 0.1 to 1 mm wide that crush cells; good for yeast and fungi) and sonication (ultrasound above 20 kHz makes bubbles that collapse and tear cells; suited to small lab volumes because it heats the sample). Non-mechanical methods include enzymes such as lysozyme, which cuts the beta-1,4 bond between NAM and NAG in peptidoglycan (works best on Gram-positive bacteria; EDTA helps for Gram-negative), osmotic shock, freeze-thaw, detergents and alkali. Cells and debris are then removed by filtration (conventional dead-end filtration with filter aid such as diatomaceous earth, or a rotary vacuum drum filter), centrifugation, flocculation (polymers or salts make small cells clump into large flocs) and flotation (air bubbles carry the particles to the surface). Settling speed of a particle is given by Stokes law: v = d^2 (rho_p - rho_l) g / (18 mu), where d is particle diameter (m), rho_p and rho_l are particle and liquid densities (kg per m3), g is acceleration (9.81 m per s2) and mu is viscosity (Pa s). In a centrifuge g is replaced by omega^2 r, so settling is faster by a factor G = omega^2 r / g.",
  why: "Recovery cost starts here: choosing a gentle, efficient disruption and a good separation protects the product and sets the load on every later step.",
  history: [
    {"year":"1899","event":"Auguste Gaulin patents the high-pressure homogenizer, first used for milk."},
    {"year":"1922","event":"Alexander Fleming describes lysozyme, an enzyme that dissolves bacterial cell walls."},
    {"year":"1950s","event":"The French pressure cell and the bead mill become standard tools for breaking microbial cells in the lab."},
  ],
  now: "Large plants use high-pressure homogenizers and disc-stack centrifuges, while hollow-fibre filters increasingly replace centrifuges for clarifying broth.",
  how: [
    "Decide if the product is extracellular (skip disruption) or intracellular (disrupt first). Choose the method by cell type: bacteria and yeast need strong mechanical force; mammalian cells lyse easily.",
    "Mechanical disruption: pass a cooled slurry through a homogenizer valve (500 to 1500 bar), or shake with beads in a bead mill, or sonicate in short pulses on ice. Cooling is needed because disruption makes heat.",
    "Non-mechanical disruption: add lysozyme (with EDTA for Gram-negative cells), or use osmotic shock, detergent or freeze-thaw; these are gentler but slower and costlier at large scale.",
    "Remove cells and debris by centrifugation, dead-end or drum filtration with filter aid, or flocculate first so the particles settle or filter faster; flotation uses air bubbles to lift particles.",
    "Worked example (Stokes law): yeast cell d = 5 micrometre = 5 x 10^-6 m, rho_p = 1100, rho_l = 1000 kg per m3, mu = 0.001 Pa s. v = (25 x 10^-12 x 100 x 9.81) / (18 x 0.001) = 1.36 x 10^-6 m per s, about 4.9 mm per hour, far too slow. At 10000 g the speed is 10000 times larger, about 13.6 mm per s, so a centrifuge is used.",
  ],
  production: [
    {"title":"Enzyme and protein recovery","text":"Intracellular products such as recombinant proteins and yeast enzymes are released by homogenizer or bead mill before purification."},
    {"title":"Broth clarification","text":"Antibiotic and enzyme broths are cleared of mycelium with rotary vacuum filters or centrifuges."},
    {"title":"Wastewater and cell harvest","text":"Flocculation and flotation harvest algae and treat effluent cheaply."},
  ],
  keyPoints: [
    "Mechanical: high-pressure homogenizer, bead mill, sonication. Non-mechanical: lysozyme, osmotic shock, freeze-thaw, detergents.",
    "Lysozyme cuts the beta-1,4 link between NAM and NAG; EDTA is added for Gram-negative cells.",
    "Stokes law: v = d^2 (rho_p - rho_l) g / (18 mu); settling is faster for large, dense particles and slow in viscous liquids.",
    "Centrifuge: replace g by omega^2 r; the G factor = omega^2 r / g.",
    "Flocculation clumps cells into flocs; flotation floats particles with air bubbles; filter aid (diatomaceous earth) keeps cakes porous.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Homogenizer", '#3B82F6', "Slurry forced through a narrow valve.", "500 to 1500 bar; shear and pressure drop.", "Yeast and E. coli at industrial scale.", "Cool the slurry; heat damages protein."),
      node('n1', 170, 20, 130, 60, "Bead mill", '#EF4444', "Beads crush cells in a stirred chamber.", "Glass beads 0.1 to 1 mm.", "Yeast, fungi, algae.", "Good for tough walls."),
      node('n2', 20, 110, 130, 60, "Sonication", '#F59E0B', "Ultrasound bursts cells.", "Cavitation bubbles collapse.", "Small lab samples.", "Heating limits scale-up."),
      node('n3', 170, 110, 130, 60, "Lysozyme", '#10B981', "Enzyme digests peptidoglycan.", "Cuts NAM-NAG bond.", "Gram-positive bacteria.", "EDTA for Gram-negative."),
      node('n4', 20, 200, 130, 60, "Centrifugation", '#8B5CF6', "Spin to settle cells.", "Stokes law with omega^2 r.", "Disc-stack separator.", "Quote the Stokes equation."),
      node('n5', 170, 200, 130, 60, "Floc and flotation", '#3B82F6', "Clump or float particles.", "Polymers; air bubbles.", "Broth and effluent.", "Know both are helpers."),
    ],
    edges: [],
    steps: [
      { title: "Homogenizer", text: "Slurry forced through a narrow valve. 500 to 1500 bar; shear and pressure drop.", highlight: ['n0'] },
      { title: "Bead mill", text: "Beads crush cells in a stirred chamber. Glass beads 0.1 to 1 mm.", highlight: ['n1'] },
      { title: "Sonication", text: "Ultrasound bursts cells. Cavitation bubbles collapse.", highlight: ['n2'] },
      { title: "Lysozyme", text: "Enzyme digests peptidoglycan. Cuts NAM-NAG bond.", highlight: ['n3'] },
      { title: "Centrifugation", text: "Spin to settle cells. Stokes law with omega^2 r.", highlight: ['n4'] },
      { title: "Floc and flotation", text: "Clump or float particles. Polymers; air bubbles.", highlight: ['n5'] },
    ],
  },
};
