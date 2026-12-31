import { node } from '../../cellbiology/unit4/node';

export default {
  id: "eb-pollution-indicators",
  title: "Pollution Indicators: DO, BOD, COD, TOC and Coliform Count",
  summary: "Simple tests that tell how polluted water is, with the BOD and COD calculations and the oxygen sag curve.",
  what: "Water quality is judged by indicator tests. Dissolved oxygen (DO) is the oxygen dissolved in water; clean water at 20 °C holds about 9 mg/L at saturation, fish need about 4 to 5 mg/L, and DO falls when organic waste is degraded, when water is warm or salty. Biochemical oxygen demand (BOD) is the oxygen used by microbes to oxidise the biodegradable organic matter in a sample; the standard test is BOD5, incubation for 5 days at 20 °C in the dark (so algae cannot make oxygen), and about 68 percent of the carbonaceous demand is met in 5 days when k is 0.23 per day. Untreated domestic sewage has a BOD5 of about 200 to 300 mg/L, while a clean river is below 2 mg/L. Chemical oxygen demand (COD) is the oxygen equivalent of organic matter that a strong oxidant (potassium dichromate in strong sulfuric acid, silver sulfate catalyst, 2 hours reflux at 150 °C) can oxidise; mercuric sulfate removes chloride interference. COD is always equal to or larger than BOD because it also oxidises non-biodegradable matter, and the BOD/COD ratio above about 0.5 shows easily biodegradable waste. Total organic carbon (TOC) is the carbon in organic compounds, measured by burning the sample at high temperature (about 680 °C) or oxidising with persulfate and UV, and measuring CO2 by infrared detector; TOC = total carbon minus inorganic carbon. The coliform count shows faecal contamination: coliforms and E. coli are harmless indicators of the possible presence of pathogens, and are counted by the multiple tube MPN method (presumptive, confirmed and completed tests using lactose broth with gas production) or by membrane filtration; drinking water must have zero E. coli per 100 mL. The oxygen sag curve, described by Streeter and Phelps in 1925, shows DO along a river below a sewage outfall: oxygen falls in the zone of degradation and active decomposition as BOD is consumed, reaches a minimum (critical point) when the rate of deoxygenation equals the rate of reaeration, and then rises in the recovery zone back to clean water. The oxygen deficit D equals saturation DO minus actual DO, and dD/dt = k1 L - k2 D, where k1 is the deoxygenation constant, k2 the reaeration constant and L the remaining BOD.",
  why: "These tests are fast, cheap and legal basis for effluent limits, treatment design and river classification.",
  history: [
    {"year":"1925","event":"Streeter and Phelps describe the oxygen sag on the Ohio River."},
    {"year":"1908","event":"The Royal Commission on Sewage Disposal in the United Kingdom adopts the 5-day, 18 °C test; the 20 °C standard follows later."},
    {"year":"1885","event":"Theodor Escherich isolates the colon bacterium later named Escherichia coli."},
  ],
  now: "BOD, COD and TOC are used daily to control treatment plants and to check effluent against CPCB limits (for example BOD 30 mg/L for discharge to inland water).",
  how: [
    "BOD unseeded: BOD (mg/L) = (DOi - DOf) / P, where DOi is initial DO, DOf is DO after 5 days at 20 °C, and P is the decimal fraction of sample in the bottle (sample volume / bottle volume).",
    "Worked BOD example: 5 mL sample in a 300 mL bottle gives P = 5/300 = 0.0167; DOi = 8.6 mg/L, DOf = 4.1 mg/L, drop = 4.5 mg/L; BOD = 4.5 / 0.0167 = 270 mg/L. A valid bottle shows a drop of at least 2 mg/L and a final DO of at least 1 mg/L; seeded BOD subtracts the seed correction.",
    "COD by dichromate reflux: COD (mg/L) = (A - B) x M x 8000 / mL sample, where A is mL of FAS used for the blank, B is mL of FAS used for the sample, M is FAS molarity and 8000 is the milliequivalent weight of oxygen (8) times 1000.",
    "Worked COD example: 20 mL sample, blank 24.0 mL, sample 14.0 mL, M = 0.10; COD = (24.0 - 14.0) x 0.10 x 8000 / 20 = 400 mg/L. Titration uses ferroin indicator (blue-green to reddish brown end point).",
    "Coliform MPN: inoculate lactose broth tubes with dilutions, read gas and acid after 24 to 48 hours at 35 to 37 °C, then compare the count of positive tubes with the MPN table to get coliforms per 100 mL.",
  ],
  production: [
    {"title":"Effluent compliance","text":"A factory measures BOD5 and COD daily; if BOD exceeds 30 mg/L it must improve treatment before discharge."},
    {"title":"Treatment plant control","text":"The BOD/COD ratio tells whether biological treatment is suitable (ratio above 0.5) or chemical treatment is needed."},
    {"title":"River management","text":"Oxygen sag modelling decides how much waste a river can take before DO falls below 4 mg/L."},
  ],
  keyPoints: [
    "BOD5 test: 5 days, 20 °C, dark; BOD = (DOi - DOf) / P for unseeded samples; COD is larger than BOD.",
    "COD uses K2Cr2O7, H2SO4, Ag2SO4 catalyst, HgSO4 for chloride; COD = (A - B) x M x 8000 / mL sample.",
    "TOC = total carbon - inorganic carbon, measured as CO2 by NDIR after combustion.",
    "Coliforms (E. coli) indicate faecal contamination; MPN method has presumptive, confirmed and completed tests; drinking water has zero per 100 mL.",
    "Oxygen sag curve: zones of degradation, active decomposition and recovery with a critical point; dD/dt = k1 L - k2 D.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Dissolved oxygen", '#3B82F6', "Oxygen dissolved in water, about 9 mg/L at 20 °C when saturated.", "Winkler titration or oxygen electrode.", "Fish need above 4 mg/L.", "Low DO shows pollution."),
      node('n1', 50, 74, 220, 40, "BOD5", '#EF4444', "Oxygen used by microbes in 5 days at 20 °C.", "DOi minus DOf divided by P.", "Sewage 200 to 300 mg/L.", "Write the formula and conditions."),
      node('n2', 50, 138, 220, 40, "COD", '#F59E0B', "Oxygen needed for chemical oxidation of all organics.", "Reflux with dichromate, titrate with FAS.", "COD above BOD always.", "Give the 8000 factor."),
      node('n3', 50, 202, 220, 40, "TOC", '#10B981', "Total carbon in organic compounds.", "Combustion to CO2, detected by infrared.", "Fast test, takes minutes.", "TOC = TC minus IC."),
      node('n4', 50, 266, 220, 40, "Coliform count", '#8B5CF6', "Indicator of faecal contamination.", "MPN tubes or membrane filter.", "Zero E. coli per 100 mL in drinking water.", "Why an indicator and not the pathogen."),
      node('n5', 50, 330, 220, 40, "Oxygen sag curve", '#3B82F6', "Fall and rise of DO below a sewage outfall.", "Deoxygenation by BOD against reaeration.", "Minimum DO at the critical point.", "Draw and mark the zones."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Dissolved oxygen", text: "Oxygen dissolved in water, about 9 mg/L at 20 °C when saturated. Winkler titration or oxygen electrode.", highlight: ['n0'] },
      { title: "BOD5", text: "Oxygen used by microbes in 5 days at 20 °C. DOi minus DOf divided by P.", highlight: ['n1'] },
      { title: "COD", text: "Oxygen needed for chemical oxidation of all organics. Reflux with dichromate, titrate with FAS.", highlight: ['n2'] },
      { title: "TOC", text: "Total carbon in organic compounds. Combustion to CO2, detected by infrared.", highlight: ['n3'] },
      { title: "Coliform count", text: "Indicator of faecal contamination. MPN tubes or membrane filter.", highlight: ['n4'] },
      { title: "Oxygen sag curve", text: "Fall and rise of DO below a sewage outfall. Deoxygenation by BOD against reaeration.", highlight: ['n5'] },
    ],
  },
};
