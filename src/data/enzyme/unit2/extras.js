// Study tips and mnemonics for Unit 2.
export default {
  'en-michaelis-menten': {
    tips: [
      "Remember three points on the curve: [S] = Km gives Vmax/2, [S] = 9 Km gives 0.9 Vmax, [S] = Km/9 gives 0.1 Vmax.",
      "Always write the unit with every constant; marks are lost for missing units.",
      "Practise the three worked examples until you can do them without notes.",
    ],
    mnemonics: [
      {"text":"KVK","meaning":"Km, Vmax, kcat: Km half-way, Vmax top, kcat per enzyme molecule."},
    ],
  },
  'en-linear-plots': {
    tips: [
      "Learn the three intercepts of Lineweaver-Burk by saying: y gives Vmax upside down, x gives Km negative and upside down.",
      "Make a small table with 1/[S] and 1/v columns and practise the worked example.",
      "Remember that the plot with the best spread of points is Eadie-Hofstee or Hanes-Woolf.",
    ],
    mnemonics: [
      {"text":"YX-VK","meaning":"y-intercept 1/Vmax, x-intercept -1/Km."},
    ],
  },
  'en-inhibition-use': {
    tips: [
      "Draw the three Lineweaver-Burk sets side by side and mark the point where the lines meet.",
      "Learn one drug example for each type of inhibitor.",
      "Compare effect on Km and Vmax in a small 3 x 2 table.",
    ],
    mnemonics: [
      {"text":"CK-NV","meaning":"Competitive: Km changes; Non-competitive: Vmax changes."},
    ],
  },
  'en-ph-temperature': {
    tips: [
      "Draw the bell curve and the Arrhenius straight line and mark slope = -Ea/R.",
      "Memorise t1/2 = 0.693/kd and practise two numerical problems.",
      "Remember that optimum temperature depends on how long the enzyme is held at it.",
    ],
    mnemonics: [
      {"text":"BAT","meaning":"Bell curve, Arrhenius, Thermal half-life."},
    ],
  },
  'en-multi-substrate-allosteric': {
    tips: [
      "Draw the sigmoid and the hyperbola on one graph and mark K0.5.",
      "Remember: parallel lines = ping-pong, intersecting lines = sequential.",
      "Learn one industrial example for feedback inhibition and one for cofactor regeneration.",
    ],
    mnemonics: [
      {"text":"SPA","meaning":"Sequential intersects, Ping-pong parallel, Allosteric sigmoid."},
    ],
  },
};
