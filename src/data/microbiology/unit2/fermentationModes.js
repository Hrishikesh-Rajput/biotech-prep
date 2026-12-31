import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-fermentation-modes",
  title: "Batch, Fed-Batch, Continuous, Chemostat and Turbidostat",
  summary: "How a culture is fed and harvested, and the dilution rate D = F/V.",
  what: "The mode of operation decides how nutrients enter and cells leave a fermenter. A batch culture is a closed system: medium is sterilized, inoculated and left to run through lag, log, stationary and death phases until harvest. It is simple and safe from contamination but has down-time between runs. A fed-batch culture is fed concentrated nutrient during the run but nothing is removed, so the volume rises. Slow feeding keeps the substrate low, which avoids substrate inhibition (the Crabtree effect in baker's yeast) and catabolite repression (of penicillin synthesis). A continuous culture has fresh medium added and spent culture removed at the same rate, so volume and conditions stay constant at a steady state. A chemostat holds the flow rate F constant, so the dilution rate is D = F/V, where F is flow in L per hour and V is culture volume in L, giving D in per hour. At steady state the growth rate equals the dilution rate (mu = D), and one limiting nutrient controls cell density. If D exceeds mu max the cells are washed out. A turbidostat instead holds cell density constant with a light sensor that switches on the feed, so no nutrient is limiting and cells grow near mu max.",
  why: "Choosing the mode controls productivity, product quality and the risk of contamination or strain loss.",
  history: [
    {"year":"1950","event":"Monod and, separately, Novick and Szilard describe the chemostat."},
    {"year":"1900s","event":"Incremental sugar feeding is introduced for baker's yeast to stop alcohol formation."},
    {"year":"1950s","event":"Fed-batch penicillin fermentation with slow feeding of glucose or lactose becomes standard."},
  ],
  now: "Fed-batch is the main industrial mode today, while chemostats and turbidostats are research tools and used in waste treatment.",
  how: [
    "Batch: fill, sterilize, inoculate, run through the growth phases, then harvest and clean.",
    "Fed-batch: start with a small volume, then pump concentrated feed at a set rate so that S stays low and volume slowly rises.",
    "Chemostat: pump medium at constant F and withdraw culture at the same rate, so V stays constant and the culture reaches steady state with mu = D.",
    "Turbidostat: a light sensor measures turbidity; when it rises above the set point the feed pump switches on and dilutes the culture.",
    "Worked example: a chemostat has V = 500 L and F = 50 L per h. D = F/V = 50/500 = 0.10 per h, the residence time is 1/D = 10 h and the doubling time is 0.693/0.10 = 6.9 h. If mu max is 0.4 per h, D is well below it and there is no washout.",
  ],
  production: [
    {"title":"Fed-batch processes","text":"Penicillin, baker's yeast, recombinant proteins and vitamin B12."},
    {"title":"Batch processes","text":"Most antibiotics, wine, beer and enzymes in small plants."},
    {"title":"Continuous cultures","text":"Single-cell protein, waste treatment and research on growth kinetics; turbidostat to find mu max."},
  ],
  keyPoints: [
    "Batch = closed; fed-batch = fed but not drained; continuous = fed and drained.",
    "Chemostat: constant flow, D = F/V in per hour, mu = D at steady state, one limiting nutrient.",
    "Turbidostat: constant turbidity set by a sensor, no limiting nutrient, growth near mu max.",
    "Washout occurs when D is greater than mu max.",
    "Fed-batch keeps substrate low to avoid inhibition and repression.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Batch", '#3B82F6', "Closed system.", "Run through all growth phases.", "Antibiotics, beer.", "Down-time lowers output."),
      node('n1', 170, 20, 130, 60, "Fed-batch", '#EF4444', "Feed in, no outflow.", "Slow feed keeps S low.", "Penicillin, yeast.", "Volume rises during the run."),
      node('n2', 20, 110, 130, 60, "Chemostat", '#F59E0B', "Constant flow F.", "D = F/V; mu = D.", "SCP, research.", "Washout if D above mu max."),
      node('n3', 170, 110, 130, 60, "Turbidostat", '#10B981', "Constant cell density.", "Sensor controls feed.", "Find mu max.", "No limiting nutrient."),
      node('n4', 20, 200, 130, 60, "Continuous", '#8B5CF6', "Feed and harvest equal.", "Steady state is reached.", "Waste treatment.", "Strain drift, contamination."),
    ],
    edges: [],
    steps: [
      { title: "Batch", text: "Closed system. Run through all growth phases.", highlight: ['n0'] },
      { title: "Fed-batch", text: "Feed in, no outflow. Slow feed keeps S low.", highlight: ['n1'] },
      { title: "Chemostat", text: "Constant flow F. D = F/V; mu = D.", highlight: ['n2'] },
      { title: "Turbidostat", text: "Constant cell density. Sensor controls feed.", highlight: ['n3'] },
      { title: "Continuous", text: "Feed and harvest equal. Steady state is reached.", highlight: ['n4'] },
    ],
  },
};
