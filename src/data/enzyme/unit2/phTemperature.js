import { node } from '../../cellbiology/unit4/node';

export default {
  id: "en-ph-temperature",
  title: "Effects of pH, Temperature and Ionic Strength; Thermal Inactivation",
  summary: "How the environment changes enzyme rate and stability, Arrhenius plot and half-life.",
  what: "Each enzyme works best at an optimum pH because the ionisation of groups in the active site and of the substrate changes with pH; the rate against pH curve is bell shaped (pepsin near pH 2, salivary amylase near 7, trypsin near 8). Extreme pH also unfolds the protein, so the pH of best activity and the pH of best stability may differ. Rate rises with temperature following the Arrhenius equation k = A e^(-Ea/RT), where Ea is the activation energy, R = 8.314 J/mol/K and T is in kelvin; a plot of ln k against 1/T is a straight line with slope -Ea/R. A 10 degree rise roughly doubles the rate (Q10 about 2). Above a certain temperature the enzyme unfolds and the rate falls, giving an optimum temperature that depends on time. Thermal inactivation is usually first order: activity A = A0 e^(-kd t), where kd is the deactivation constant; the half-life is t1/2 = ln 2/kd = 0.693/kd. Ionic strength changes charge interactions and activity; high salt can dissociate or salt-out proteins, and metal ions can activate or inhibit. For an industrial process the best temperature is a compromise between fast rate and short enzyme life.",
  why: "Process temperature, pH and buffer decide how much enzyme is consumed per kg of product, which is the main cost.",
  history: [
    {"year":"1889","event":"Svante Arrhenius derives the equation relating rate constant and temperature."},
    {"year":"1909","event":"S. P. L. Sorensen introduces the pH scale while studying enzyme reactions."},
    {"year":"1988","event":"Thermostable Taq polymerase from Thermus aquaticus makes PCR automatic."},
  ],
  now: "Thermostable enzymes from thermophiles and engineered mutants allow processes at 60 to 90 °C with long enzyme life.",
  how: [
    "Measure the initial rate in buffers of different pH and plot rate against pH to get the bell curve and the optimum pH.",
    "Measure the rate at several temperatures; plot ln k against 1/T (K) to get slope -Ea/R. Example: slope -6000 K gives Ea = 6000 x 8.314 = 49.9 kJ/mol.",
    "Incubate the enzyme without substrate at the process temperature, remove samples with time and assay the remaining activity.",
    "Plot ln(activity) against time: the slope is -kd. Worked example: kd = 0.0231 per min gives t1/2 = 0.693/0.0231 = 30 min.",
    "After 3 half-lives (90 min) activity left = 100 x (1/2)^3 = 12.5 percent. After 60 min it is 25 percent.",
    "Improve stability by adding substrate, glycerol, sugars, Ca2+ (alpha-amylase), by immobilisation, or by using a thermophilic or engineered enzyme.",
  ],
  production: [
    {"title":"Starch liquefaction","text":"Bacillus licheniformis alpha-amylase is stable at 90 to 105 °C with calcium and works near pH 6."},
    {"title":"HFCS","text":"Glucose isomerase works at 55 to 60 °C and pH 7.5 to 8; the reactor is run until the half-life of the immobilised enzyme is reached, then enzyme is replaced."},
    {"title":"PCR","text":"Taq polymerase survives 95 °C cycles, with a half-life of about 40 min at 95 °C."},
  ],
  keyPoints: [
    "pH-activity curve is bell shaped; optimum pH is not always the pH of greatest stability.",
    "Arrhenius: k = A e^(-Ea/RT); ln k against 1/T has slope -Ea/R.",
    "Thermal inactivation is first order: A = A0 e^(-kd t); t1/2 = ln 2/kd = 0.693/kd.",
    "Q10 about 2 for enzyme reactions; denaturation has a very high Ea so kd rises sharply with temperature.",
    "Ionic strength and metal ions change activity; stabilisers are substrate, glycerol, Ca2+ and immobilisation.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "pH bell curve", '#3B82F6', "Rate against pH.", "Test buffers over a pH range.", "Pepsin pH 2, trypsin pH 8.", "Optimum is the top of the bell."),
      node('n1', 50, 74, 220, 40, "Temperature rise", '#EF4444', "Rate doubles per 10 °C.", "Arrhenius equation k = A e^(-Ea/RT).", "Ea from slope of ln k against 1/T.", "Q10 about 2."),
      node('n2', 50, 138, 220, 40, "Thermal inactivation", '#F59E0B', "Activity is lost with time.", "A = A0 e^(-kd t).", "Taq half-life about 40 min at 95 °C.", "First order decay."),
      node('n3', 50, 202, 220, 40, "Half-life", '#10B981', "Time to lose half of the activity.", "t1/2 = 0.693/kd.", "kd = 0.0231 per min gives 30 min.", "After n half-lives, (1/2)^n remains."),
      node('n4', 50, 266, 220, 40, "Ionic strength and ions", '#8B5CF6', "Salt and metals change charges.", "Test different salt or metal levels.", "Ca2+ stabilises alpha-amylase, Mg2+ activates glucose isomerase.", "Very high salt can precipitate protein."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "pH bell curve", text: "Rate against pH. Test buffers over a pH range.", highlight: ['n0'] },
      { title: "Temperature rise", text: "Rate doubles per 10 °C. Arrhenius equation k = A e^(-Ea/RT).", highlight: ['n1'] },
      { title: "Thermal inactivation", text: "Activity is lost with time. A = A0 e^(-kd t).", highlight: ['n2'] },
      { title: "Half-life", text: "Time to lose half of the activity. t1/2 = 0.693/kd.", highlight: ['n3'] },
      { title: "Ionic strength and ions", text: "Salt and metals change charges. Test different salt or metal levels.", highlight: ['n4'] },
    ],
  },
};
