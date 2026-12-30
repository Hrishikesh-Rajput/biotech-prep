// Study tips and mnemonics for Unit 2.
export default {
  'bp-growth-kinetics': {
    tips: [
      "Practise ln X against t until finding μ from two points is automatic.",
      "Remember Ks as the half-saturation concentration, not a rate.",
      "Always write units: μ in per hour, Ks in g/L, Y in g/g.",
    ],
    mnemonics: [
      {"text":"μ at half is Ks.","meaning":"When S = Ks, growth is half of the maximum."},
    ],
  },
  'bp-product-kinetics': {
    tips: [
      "Learn the three cases as three lines on a qp against μ graph.",
      "Write the units of α and β every time; they are different.",
      "Link product type with the right operating mode.",
    ],
    mnemonics: [
      {"text":"A grows, B Bides.","meaning":"α goes with growth, β is background (non-growth)."},
    ],
  },
  'bp-enzyme-reactors': {
    tips: [
      "Learn the two design equations side by side with one numerical example.",
      "Link φ with particle size: bigger particle means bigger φ and smaller η.",
      "Do not confuse Km (enzyme) with Ks (cell growth).",
    ],
    mnemonics: [
      {"text":"Thiele thick means thin rate.","meaning":"Large Thiele modulus gives low effectiveness."},
    ],
  },
  'bp-culture-modes': {
    tips: [
      "Draw X and S against D for the chemostat and mark Dcrit.",
      "Do the worked example again with D = 0.4 per h to check S rises and X falls.",
      "Learn one example for each mode.",
    ],
    mnemonics: [
      {"text":"D is dilution, F over V.","meaning":"Dilution rate equals flow divided by volume."},
    ],
  },
};
