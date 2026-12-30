import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bp-balances",
  title: "Units, Material and Energy Balances",
  summary: "Conservation laws used to design every process.",
  what: "Process calculations use consistent units and dimensions. SI units are preferred: kg, m, s, mol, K, J, W. Every term in an equation must have the same dimensions, and a conversion factor changes units, for example 1 kcal is 4.184 kJ. A balance is an accounting of a conserved quantity over a chosen system boundary: accumulation = input - output + generation - consumption. For mass, total mass is conserved, but a single component such as glucose or cells can be generated or consumed by reaction. In a steady state process nothing changes with time, so accumulation is zero. In an unsteady (transient) process such as batch or fed-batch culture the amounts change with time and the accumulation term is kept. The energy balance follows the first law: heat in plus work in minus heat out equals the change in energy. In fermenters the main heat sources are metabolic heat and stirring work, and the heat is removed by cooling water. Metabolic heat is about 460 kJ per mole of oxygen consumed. Always draw a block diagram, pick a basis such as 1 hour or 100 kg, write the balances and solve.",
  why: "Balances show how much feed, air, water and cooling are needed before a plant is built.",
  history: [
    {"year":"1789","event":"Lavoisier states that mass is conserved in chemical change."},
    {"year":"1840s","event":"Joule measures the mechanical equivalent of heat and supports the first law of energy."},
    {"year":"1969","event":"Cooney, Wang and Wang relate heat evolved in microbial growth to oxygen uptake."},
  ],
  now: "Computer flowsheet software solves large mass and energy balances for whole plants.",
  how: [
    "Draw the process block diagram and mark the system boundary.",
    "Choose a basis and use consistent units.",
    "Write the balance: accumulation = input - output + generation - consumption.",
    "At steady state set accumulation to zero and solve the algebraic equations.",
    "For a transient case write dM/dt = F in - F out + generation - consumption and integrate.",
    "Worked example: 100 kg/h of 10 percent glucose is mixed with 50 kg/h of 40 percent glucose at steady state. Glucose in = 10 + 20 = 30 kg/h; total out = 150 kg/h; so the product is 30/150 = 20 percent glucose.",
  ],
  production: [
    {"title":"Medium makeup","text":"Feed rates of nutrient streams are fixed by material balances."},
    {"title":"Cooling design","text":"The energy balance gives the cooling water needed to remove metabolic heat."},
    {"title":"Batch to continuous","text":"Transient balances predict how concentrations change with time."},
  ],
  keyPoints: [
    "Accumulation = input - output + generation - consumption.",
    "Steady state means accumulation is zero.",
    "Total mass is conserved but moles may not be, because reactions change mole numbers.",
    "Metabolic heat is about 460 kJ per mol of O2 consumed.",
    "Check dimensional homogeneity: both sides of an equation must have the same units.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "System boundary", '#3B82F6', "The region the balance is written for.", "Draw a box around the vessel or the whole plant.", "Fermenter as the system.", "Streams crossing it are inputs or outputs."),
      node('n1', 50, 74, 220, 40, "General balance", '#EF4444', "Accounting for a conserved quantity.", "Accumulation = in - out + generation - consumption.", "Glucose in a fermenter.", "Learn this form."),
      node('n2', 50, 138, 220, 40, "Steady state", '#F59E0B', "No change with time.", "Set accumulation to zero.", "Continuous mixer.", "Flow in equals flow out for total mass."),
      node('n3', 50, 202, 220, 40, "Unsteady state", '#10B981', "Quantities change with time.", "Keep the accumulation term dM/dt.", "Batch culture.", "Needs an integration."),
      node('n4', 50, 266, 220, 40, "Energy balance", '#8B5CF6', "First law applied to the system.", "Heat from metabolism and stirring is removed by cooling.", "About 460 kJ per mol O2.", "Remember the unit conversions."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "System boundary", text: "The region the balance is written for. Draw a box around the vessel or the whole plant.", highlight: ['n0'] },
      { title: "General balance", text: "Accounting for a conserved quantity. Accumulation = in - out + generation - consumption.", highlight: ['n1'] },
      { title: "Steady state", text: "No change with time. Set accumulation to zero.", highlight: ['n2'] },
      { title: "Unsteady state", text: "Quantities change with time. Keep the accumulation term dM/dt.", highlight: ['n3'] },
      { title: "Energy balance", text: "First law applied to the system. Heat from metabolism and stirring is removed by cooling.", highlight: ['n4'] },
    ],
  },
};
