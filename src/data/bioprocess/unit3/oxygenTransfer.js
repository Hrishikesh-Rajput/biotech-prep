import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bp-oxygen-transfer",
  title: "Oxygen Transfer and Aeration",
  summary: "Oxygen transfer rate, kLa, two film theory, measurement methods and critical DO.",
  what: "Oxygen is poorly soluble in water (about 7 to 8 mg per litre at 30 degrees C in air saturated water), so aerobic cultures must be supplied with it continuously. The oxygen transfer rate is OTR = kLa (C* - C), where kL is the liquid film coefficient, a is the gas liquid interfacial area per liquid volume, C* is the saturation concentration of oxygen in the liquid and C is the actual dissolved oxygen. By the two film theory the gas and liquid each have a stagnant film at the bubble interface, and the liquid film offers nearly all the resistance. The cells use oxygen at the oxygen uptake rate OUR = qO2 X, where qO2 is the specific uptake rate (mmol per g cell per h) and X is the biomass concentration. In steady state OTR equals OUR. Below the critical dissolved oxygen concentration the cells become oxygen limited and the specific uptake falls. kLa rises with higher agitation, higher aeration rate, smaller bubbles and lower viscosity, and falls with antifoam, coalescing bubbles and high cell or medium viscosity. Higher temperature, more salts and sugars lower C*, and higher pressure or oxygen enriched air raises C*.",
  why: "Oxygen is usually the limiting nutrient in aerobic fermentation, so kLa decides the cell density and product yield.",
  history: [
    {"year":"1924","event":"Lewis and Whitman propose the two film theory of gas absorption."},
    {"year":"1944","event":"Cooper, Fernstrom and Miller use the sulphite oxidation method in fermenters."},
    {"year":"1960s","event":"The dynamic gassing out method is developed for measuring kLa in live cultures."},
  ],
  now: "Oxygen probes and off gas analysers allow real time estimates of OUR and kLa.",
  how: [
    "Write the rate: OTR = kLa (C* - C), with units of mg per L per h if kLa is per h.",
    "Sulphite method: sulphite oxidises to sulphate with copper or cobalt catalyst, so the rate of sulphite use equals OTR at C close to zero.",
    "Dynamic gassing out: stop the air so DO falls at slope -qO2 X, then restart the air and record the rise of DO.",
    "From the rise use dC/dt = kLa (C* - C) - qO2 X, and plot the DO against (dC/dt + qO2 X) to get kLa as the slope.",
    "Balance supply and demand: set OTR = OUR = qO2 X and solve for the kLa needed.",
    "Worked example: kLa = 100 per h, C* = 7 mg per L and C = 2 mg per L give OTR = 100 x 5 = 500 mg per L per h. With X = 10 g per L and qO2 = 50 mg per g per h, OUR = 500 mg per L per h, so supply just meets demand.",
  ],
  production: [
    {"title":"Fermenter design","text":"The required kLa is calculated from cell density and qO2 and used to set the stirrer speed and air flow."},
    {"title":"Process control","text":"DO is held above the critical level by cascade control of stirrer speed, air flow or oxygen enrichment."},
    {"title":"Troubleshooting","text":"A fall in kLa on addition of antifoam or at high viscosity shows why yield drops."},
  ],
  keyPoints: [
    "OTR = kLa (C* - C) and OUR = qO2 X; at steady state they are equal.",
    "Two film theory: the liquid film resistance controls the oxygen transfer.",
    "Critical DO is the lowest DO at which the specific uptake rate is unchanged; often a few to about 20 percent of air saturation.",
    "Dynamic method needs a DO probe; the sulphite method uses a chemical sink and does not use cells.",
    "kLa increases with power per volume and superficial gas velocity; it falls with viscosity and coalescence.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Two film theory", '#3B82F6', "Gas film and liquid film at the interface.", "O2 diffuses across both films to the bulk liquid.", "Liquid film controls.", "Draw C* at the interface and C in the bulk."),
      node('n1', 50, 74, 220, 40, "OTR equation", '#EF4444', "OTR = kLa (C* - C).", "Driving force is C* minus C.", "kLa 100 per h gives 500 mg per L per h in the example.", "State the units of each symbol."),
      node('n2', 50, 138, 220, 40, "OUR and critical DO", '#F59E0B', "OUR = qO2 X.", "Cells need DO above the critical value.", "Bacteria and yeast critical DO is low, about 5 to 20 percent.", "Say what happens below critical DO."),
      node('n3', 50, 202, 220, 40, "Sulphite method", '#10B981', "Chemical method.", "Sulphite oxidation uses O2 at a rate set by transfer.", "Copper catalyst, no cells.", "Give the reaction and the idea."),
      node('n4', 50, 266, 220, 40, "Dynamic method", '#8B5CF6', "Gassing out in a live culture.", "Stop air, then restart and follow DO.", "DO falls at slope qO2 X.", "Gives both OUR and kLa."),
      node('n5', 50, 330, 220, 40, "Factors affecting kLa", '#3B82F6', "Agitation, aeration, viscosity, bubbles.", "More power and gas raise kLa.", "Antifoam lowers it.", "Give three that raise and three that lower."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Two film theory", text: "Gas film and liquid film at the interface. O2 diffuses across both films to the bulk liquid.", highlight: ['n0'] },
      { title: "OTR equation", text: "OTR = kLa (C* - C). Driving force is C* minus C.", highlight: ['n1'] },
      { title: "OUR and critical DO", text: "OUR = qO2 X. Cells need DO above the critical value.", highlight: ['n2'] },
      { title: "Sulphite method", text: "Chemical method. Sulphite oxidation uses O2 at a rate set by transfer.", highlight: ['n3'] },
      { title: "Dynamic method", text: "Gassing out in a live culture. Stop air, then restart and follow DO.", highlight: ['n4'] },
      { title: "Factors affecting kLa", text: "Agitation, aeration, viscosity, bubbles. More power and gas raise kLa.", highlight: ['n5'] },
    ],
  },
};
