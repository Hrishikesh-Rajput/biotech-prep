import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bp-sterilization-design",
  title: "Sterilization Design",
  summary: "Heat kill kinetics, Del factor and air filtration.",
  what: "Sterilisation removes or kills all living cells and spores in the medium, the vessel and the incoming air. Heat is the usual method for liquids because it is reliable and cheap. Thermal death follows first order kinetics: dN/dt = -kd N, so ln(N0/N) = kd t, where N0 is the starting number of viable cells or spores, N the number after time t and kd the specific death rate constant (per minute). The death rate constant depends on temperature by the Arrhenius law: kd = A exp(-Ed/RT), with Ed the activation energy of death. Since Ed for spore death is much larger than for loss of vitamins, high temperature for a short time kills spores with less damage to the medium (HTST). The Del factor is the design criterion: nabla = ln(N0/N) = kd t. In batch sterilisation heating and cooling add to the total: nabla total = nabla heating + nabla holding + nabla cooling. In continuous sterilisation the medium is heated by steam injection or heat exchanger, held in a holding tube for time t, and flash cooled. The holding time is t = nabla / kd. Air is sterilised by filters: depth filters of glass wool or fibres, or membrane cartridge filters of about 0.2 micrometre pore size. Microbes are removed by impaction, interception, diffusion and electrostatic attraction, not simply by sieving.",
  why: "One surviving contaminant can ruin a whole batch, so the kill must be designed with numbers.",
  history: [
    {"year":"1862","event":"Pasteur's experiments disprove spontaneous generation and support heat sterilisation."},
    {"year":"1879","event":"Chamberland builds the pressure steam sterilizer, the first autoclave."},
    {"year":"1959","event":"Deindoerfer and Humphrey publish the analytical method for sterilisation design."},
  ],
  now: "Continuous HTST sterilisers and cartridge air filters are standard in large fermentation plants.",
  how: [
    "Find N0 from the load: concentration of spores in the medium multiplied by the volume.",
    "Choose the acceptable final number N, for example one survivor in a thousand batches (N = 0.001).",
    "Calculate the Del factor: nabla = ln(N0/N).",
    "Find kd at the sterilisation temperature from the Arrhenius equation or a table.",
    "Calculate the holding time: t = nabla / kd (batch: subtract the heating and cooling contributions).",
    "Worked example: 1000 L of medium with 10^5 spores per litre, so N0 = 10^8. Allow N = 0.001. nabla = ln(10^8 / 0.001) = ln(10^11) = 25.3. If kd = 1.8 per minute at 121 °C, holding time t = 25.3 / 1.8 = 14 minutes.",
  ],
  production: [
    {"title":"Batch sterilisation","text":"The medium is heated in the fermenter by steam and held at 121 °C."},
    {"title":"Continuous sterilisation","text":"Large volumes are heated quickly at higher temperature and held briefly to save nutrients."},
    {"title":"Air sterilisation","text":"Depth or membrane filters make the sparged air sterile."},
  ],
  keyPoints: [
    "Thermal death is first order: ln(N0/N) = kd t.",
    "Arrhenius: kd = A exp(-Ed/RT).",
    "Del factor nabla = ln(N0/N); nabla total = heating + holding + cooling.",
    "Decimal reduction time D = 2.303 / kd.",
    "High temperature short time keeps vitamins and sugars because spore death has the higher activation energy.",
    "Air filters of about 0.2 micrometre give sterile air; they work by impaction, interception, diffusion and electrostatic attraction.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Thermal death kinetics", '#3B82F6', "Cells die at a first order rate.", "ln(N0/N) = kd t.", "Plot ln N against time: a straight line.", "Slope gives -kd."),
      node('n1', 50, 74, 220, 40, "Arrhenius relation", '#EF4444', "kd rises sharply with temperature.", "kd = A exp(-Ed/RT).", "Spores need much heat.", "Explains HTST design."),
      node('n2', 50, 138, 220, 40, "Del factor", '#F59E0B', "Measure of the kill needed.", "nabla = ln(N0/N).", "25.3 in the example.", "Always show the ln."),
      node('n3', 50, 202, 220, 40, "Batch sterilisation", '#10B981', "Heat the medium in the vessel.", "Heat, hold, cool; add the three nabla values.", "Steam at 121 °C.", "Cooling and heating also kill."),
      node('n4', 50, 266, 220, 40, "Continuous sterilisation", '#8B5CF6', "Flow through heater, holding tube, cooler.", "Holding time t = nabla / kd.", "Steam injection at high T.", "Gives less nutrient damage."),
      node('n5', 50, 330, 220, 40, "Air filter", '#3B82F6', "Removes microbes from the air.", "Glass wool or membrane of 0.2 micrometre.", "Inlet and exhaust filters.", "Name the removal mechanisms."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Thermal death kinetics", text: "Cells die at a first order rate. ln(N0/N) = kd t.", highlight: ['n0'] },
      { title: "Arrhenius relation", text: "kd rises sharply with temperature. kd = A exp(-Ed/RT).", highlight: ['n1'] },
      { title: "Del factor", text: "Measure of the kill needed. nabla = ln(N0/N).", highlight: ['n2'] },
      { title: "Batch sterilisation", text: "Heat the medium in the vessel. Heat, hold, cool; add the three nabla values.", highlight: ['n3'] },
      { title: "Continuous sterilisation", text: "Flow through heater, holding tube, cooler. Holding time t = nabla / kd.", highlight: ['n4'] },
      { title: "Air filter", text: "Removes microbes from the air. Glass wool or membrane of 0.2 micrometre.", highlight: ['n5'] },
    ],
  },
};
