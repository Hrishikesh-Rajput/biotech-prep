import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bp-bioreactor-types",
  title: "Bioreactor Types and Parts of a Stirred Tank",
  summary: "The vessels that grow cells and the main parts of a stirred tank reactor.",
  what: "A bioreactor is a vessel that gives living cells or enzymes a controlled environment so that a product can be made. The most common type is the stirred tank reactor (STR), where an impeller mixes the liquid and a sparger adds air as bubbles. Its main parts are the tank, motor and shaft, impeller, baffles, sparger, jacket or coil for heat exchange, and ports for the sensors, sampling, feed, acid, base and antifoam. In a pneumatic reactor there is no impeller: the bubble column is a tall tube where rising gas mixes the liquid, and the airlift reactor adds a draught tube so that liquid circulates between a gassed riser and an ungassed downcomer. Packed bed reactors hold immobilised cells or enzymes on a fixed support while the medium flows through, and fluidised bed reactors use upward flow to keep small particles suspended. Membrane reactors keep cells or enzymes behind a hollow fibre or flat membrane, and photobioreactors (tubular or flat panel) expose algae to light. The choice depends on oxygen demand, shear sensitivity, viscosity, cost and whether the catalyst is free or immobilised.",
  why: "The reactor type decides mixing, oxygen supply, shear on cells and cost, so it must suit the organism and product.",
  history: [
    {"year":"1940s","event":"Large aerated stirred tanks are developed for submerged penicillin production."},
    {"year":"1970s","event":"Large airlift pressure cycle fermenters are built for single cell protein."},
    {"year":"1950","event":"Rushton and co-workers publish power data for the flat blade turbine used in most stirred tanks."},
  ],
  now: "Single use plastic bags and stirred glass or steel tanks are standard for pharma cell culture and microbial fermentation.",
  how: [
    "Choose the catalyst form: free cells, flocs, or immobilised cells or enzyme.",
    "Check the oxygen demand and the shear tolerance of the cells.",
    "For high oxygen demand and robust cells pick a stirred tank with sparger and baffles.",
    "For shear sensitive cells or low power cost pick a bubble column or airlift.",
    "For immobilised catalyst pick a packed or fluidised bed, and for cell retention a membrane reactor.",
    "Fit ports and sensors for temperature, pH, dissolved oxygen, foam and feeds.",
  ],
  production: [
    {"title":"STR in industry","text":"Antibiotics, enzymes, amino acids and recombinant proteins are made in aerated stirred tanks from litres to hundreds of cubic metres."},
    {"title":"Airlift and bubble column","text":"Used for single cell protein, effluent treatment and shear sensitive plant or animal cells."},
    {"title":"Packed bed and membrane","text":"Immobilised enzymes convert substrates in packed beds, and hollow fibre units grow dense mammalian cell cultures."},
  ],
  keyPoints: [
    "STR parts: impeller, baffles, sparger, jacket, shaft, motor and ports.",
    "Baffles (usually four, width about one tenth of tank diameter) stop vortex formation and improve mixing.",
    "Airlift circulation is driven by the gas holdup difference between riser and downcomer.",
    "Packed bed has a fixed catalyst; fluidised bed keeps particles suspended by upflow.",
    "Photobioreactors are used for algae because light, not oxygen, is the limiting input.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Impeller", '#3B82F6', "Stirring blade on the shaft.", "Breaks bubbles and mixes the liquid.", "Rushton turbine.", "Impeller diameter is about one third of tank diameter."),
      node('n1', 50, 74, 220, 40, "Baffles", '#EF4444', "Flat strips fixed to the tank wall.", "Break the swirl flow and prevent a vortex.", "Four strips at 90 degrees.", "Without baffles mixing is poor and gas is lost."),
      node('n2', 50, 138, 220, 40, "Sparger", '#F59E0B', "Air inlet at the bottom.", "Releases fine bubbles under the impeller.", "Ring or sintered sparger.", "Gives the oxygen supply."),
      node('n3', 50, 202, 220, 40, "Jacket or coil", '#10B981', "Heat exchange surface.", "Cooling water or steam flows through it.", "Jacketed vessel.", "Removes metabolic heat."),
      node('n4', 50, 266, 220, 40, "Ports and probes", '#8B5CF6', "Openings in the top plate.", "Hold sensors, sampling, feed and addition lines.", "pH, DO and temperature probes.", "Needs sterile seals."),
      node('n5', 50, 330, 220, 40, "Airlift and others", '#3B82F6', "Pneumatic and immobilised cell reactors.", "Gas, upflow or a membrane gives mixing or retention.", "Airlift, packed bed, hollow fibre.", "Compare shear, cost and oxygen supply."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Impeller", text: "Stirring blade on the shaft. Breaks bubbles and mixes the liquid.", highlight: ['n0'] },
      { title: "Baffles", text: "Flat strips fixed to the tank wall. Break the swirl flow and prevent a vortex.", highlight: ['n1'] },
      { title: "Sparger", text: "Air inlet at the bottom. Releases fine bubbles under the impeller.", highlight: ['n2'] },
      { title: "Jacket or coil", text: "Heat exchange surface. Cooling water or steam flows through it.", highlight: ['n3'] },
      { title: "Ports and probes", text: "Openings in the top plate. Hold sensors, sampling, feed and addition lines.", highlight: ['n4'] },
      { title: "Airlift and others", text: "Pneumatic and immobilised cell reactors. Gas, upflow or a membrane gives mixing or retention.", highlight: ['n5'] },
    ],
  },
};
