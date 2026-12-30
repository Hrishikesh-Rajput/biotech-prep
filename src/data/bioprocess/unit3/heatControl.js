import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bp-heat-control",
  title: "Heat Transfer, Sensors and Process Control",
  summary: "Heat removal, sensors for pH DO temperature and foam, on off and PID control, antifoam.",
  what: "Cells give out heat as they grow, and the stirrer adds more, so a fermenter usually needs cooling to hold a set temperature. Heat generation is about 460 kJ per mole of oxygen consumed for aerobic growth, so the metabolic heat equals OUR times 460 kJ per mol. The heat removed through a jacket or coil is Q = U A delta T, where U is the overall heat transfer coefficient, A the heat transfer area and delta T the mean temperature difference between broth and coolant. Large vessels have a small surface to volume ratio, so internal coils are often added. Important measured variables are temperature (a Pt100 resistance probe), pH (a glass electrode), dissolved oxygen (a polarographic Clark or optical probe) and foam (a conductivity probe), together with stirrer speed, air flow, pressure and off gas composition. On off control switches a valve or pump fully on or off around the set point and gives some cycling. PID control gives an output based on the present error, its past sum and its rate of change. Foam, caused by proteins and bubbles, is reduced by chemical antifoams such as silicone or polypropylene glycol, or by mechanical foam breakers, but antifoam lowers kLa.",
  why: "Cooling and control keep the culture at the best temperature, pH and oxygen level, so yield and quality stay consistent.",
  history: [
    {"year":"1942","event":"Ziegler and Nichols publish tuning rules for PID controllers."},
    {"year":"1969","event":"Cooney, Wang and Wang measure heat evolution in microbial growth."},
    {"year":"1970s","event":"Computers begin to log and control fermentation variables."},
  ],
  now: "Digital controllers, cascade loops and soft sensors are standard in modern bioreactors.",
  how: [
    "Estimate the heat load from OUR times 460 kJ per mole of oxygen, then add the stirrer power.",
    "Find the area from Q = U A delta T using the cooling water temperature rise.",
    "Place probes for temperature, pH, DO and foam, and calibrate them before sterilisation where needed.",
    "Set the control action: on off for slow pH or foam loops, PID for temperature.",
    "Link the controller to the actuator such as the cooling water valve, acid pump, base pump or antifoam pump.",
    "Worked example: OUR = 50 mmol per L per h gives 50 x 0.46 = 23 kJ per L per h. For 1000 L this is 23,000 kJ per h = 6.4 kW. With U = 500 W per m2 per K and delta T = 8 K, A = 6400 over 500 x 8 = about 1.6 m2.",
  ],
  production: [
    {"title":"Temperature control","text":"Cooling water through a jacket holds the broth at 30 to 37 degrees C for most cultures."},
    {"title":"pH control","text":"A probe signal triggers acid or base pumps to keep pH at the set value."},
    {"title":"Foam control","text":"A foam probe starts the antifoam pump, and a mechanical breaker is used if needed."},
  ],
  keyPoints: [
    "Metabolic heat is about 460 kJ per mole of oxygen consumed.",
    "Q = U A delta T gives the area needed for heat removal.",
    "Sensors: Pt100 for temperature, glass electrode for pH, Clark or optical probe for DO, conductivity probe for foam.",
    "On off control cycles around the set point; PID uses proportional, integral and derivative action.",
    "Antifoam reduces foam but also reduces kLa and may foul membranes.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Heat sources", '#3B82F6', "Metabolism and the stirrer.", "Most heat comes from the cell metabolism.", "About 460 kJ per mol O2.", "State both sources."),
      node('n1', 50, 74, 220, 40, "Heat removal", '#EF4444', "Jacket, coil or external exchanger.", "Q = U A delta T.", "Coil added when area is short.", "Say why large tanks are harder to cool."),
      node('n2', 50, 138, 220, 40, "Sensors", '#F59E0B', "Probes in the vessel.", "Convert a measured signal to an electrical signal.", "Pt100, pH electrode, DO probe, foam probe.", "Name the probe for each variable."),
      node('n3', 50, 202, 220, 40, "On off control", '#10B981', "Output fully on or off.", "Switch when below or above the set point.", "Foam pump or pH pump.", "Simple but it cycles."),
      node('n4', 50, 266, 220, 40, "PID control", '#8B5CF6', "Output from error, its sum and its rate.", "Tuned to reduce overshoot and drift.", "Temperature loop.", "Write the three terms."),
      node('n5', 50, 330, 220, 40, "Antifoam", '#3B82F6', "Chemical that breaks foam.", "Added by a pump when the foam probe is wet.", "Silicone or polypropylene glycol.", "Overuse lowers kLa."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Heat sources", text: "Metabolism and the stirrer. Most heat comes from the cell metabolism.", highlight: ['n0'] },
      { title: "Heat removal", text: "Jacket, coil or external exchanger. Q = U A delta T.", highlight: ['n1'] },
      { title: "Sensors", text: "Probes in the vessel. Convert a measured signal to an electrical signal.", highlight: ['n2'] },
      { title: "On off control", text: "Output fully on or off. Switch when below or above the set point.", highlight: ['n3'] },
      { title: "PID control", text: "Output from error, its sum and its rate. Tuned to reduce overshoot and drift.", highlight: ['n4'] },
      { title: "Antifoam", text: "Chemical that breaks foam. Added by a pump when the foam probe is wet.", highlight: ['n5'] },
    ],
  },
};
