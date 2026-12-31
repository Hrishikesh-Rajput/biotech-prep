import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-bioreactors",
  title: "Bioreactors: Stirred Tank, Airlift, Bubble Column, Packed Bed, Fluidized Bed",
  summary: "The vessels in which microbes work, and their parts.",
  what: "A bioreactor or fermenter is a closed vessel where biological reactions run under controlled conditions. It gives a sterile space, mixing, aeration, temperature and pH control, and ports for feed, sampling and harvest. The aim is uniform conditions, good oxygen and heat transfer and low contamination risk. Most are 316L stainless steel. The stirred-tank reactor (STR) is the most common (70-90 percent of industrial fermenters). A motor turns a shaft with Rushton turbine impellers, baffles on the wall stop swirling, a sparger at the bottom releases air that the impeller breaks into small bubbles, and a jacket or coil controls temperature. It gives high oxygen transfer but uses much power and shear can damage fragile cells. The airlift reactor has no stirrer: air in the riser lowers the density, so liquid rises there and falls in the downcomer. It is gentle and suits shear-sensitive cells and single-cell protein. The bubble column is a tall cylinder with a sparger at the base; it is simple with no moving parts but mixes weakly. A packed-bed reactor holds fixed particles carrying immobilized cells or enzymes, and medium flows through it. A fluidized-bed reactor uses fast upward flow to suspend the particles, so it blocks less and mixes better.",
  why: "The reactor type decides oxygen supply, shear, cost and which organisms or immobilized catalysts can be used.",
  history: [
    {"year":"1940s","event":"Large aerated stirred tanks are built for deep-tank penicillin production."},
    {"year":"1970s","event":"ICI builds a 1500 cubic metre pressure-cycle airlift for single-cell protein from methanol."},
    {"year":"1970s","event":"Immobilized glucose isomerase in packed beds begins high-fructose corn syrup production."},
  ],
  now: "Stirred tanks still dominate, while airlift, packed and fluidized beds serve gentle or immobilized systems.",
  how: [
    "STR: the motor turns the shaft and Rushton impellers; baffles break the vortex into up-down mixing.",
    "STR: sterile air from the sparger is chopped into small bubbles by the impeller, giving a large surface for oxygen transfer.",
    "Airlift: air sparged in the riser makes the liquid lighter, so it rises, then flows down the downcomer in a loop (internal draft tube or external loop).",
    "Bubble column: bubbles rising from the base supply oxygen and mixing in a tall vessel.",
    "Packed bed: medium flows through fixed beads with immobilized cells; fluidized bed: faster flow lifts the beads so they float and mix.",
  ],
  production: [
    {"title":"Stirred tank","text":"Penicillin, citric acid, amino acids and recombinant proteins."},
    {"title":"Airlift and bubble column","text":"Single-cell protein, plant cell culture, beer, vinegar and wastewater treatment."},
    {"title":"Packed and fluidized beds","text":"High-fructose syrup with immobilized glucose isomerase; biofilm treatment of sewage."},
  ],
  keyPoints: [
    "STR parts: motor, shaft, impellers, baffles, sparger, jacket, probes, seals.",
    "Baffles prevent a vortex; sparger gives bubbles; impeller breaks them up.",
    "Airlift: density difference between riser and downcomer drives gentle circulation.",
    "Bubble column is the simplest reactor with no moving parts.",
    "Packed bed has fixed particles; fluidized bed has suspended moving particles.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Stirred tank", '#3B82F6', "Impeller, baffles, sparger, jacket.", "Impeller breaks bubbles.", "Penicillin.", "High oxygen transfer, high shear."),
      node('n1', 50, 74, 220, 40, "Airlift", '#EF4444', "No stirrer.", "Riser up, downcomer down.", "SCP, plant cells.", "Low shear."),
      node('n2', 50, 138, 220, 40, "Bubble column", '#F59E0B', "Tall tube with sparger.", "Bubbles give mixing.", "Beer, vinegar.", "Weak mixing."),
      node('n3', 50, 202, 220, 40, "Packed bed", '#10B981', "Fixed beads in a column.", "Medium flows through.", "Glucose isomerase.", "Clogging, pressure drop."),
      node('n4', 50, 266, 220, 40, "Fluidized bed", '#8B5CF6', "Beads suspended by upflow.", "Bed expands.", "Sewage biofilm.", "Bead erosion."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Stirred tank", text: "Impeller, baffles, sparger, jacket. Impeller breaks bubbles.", highlight: ['n0'] },
      { title: "Airlift", text: "No stirrer. Riser up, downcomer down.", highlight: ['n1'] },
      { title: "Bubble column", text: "Tall tube with sparger. Bubbles give mixing.", highlight: ['n2'] },
      { title: "Packed bed", text: "Fixed beads in a column. Medium flows through.", highlight: ['n3'] },
      { title: "Fluidized bed", text: "Beads suspended by upflow. Bed expands.", highlight: ['n4'] },
    ],
  },
};
