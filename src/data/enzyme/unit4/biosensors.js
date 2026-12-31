import { node } from '../../cellbiology/unit4/node';

export default {
  id: "en-biosensors",
  title: "Enzyme Biosensors",
  summary: "Parts of a biosensor, glucose oxidase electrode, three generations and other enzyme sensors.",
  what: "A biosensor is a device that joins a biological recognition element, such as an enzyme, to a transducer that gives an electrical signal. The sensor has a bioreceptor, a transducer, an amplifier or signal processor and a display. The glucose oxidase (GOx) electrode is the classic example: glucose plus oxygen gives gluconolactone and hydrogen peroxide. In first-generation sensors the oxygen fall or the peroxide rise is measured at the electrode, typically with peroxide oxidised at about 0.6 to 0.7 V on platinum. Second-generation sensors replace oxygen with a mediator such as ferrocene, which carries electrons from the enzyme to the electrode. Third-generation sensors transfer electrons directly from the enzyme to the electrode without a mediator or oxygen. Other enzyme sensors include urease for urea, lactate oxidase, cholesterol oxidase, alcohol oxidase and cholinesterase for pesticides.",
  why: "Biosensors give a fast, cheap and specific test at the bedside or in the field.",
  history: [
    {"year":"1956","event":"Leland Clark invents the oxygen electrode."},
    {"year":"1962","event":"Clark and Lyons describe the enzyme electrode idea with glucose oxidase."},
    {"year":"1975","event":"The Yellow Springs Instrument glucose analyser is the first commercial biosensor."},
  ],
  now: "Pocket glucose meters and continuous glucose monitors are the most successful biosensors worldwide.",
  how: [
    "The sample is applied and the analyte diffuses to the enzyme layer.",
    "The enzyme converts the analyte, for example glucose to gluconolactone.",
    "The reaction changes oxygen, hydrogen peroxide or mediator, which the transducer senses.",
    "The current or voltage is amplified and processed.",
    "The display shows the concentration, which is proportional to the signal.",
    "Worked example: if the current is 5 times higher than the 5.5 mM glucose standard in a linear range, the glucose is about 27.5 mM.",
  ],
  production: [
    {"title":"Diabetes care","text":"Strip meters and continuous monitors measure blood glucose in seconds."},
    {"title":"Clinical and food","text":"Urea, lactate, cholesterol and alcohol sensors serve hospitals and food labs."},
    {"title":"Environment","text":"Cholinesterase inhibition sensors detect organophosphate pesticides."},
  ],
  keyPoints: [
    "A biosensor has a bioreceptor, transducer, signal processor and display.",
    "First generation uses oxygen or peroxide, second uses a mediator, and third uses direct electron transfer.",
    "Amperometric sensors measure current; potentiometric sensors measure voltage.",
    "Glucose oxidase is specific for beta-D-glucose and uses FAD.",
    "Problems of first generation are oxygen dependence and interference by ascorbate and urate.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Bioreceptor", '#3B82F6', "Enzyme such as glucose oxidase.", "Fixed on a membrane near the electrode.", "GOx for glucose.", "Gives specificity."),
      node('n1', 50, 74, 220, 40, "Transducer", '#EF4444', "Changes the chemical reaction to an electrical signal.", "Amperometric, potentiometric, optical, thermal or piezoelectric.", "Platinum electrode.", "Gives current or voltage."),
      node('n2', 50, 138, 220, 40, "Signal processor", '#F59E0B', "Amplifies and filters the signal.", "Electronic circuit.", "Meter chip.", "Makes it readable."),
      node('n3', 50, 202, 220, 40, "Display", '#10B981', "Shows the result.", "Digital readout.", "mg per dL of glucose.", "Final output."),
      node('n4', 50, 266, 220, 40, "Generations", '#8B5CF6', "First uses O2, second a mediator, third direct transfer.", "Each removes an earlier problem.", "Ferrocene mediator in second.", "Common exam question."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Bioreceptor", text: "Enzyme such as glucose oxidase. Fixed on a membrane near the electrode.", highlight: ['n0'] },
      { title: "Transducer", text: "Changes the chemical reaction to an electrical signal. Amperometric, potentiometric, optical, thermal or piezoelectric.", highlight: ['n1'] },
      { title: "Signal processor", text: "Amplifies and filters the signal. Electronic circuit.", highlight: ['n2'] },
      { title: "Display", text: "Shows the result. Digital readout.", highlight: ['n3'] },
      { title: "Generations", text: "First uses O2, second a mediator, third direct transfer. Each removes an earlier problem.", highlight: ['n4'] },
    ],
  },
};
