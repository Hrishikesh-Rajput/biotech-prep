import { node } from '../../cellbiology/unit4/node';

export default {
  id: "eb-tertiary-treatment",
  title: "Tertiary Treatment",
  summary: "Removing nitrogen, phosphate and germs after secondary treatment.",
  what: "Tertiary (advanced) treatment polishes secondary effluent to remove nutrients, remaining organics and pathogens before discharge or reuse. Nitrogen removal has two biological steps. Nitrification is aerobic and done by autotrophs: Nitrosomonas oxidizes ammonium to nitrite (NH4+ to NO2-) and Nitrobacter oxidizes nitrite to nitrate (NO2- to NO3-). It uses about 4.57 g O2 per g NH4-N and consumes alkalinity (about 7.14 g as CaCO3 per g N). Denitrification is anoxic and done by heterotrophs like Pseudomonas and Paracoccus, which use nitrate instead of oxygen: NO3- to NO2- to NO to N2O to N2 gas, needing an organic carbon source such as sewage BOD or methanol. In the Ludzack-Ettinger (MLE) design an anoxic tank comes before the aeration tank with nitrate-rich recycle. Anammox bacteria convert NH4+ and NO2- directly to N2. Phosphate is removed chemically by adding alum, ferric chloride or lime that precipitate it, or biologically (EBPR) by polyphosphate-accumulating organisms: in an anaerobic zone they release P while storing carbon as PHA, and in an aerobic zone they take up extra P as polyphosphate. Disinfection kills pathogens by chlorination (chlorine, with chloramine and breakpoint chlorination), ultraviolet light at 254 nm, or ozone.",
  why: "Excess N and P cause eutrophication in lakes and rivers, and nitrate and germs make water unsafe, so tertiary treatment protects water bodies and allows reuse.",
  history: [
    {"year":"1908","event":"Chlorine is first used to disinfect a public water supply at Jersey City, USA."},
    {"year":"1962","event":"Ludzack and Ettinger propose the anoxic-aerobic arrangement for nitrogen removal."},
    {"year":"1995","event":"Anammox (anaerobic ammonium oxidation) bacteria are described from the Delft wastewater plant in the Netherlands."},
  ],
  now: "Many plants must now meet low N and P discharge limits, using nitrogen removal designs, EBPR, UV disinfection and reuse for irrigation or industry.",
  how: [
    "Nitrification: in the aerobic zone with long SRT, NH4+ is oxidized to NO2- by Nitrosomonas, then to NO3- by Nitrobacter. Oxygen and alkalinity are used.",
    "Denitrification: nitrate-rich liquor is recycled to an anoxic tank. Heterotrophs use BOD as carbon and nitrate as electron acceptor and release N2 gas.",
    "Phosphorus: add alum (Al2(SO4)3) or FeCl3 to precipitate AlPO4 or FePO4, which settles as sludge. Or run an anaerobic then aerobic sequence so PAOs take up extra P.",
    "Filtration through sand or membranes removes the leftover suspended solids.",
    "Disinfect by chlorine contact (for example 30 minutes), UV at 254 nm, which forms thymine dimers in DNA, or ozone. Residual chlorine and by-products like trihalomethanes must be watched.",
    "Worked example: 40 mg/L NH4-N needs about 40 x 4.57 = 183 mg/L O2 for nitrification and uses about 40 x 7.14 = 286 mg/L alkalinity as CaCO3. Removing 30 mg/L of nitrate-N by denitrification returns about 30 x 3.57 = 107 mg/L alkalinity.",
  ],
  production: [
    {"title":"Nutrient control","text":"Prevents algal blooms and eutrophication in lakes and rivers."},
    {"title":"Water reuse","text":"Disinfected tertiary effluent is used for irrigation, industry cooling and gardens."},
    {"title":"Drinking and recreation safety","text":"Disinfection keeps coliform counts low and protects health."},
  ],
  keyPoints: [
    "Nitrification: NH4+ to NO2- (Nitrosomonas) to NO3- (Nitrobacter). Aerobic, autotrophic, uses alkalinity.",
    "Denitrification: NO3- to NO2- to NO to N2O to N2. Anoxic, heterotrophic, needs organic carbon.",
    "Anammox: NH4+ plus NO2- gives N2, with no organic carbon and little oxygen.",
    "Phosphate removal: chemical (alum, FeCl3, lime) or biological EBPR with PAOs.",
    "Disinfection: chlorine, UV (254 nm), ozone. Chlorine leaves a residual and can form THMs; UV and ozone leave none.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Secondary effluent", '#3B82F6', "Contains NH4+ and phosphate.", "Comes from the clarifier.", "Treated BOD but rich in nutrients.", "Starting point of the nitrogen path."),
      node('n1', 50, 74, 220, 40, "Nitrification", '#EF4444', "NH4+ to NO2- to NO3-.", "Nitrosomonas then Nitrobacter, with O2.", "Autotrophs, slow growers.", "Needs long SRT and alkalinity."),
      node('n2', 50, 138, 220, 40, "Denitrification", '#F59E0B', "NO3- to N2 gas.", "Anoxic zone, organic carbon as electron donor.", "Pseudomonas, Paracoccus.", "Gives back alkalinity."),
      node('n3', 50, 202, 220, 40, "Phosphate removal", '#10B981', "Take P out of the water.", "Alum or FeCl3 precipitation, or EBPR with PAOs.", "Chemical sludge or P-rich biomass.", "Name both routes."),
      node('n4', 50, 266, 220, 40, "Disinfection", '#8B5CF6', "Kills pathogens.", "Chlorine contact, UV at 254 nm or ozone.", "Coliform below the limit.", "Compare the three methods."),
      node('n5', 50, 330, 220, 40, "Treated water", '#3B82F6', "Safe to discharge or reuse.", "Low N, P and germs.", "Used for irrigation or industry.", "Final box of the flow."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Secondary effluent", text: "Contains NH4+ and phosphate. Comes from the clarifier.", highlight: ['n0'] },
      { title: "Nitrification", text: "NH4+ to NO2- to NO3-. Nitrosomonas then Nitrobacter, with O2.", highlight: ['n1'] },
      { title: "Denitrification", text: "NO3- to N2 gas. Anoxic zone, organic carbon as electron donor.", highlight: ['n2'] },
      { title: "Phosphate removal", text: "Take P out of the water. Alum or FeCl3 precipitation, or EBPR with PAOs.", highlight: ['n3'] },
      { title: "Disinfection", text: "Kills pathogens. Chlorine contact, UV at 254 nm or ozone.", highlight: ['n4'] },
      { title: "Treated water", text: "Safe to discharge or reuse. Low N, P and germs.", highlight: ['n5'] },
    ],
  },
};
