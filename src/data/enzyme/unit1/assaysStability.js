import { node } from '../../cellbiology/unit4/node';

export default {
  id: "en-assays-stability",
  title: "Enzyme Assays and Stability",
  summary: "Measuring activity and keeping the enzyme active.",
  what: "An enzyme assay measures the rate of the reaction, not the amount of protein. The rate is taken from the initial linear part of the progress curve, when less than about 10 percent of the substrate is used, and with substrate in excess (about 10 times Km) so that the rate is proportional to enzyme amount. Continuous assays follow product or substrate directly, for example NADH absorbance at 340 nm; stopped (fixed-time) assays stop the reaction and measure product later. If the product is not easy to detect, a coupled assay links it to a second enzyme that gives a measurable signal. Stability is the ability to keep activity during storage and use. Enzymes lose activity by heat, extreme pH, oxidation, proteolysis, shear and freezing. Stabilisers such as glycerol, sugars, BSA, substrate or cofactor, calcium ions for alpha-amylase and thiols help. Storage is in cold buffer, in 50 percent glycerol at minus 20 degrees C, frozen at minus 80 degrees C, or freeze-dried.",
  why: "A wrong assay gives wrong activity, and an unstable enzyme loses value before it is used.",
  history: [
    {"year":"1913","event":"Michaelis and Menten publish the rate equation used for enzyme assays."},
    {"year":"1930s","event":"Warburg uses NAD(P)H absorbance at 340 nm to follow dehydrogenase reactions."},
    {"year":"1950s","event":"Coupled enzyme assays become common in clinical chemistry."},
  ],
  now: "Plate-reader assays test hundreds of samples at once for screening and quality control.",
  how: [
    "Choose buffer, pH, temperature and saturating substrate concentration.",
    "Start the reaction by adding enzyme and record the signal at intervals.",
    "Take the initial slope of the linear part of the curve.",
    "Convert using Beer-Lambert law: A = epsilon x c x l. Example: delta A340 = 0.186 per min, epsilon of NADH = 6220 per M per cm, l = 1 cm, so rate = 0.186 / 6220 = 3.0 x 10^-5 M/min = 30 micromolar per minute.",
    "For a coupled assay, make the second enzyme in excess so the first enzyme is rate limiting.",
    "Store the enzyme with stabilisers, cold, and avoid repeated freezing and thawing.",
  ],
  production: [
    {"title":"Clinical chemistry","text":"Glucose is measured by glucose oxidase coupled to peroxidase and a dye."},
    {"title":"Industry","text":"Amylase activity is checked by starch-iodine or reducing-sugar assay."},
    {"title":"Storage","text":"Enzymes are sold as stabilised liquids or dry powder."},
  ],
  keyPoints: [
    "Use the initial rate, with less than 10 percent substrate used and substrate in excess.",
    "Coupled assay: product of first enzyme is substrate of a second, indicator enzyme.",
    "NADH and NADPH absorb at 340 nm; epsilon = 6220 per M per cm.",
    "Stabilisers: glycerol, sugars, BSA, substrate, Ca2+, thiols; avoid repeated freeze-thaw.",
    "Activity is reported in units, not protein mg.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Choose conditions", '#3B82F6', "Set up the assay.", "Buffer, pH, temperature, saturating substrate.", "pH 7.5 at 30 C.", "State the conditions."),
      node('n1', 50, 74, 220, 40, "Mix and start", '#EF4444', "Begin the reaction.", "Add enzyme last.", "Time zero.", "Control with no enzyme."),
      node('n2', 50, 138, 220, 40, "Follow the signal", '#F59E0B', "Record change with time.", "Absorbance each 10 seconds.", "NADH at 340 nm.", "Continuous assay."),
      node('n3', 50, 202, 220, 40, "Take initial slope", '#10B981', "Find the starting rate.", "Use only the straight part.", "Slope per minute.", "Less than 10 percent used."),
      node('n4', 50, 266, 220, 40, "Convert to units", '#8B5CF6', "Express as U.", "Beer-Lambert law.", "30 micromolar per min.", "Show the calculation."),
      node('n5', 50, 330, 220, 40, "Store the enzyme", '#3B82F6', "Keep it active.", "Glycerol, cold, buffer.", "Minus 20 C in 50 percent glycerol.", "Avoid freeze-thaw."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Choose conditions", text: "Set up the assay. Buffer, pH, temperature, saturating substrate.", highlight: ['n0'] },
      { title: "Mix and start", text: "Begin the reaction. Add enzyme last.", highlight: ['n1'] },
      { title: "Follow the signal", text: "Record change with time. Absorbance each 10 seconds.", highlight: ['n2'] },
      { title: "Take initial slope", text: "Find the starting rate. Use only the straight part.", highlight: ['n3'] },
      { title: "Convert to units", text: "Express as U. Beer-Lambert law.", highlight: ['n4'] },
      { title: "Store the enzyme", text: "Keep it active. Glycerol, cold, buffer.", highlight: ['n5'] },
    ],
  },
};
