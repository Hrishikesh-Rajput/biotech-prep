// Study tips and mnemonics for Unit 2.
export default {
  'mb-fermentation-types': {
    tips: [
      "Link each method to one product: submerged = penicillin, surface = vinegar, solid-state = koji.",
      "Compare in a table with rows: where cells grow, free water, oxygen supply, control, scale-up.",
      "For SSF always give two advantages (cheap waste, low water) and two problems (heat, mixing).",
    ],
    mnemonics: [
      {"text":"SmF SuF SSF = Submerged, Surface, Solid-State","meaning":"Remember the three methods in the order of how wet they are."},
    ],
  },
  'mb-fermentation-modes': {
    tips: [
      "Draw four small vessels with arrows in and out, and write D = F/V beside the chemostat.",
      "Remember: chemostat controls flow, turbidostat controls turbidity.",
      "For the numerical, first write D = F/V, then residence time = 1/D.",
    ],
    mnemonics: [
      {"text":"BFC T = Batch, Fed-batch, Continuous, Turbidostat","meaning":"The four modes in order of increasing feed and removal."},
    ],
  },
  'mb-growth-kinetics': {
    tips: [
      "Practise the log calculation: always take ln of X2/X1, then divide by the time gap.",
      "Memorize td = 0.693/mu and check that a faster mu gives a shorter td.",
      "Draw the growth curve with the four phases and mark where antibiotics are made.",
    ],
    mnemonics: [
      {"text":"LLSD = Lag, Log, Stationary, Death","meaning":"The four phases in order."},
    ],
  },
  'mb-bioreactors': {
    tips: [
      "Draw the STR first and label: motor, shaft, impeller, baffle, sparger, jacket, probes.",
      "Link each reactor to one use: STR penicillin, airlift SCP, packed bed HFCS.",
      "For shear-sensitive cells always answer airlift.",
    ],
    mnemonics: [
      {"text":"SABPF = Stirred, Airlift, Bubble, Packed, Fluidized","meaning":"The five reactors in syllabus order."},
    ],
  },
  'mb-oxygen-control': {
    tips: [
      "Draw the control loop as a circle: probe, controller, pump or valve, fermenter.",
      "Write OTR = kLa (C* - C) with all units; examiners give marks for units.",
      "Learn one sensor and one actuator for each of the four variables.",
    ],
    mnemonics: [
      {"text":"TpOF = Temperature, pH, Oxygen, Foam","meaning":"The four controlled variables."},
    ],
  },
  'mb-media-design': {
    tips: [
      "Draw a six-box formulation chart and put one example in every box.",
      "Pair each precursor with its product: phenylacetic acid, penicillin G; cobalt, vitamin B12.",
      "Remember that corn steep liquor and molasses are by-products, which is why they are cheap.",
    ],
    mnemonics: [
      {"text":"CNM PIA = Carbon, Nitrogen, Minerals, Precursors, Inducers, Antifoams","meaning":"The six components in syllabus order."},
    ],
  },
  'mb-sterilization-kinetics': {
    tips: [
      "Draw a log N against time line that falls straight, and mark D as one log cycle.",
      "In the calculation take ln of the ratio N0/N first, then divide by k.",
      "Remember HTST: higher temperature needs less time and spares nutrients.",
    ],
    mnemonics: [
      {"text":"121 for 15 = autoclave","meaning":"Standard moist-heat steam sterilization is 121 C for 15 minutes."},
    ],
  },
  'mb-downstream': {
    tips: [
      "Draw the process train as a flow chart from broth to dry product and mark the cost.",
      "Learn the penicillin recovery sequence as the standard worked example.",
      "Separate extracellular and intracellular products in your answer.",
    ],
    mnemonics: [
      {"text":"FCD-EPC-CD = Filter, Centrifuge, Disrupt, Extract, Precipitate, Chromatograph, Crystallize, Dry","meaning":"The steps in order."},
    ],
  },
};
