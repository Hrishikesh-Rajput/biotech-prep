import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bp-growth-stoichiometry",
  title: "Growth Stoichiometry and Yield Coefficients",
  summary: "Yields, elemental balances, degree of reduction and RQ.",
  what: "Growth stoichiometry describes how much substrate is turned into cells, product and by-products. Yield coefficients are ratios of amounts formed or used: Yx/s = grams of cells formed per gram of substrate consumed, Yp/s = grams of product per gram of substrate, Yx/O2 = grams of cells per gram of oxygen consumed. Yields are written as -dX/dS and so on, and are positive numbers. A growth equation can be written as CHxOy + a O2 + b NH3 gives c CHaObNd (biomass) + d CO2 + e H2O, where typical biomass is CH1.8O0.5N0.2 with molecular mass about 24.6 g/mol. The unknown coefficients are found from elemental balances for C, H, O and N. Degree of reduction gamma is the number of available electrons per carbon atom: C = 4, H = 1, O = -2 and N = -3 when ammonia is the nitrogen source. Electrons are conserved, so the available electron balance gives one more equation. The respiratory quotient RQ is moles of CO2 produced divided by moles of O2 consumed. RQ is about 1 for glucose, about 0.67 for ethanol and about 0.5 for hydrocarbons. When maintenance needs are included the observed yield falls at low growth rate (Pirt equation: 1/Yx/s = 1/Yx/s true + m/mu).",
  why: "Stoichiometry predicts oxygen demand, heat release and the maximum amount of cells or product.",
  history: [
    {"year":"1942","event":"Monod measures the yield of bacterial growth on limiting substrates."},
    {"year":"1965","event":"Pirt introduces the maintenance concept for growth yields."},
    {"year":"1978","event":"Erickson and co-workers use degree of reduction balances for microbial growth."},
  ],
  now: "RQ from exhaust gas analysis is used online to monitor and control fermentations.",
  how: [
    "Write the unbalanced growth equation with the substrate, O2, NH3, biomass, CO2 and H2O.",
    "Write the elemental balances for C, H, O and N and solve for the coefficients.",
    "Cross-check with the degree of reduction balance: gamma of substrate = a x 4 + c x gamma of biomass.",
    "Calculate the yields Yx/s and Yx/O2 from the coefficients and molecular masses.",
    "Calculate RQ = CO2 formed / O2 used.",
    "Worked example: C6H12O6 + a O2 + b NH3 gives 4 CH1.8O0.5N0.2 + d CO2 + e H2O. C balance: d = 2. N balance: b = 0.8. H balance: 12 + 3b = 7.2 + 2e, so e = 3.6. O balance: 6 + 2a = 2 + 4 + 3.6, so a = 1.8. Then Yx/s = 4 x 24.6 / 180 = 0.55 g/g, Yx/O2 = 98.4 / (1.8 x 32) = 1.7 g/g and RQ = 2 / 1.8 = 1.1.",
  ],
  production: [
    {"title":"Aeration design","text":"Yx/O2 gives the oxygen the fermenter must supply."},
    {"title":"Medium cost","text":"Yx/s tells how much sugar is needed for each kg of cells."},
    {"title":"Online control","text":"RQ shows a shift from sugar to ethanol use in yeast fed-batch culture."},
  ],
  keyPoints: [
    "Yx/s = mass of cells formed / mass of substrate consumed.",
    "Degree of reduction: C = 4, H = 1, O = -2, N = -3 (NH3 source); glucose has gamma = 4.",
    "RQ = moles CO2 produced / moles O2 consumed; about 1.0 for glucose.",
    "Typical biomass formula is CH1.8O0.5N0.2 with mass about 24.6 g/mol.",
    "Maintenance lowers the observed yield at low growth rates.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Yield coefficients", '#3B82F6', "Ratios of formed to consumed.", "Yx/s, Yp/s, Yx/O2.", "Yx/s about 0.5 g/g on glucose.", "Give units: g per g."),
      node('n1', 50, 74, 220, 40, "Elemental balance", '#EF4444', "Atoms are conserved.", "Balance C, H, O and N.", "Solve for a, b, c, d, e.", "Needs one more datum such as a yield."),
      node('n2', 50, 138, 220, 40, "Degree of reduction", '#F59E0B', "Electrons available per carbon.", "C 4, H 1, O -2, N -3.", "Glucose gamma = 4.", "Electron balance checks the equation."),
      node('n3', 50, 202, 220, 40, "Respiratory quotient", '#10B981', "CO2 made per O2 used.", "Measure gas in and out.", "Glucose 1.0, ethanol 0.67.", "Shows the substrate type."),
      node('n4', 50, 266, 220, 40, "Maintenance", '#8B5CF6', "Energy to stay alive, not to grow.", "Pirt: 1/Yobs = 1/Ytrue + m/mu.", "Lowers yield at slow growth.", "Linked to Yx/s."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Yield coefficients", text: "Ratios of formed to consumed. Yx/s, Yp/s, Yx/O2.", highlight: ['n0'] },
      { title: "Elemental balance", text: "Atoms are conserved. Balance C, H, O and N.", highlight: ['n1'] },
      { title: "Degree of reduction", text: "Electrons available per carbon. C 4, H 1, O -2, N -3.", highlight: ['n2'] },
      { title: "Respiratory quotient", text: "CO2 made per O2 used. Measure gas in and out.", highlight: ['n3'] },
      { title: "Maintenance", text: "Energy to stay alive, not to grow. Pirt: 1/Yobs = 1/Ytrue + m/mu.", highlight: ['n4'] },
    ],
  },
};
