import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-oxygen-control",
  title: "Control of Temperature, pH, Oxygen, Foam and Oxygen Transfer",
  summary: "Keeping the culture in its best range, and getting enough oxygen in.",
  what: "Microbial growth and product formation are sensitive to the environment, so a fermenter has control loops. Each loop has a sensor, a controller (usually PID) and an actuator. Temperature: growth releases heat and stirring adds heat, so a Pt-100 probe controls a cooling-water valve in the jacket or coil; set points are about 25-30 C for fungi and 30-37 C for bacteria. pH: a sterilizable glass electrode drives pumps that add sterile acid or base (ammonia can also serve as nitrogen source). Dissolved oxygen (DO): oxygen is poorly soluble (about 7.5 mg/L at 30 C), so the DO probe controls stirrer speed, air flow or oxygen enrichment, and DO is kept above about 20-30 percent saturation. Foam, caused by proteins and aeration, can block filters and spread contamination; a foam probe starts an antifoam pump, but too much antifoam lowers oxygen transfer. Oxygen transfer is described by OTR = kLa (C* - C), where OTR is in mg O2 per L per hour, kLa in per hour, C* is saturation DO and C the actual DO in mg/L. The main resistance is the liquid film at the bubble. The cells get enough oxygen only if OTR is at least their oxygen uptake rate (OUR).",
  why: "Oxygen is the commonest limit of aerobic fermentations, and a drift in pH or temperature can ruin a batch.",
  history: [
    {"year":"1950s","event":"Steam-sterilizable pH electrodes and DO probes make automatic control of fermenters possible."},
    {"year":"1956","event":"Leland Clark's oxygen electrode is described and later used as the polarographic DO probe."},
    {"year":"1970s","event":"Computer control of fermenters begins to replace manual adjustment."},
  ],
  now: "Modern fermenters log and control all variables online, and kLa is the standard scale-up parameter.",
  how: [
    "A sensor reads the variable, the PID controller compares it with the set point, and the actuator corrects the error.",
    "Temperature is held by cooling water in the jacket; pH by pumped sterile acid or base; foam by an antifoam pump when the foam probe wets.",
    "If DO falls below the set point the controller raises stirrer speed, then air flow, then adds oxygen or back-pressure.",
    "To raise kLa use faster stirring, more air, smaller bubbles and less antifoam; cooler broth and higher pressure raise C*.",
    "Worked example: kLa = 150 per h, C* = 7.5 mg/L, C = 2.5 mg/L. OTR = 150 x (7.5 - 2.5) = 750 mg O2 per L per h (23.4 mmol/L/h using 32 mg per mmol). Cells at 10 g/L with 50 mg O2 per g per h need OUR = 500 mg/L/h, so 750 is greater than 500 and oxygen is enough.",
  ],
  production: [
    {"title":"Penicillin fermentation","text":"Run at about 25 C, pH 6.5 and DO above 30 percent saturation."},
    {"title":"Amino acid production","text":"Ammonia is used for pH control and as nitrogen source together."},
    {"title":"Scale-up","text":"kLa is kept constant to scale a fermenter from lab to plant."},
  ],
  keyPoints: [
    "Control loop: sensor, controller (PID), actuator, culture, back to sensor.",
    "OTR = kLa (C* - C) in mg/L/h; aim for OTR at least OUR.",
    "Oxygen is poorly soluble: about 7.5 mg/L at 30 C.",
    "Foam probes trigger antifoam; too much antifoam lowers kLa.",
    "Raise kLa by faster stirring, more aeration and smaller bubbles.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Temperature", '#3B82F6', "Pt-100 probe.", "Valve opens cooling water.", "25-37 C range.", "Cooling is needed."),
      node('n1', 170, 20, 130, 60, "pH", '#EF4444', "Glass electrode.", "Pumps add acid or base.", "Ammonia as base.", "Set point is organism specific."),
      node('n2', 20, 110, 130, 60, "Dissolved oxygen", '#F59E0B', "Polarographic probe.", "Raise stirring, air, O2.", "Above 20-30 percent.", "OTR at least OUR."),
      node('n3', 170, 110, 130, 60, "Foam", '#10B981', "Conductivity probe.", "Antifoam pump or breaker.", "Silicone, PPG.", "Excess lowers kLa."),
      node('n4', 20, 200, 130, 60, "OTR equation", '#8B5CF6', "OTR = kLa (C* - C).", "Driving force C* - C.", "150 x 5 = 750.", "Give units."),
      node('n5', 170, 200, 130, 60, "PID controller", '#3B82F6', "Proportional, integral, derivative.", "Reduces error to set point.", "Steady pH.", "Name the 3 parts."),
    ],
    edges: [],
    steps: [
      { title: "Temperature", text: "Pt-100 probe. Valve opens cooling water.", highlight: ['n0'] },
      { title: "pH", text: "Glass electrode. Pumps add acid or base.", highlight: ['n1'] },
      { title: "Dissolved oxygen", text: "Polarographic probe. Raise stirring, air, O2.", highlight: ['n2'] },
      { title: "Foam", text: "Conductivity probe. Antifoam pump or breaker.", highlight: ['n3'] },
      { title: "OTR equation", text: "OTR = kLa (C* - C). Driving force C* - C.", highlight: ['n4'] },
      { title: "PID controller", text: "Proportional, integral, derivative. Reduces error to set point.", highlight: ['n5'] },
    ],
  },
};
