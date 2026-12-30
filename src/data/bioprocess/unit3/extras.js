// Study tips and mnemonics for Unit 3.
export default {
  'bp-bioreactor-types': {
    tips: [
      "Draw the STR once from memory with all seven parts labelled.",
      "Make a table: reactor, mixing method, shear, example.",
      "Remember that bubble column and airlift have no impeller.",
    ],
    mnemonics: [
      {"text":"I Bring Some Jolly Pets","meaning":"Impeller, Baffles, Sparger, Jacket, Ports."},
    ],
  },
  'bp-oxygen-transfer': {
    tips: [
      "Write both rate equations side by side and say when they are equal.",
      "Learn the worked example numbers by doing it twice.",
      "List the factors in two columns: raise kLa and lower kLa.",
    ],
    mnemonics: [
      {"text":"OTR in, OUR out","meaning":"Supply kLa (C* - C) must meet demand qO2 X."},
    ],
  },
  'bp-mixing-power': {
    tips: [
      "Learn the three formulas Re, Np and P by heart and do the example again.",
      "Draw the Np against Re curve with the flat part for turbulence.",
      "Make a table of impeller types with flow, shear and use.",
    ],
    mnemonics: [
      {"text":"Re says how, Np says how much","meaning":"Reynolds gives the regime, power number gives the power."},
    ],
  },
  'bp-heat-control': {
    tips: [
      "Do the heat example in three steps: heat per L, total kW, area.",
      "Match each variable with its sensor and actuator in a table.",
      "Remember on off is a simple switch and PID is smooth.",
    ],
    mnemonics: [
      {"text":"Cool and Control","meaning":"Heat load, sensors, loop, antifoam."},
    ],
  },
  'bp-scale-up': {
    tips: [
      "Write the proof of N2 = N1 (D1 over D2) to the two thirds in three lines.",
      "Practise the 10 L to 1000 L numbers for each criterion.",
      "Make a table of criteria with the effect on P over V.",
    ],
    mnemonics: [
      {"text":"Power, kLa, Tip, Time, Re","meaning":"PKTTR: the five scale-up criteria."},
    ],
  },
};
