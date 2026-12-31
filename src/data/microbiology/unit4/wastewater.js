import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-wastewater",
  title: "Wastewater Treatment and BOD",
  summary: "Primary, secondary and tertiary treatment of sewage, and how BOD measures its strength.",
  what: "Wastewater (sewage) treatment removes solids, organic matter, nutrients and germs from used water so that it can be released or reused safely. Preliminary treatment uses screens and grit chambers to remove rags and sand. Primary treatment is physical: sewage rests 1 to 2 hours in a sedimentation tank (primary clarifier), solids settle as primary sludge, oil is skimmed, and about 25 to 35 percent of BOD and 50 to 70 percent of suspended solids are removed. Secondary treatment is biological: aerobic microbes oxidise dissolved organic matter to CO2, water and new cells, removing about 85 to 95 percent of BOD. In the activated sludge process the effluent is mixed with flocs of bacteria (Zoogloea ramigera, Pseudomonas) and protozoa (Vorticella) in an aeration tank for 4 to 8 hours, flocs settle in the secondary clarifier, part of the sludge is returned (RAS) and the rest is wasted; filamentous bacteria such as Sphaerotilus cause sludge bulking. Other secondary units are the trickling filter (biofilm on stones), the oxidation pond and the anaerobic UASB reactor. Tertiary treatment polishes the water: nitrification (Nitrosomonas, Nitrobacter) and denitrification (Pseudomonas), phosphorus removal (alum or polyphosphate bacteria), filtration and disinfection by chlorine, UV or ozone. Sludge is digested anaerobically to give biogas of 60 to 65 percent methane and manure. BOD (biochemical oxygen demand) is the oxygen microbes use in 5 days at 20 C in the dark to oxidise the biodegradable matter in a sample, in mg/L; high BOD means heavy pollution. For the unseeded dilution method BOD = (DOi - DOf) / P, where DOi is dissolved oxygen on day 0 (mg/L), DOf is dissolved oxygen after 5 days (mg/L) and P = volume of sample / volume of bottle (same units, no unit). The test is valid only if DO falls by at least 2 mg/L and DOf stays at least 1 mg/L. COD uses hot dichromate, is always equal to or higher than BOD, and a BOD5/COD ratio above about 0.5 means the waste is easily biodegradable.",
  why: "Untreated sewage spreads disease and, through its BOD, takes oxygen from rivers and kills fish.",
  history: [
    {"year":"1914","event":"Ardern and Lockett at Manchester develop the activated sludge process."},
    {"year":"1890s","event":"Trickling filters are developed and tested for sewage treatment in England and the USA."},
    {"year":"1970s","event":"The anaerobic UASB reactor is developed by Lettinga in the Netherlands."},
  ],
  now: "Municipal sewage plants and industrial effluent plants reuse treated water and make biogas from sludge; India sets a discharge BOD limit of about 30 mg/L.",
  how: [
    "Screen and grit chamber remove rags and sand; the primary clarifier settles solids (25 to 35 percent BOD removed).",
    "Activated sludge: primary effluent plus bacterial floc in an aeration tank for 4 to 8 h, then the secondary clarifier; return sludge to the tank (BOD removal 85 to 95 percent).",
    "Tertiary: nitrification then denitrification, chemical or biological phosphorus removal, filtration and chlorine or UV disinfection.",
    "Sludge goes to an anaerobic digester (about 35 C, 15 to 30 days) giving biogas and stabilised sludge.",
    "BOD formula: BOD (mg/L) = (DOi - DOf) / P, with P = V(sample) / V(bottle); DOi and DOf in mg/L, volumes in mL.",
    "Worked example: 5 mL sample made to 300 mL, DOi = 8.6 mg/L, DOf = 3.8 mg/L. P = 5/300 = 0.01667; drop = 8.6 - 3.8 = 4.8 mg/L (valid); BOD = 4.8 / 0.01667 = 288 mg/L; with COD 450 mg/L the ratio is 0.64, so easily biodegradable.",
  ],
  production: [
    {"title":"Sewage treatment plants","text":"Cities treat sewage in activated sludge or UASB plants before release to rivers, protecting public health."},
    {"title":"Industrial effluent","text":"Dairy, distillery, paper and textile units use anaerobic and aerobic reactors to cut BOD before discharge."},
    {"title":"Water reuse and energy","text":"Treated water goes to irrigation and cooling; digester biogas runs engines and the dried sludge becomes manure."},
  ],
  keyPoints: [
    "Primary = physical settling; secondary = biological oxidation (activated sludge, trickling filter, UASB); tertiary = N and P removal, filtration, disinfection.",
    "Activated sludge: aeration tank, secondary clarifier, return activated sludge; sludge bulking by filamentous bacteria.",
    "BOD = (DOi - DOf) / P; P = V(sample) / V(bottle); 5 days, 20 C, dark; valid if drop is at least 2 mg/L and DOf at least 1 mg/L.",
    "COD (dichromate) is equal to or greater than BOD; BOD5/COD above 0.5 means biodegradable.",
    "Sludge is digested anaerobically to biogas (60 to 65 percent methane).",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Preliminary and primary", '#3B82F6', "Screens, grit chamber and the sedimentation tank.", "Solids settle in 1 to 2 hours; oil skimmed.", "Removes 25 to 35 percent of BOD.", "Say it is physical, not biological."),
      node('n1', 50, 74, 220, 40, "Activated sludge process", '#EF4444', "Aerobic floc of bacteria and protozoa oxidises organic matter.", "Aeration tank 4 to 8 h, clarifier, return sludge, waste sludge.", "Zoogloea, Vorticella; bulking by Sphaerotilus.", "Draw the loop with RAS."),
      node('n2', 50, 138, 220, 40, "Trickling filter and UASB", '#F59E0B', "Biofilm on stones; anaerobic sludge blanket reactor.", "Effluent sprayed on media; or flows up through granules making biogas.", "Low power plants in India.", "Name two other secondary methods."),
      node('n3', 50, 202, 220, 40, "Tertiary treatment", '#10B981', "Polishing for nutrients and germs.", "Nitrification, denitrification, P removal, filtration, chlorine or UV.", "Treated water reused for irrigation.", "Name the organisms of N removal."),
      node('n4', 50, 266, 220, 40, "Sludge digestion", '#8B5CF6', "Anaerobic digestion of sludge.", "About 35 C for 15 to 30 days gives methane.", "Biogas and manure.", "State the methane percentage."),
      node('n5', 50, 330, 220, 40, "BOD test", '#3B82F6', "Oxygen used by microbes in 5 days at 20 C.", "BOD = (DOi - DOf) / P with P = V(sample) / V(bottle).", "8.6 and 3.8 mg/L in 5 mL of 300 mL gives 288 mg/L.", "Write the formula, units and validity limits."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Preliminary and primary", text: "Screens, grit chamber and the sedimentation tank. Solids settle in 1 to 2 hours; oil skimmed.", highlight: ['n0'] },
      { title: "Activated sludge process", text: "Aerobic floc of bacteria and protozoa oxidises organic matter. Aeration tank 4 to 8 h, clarifier, return sludge, waste sludge.", highlight: ['n1'] },
      { title: "Trickling filter and UASB", text: "Biofilm on stones; anaerobic sludge blanket reactor. Effluent sprayed on media; or flows up through granules making biogas.", highlight: ['n2'] },
      { title: "Tertiary treatment", text: "Polishing for nutrients and germs. Nitrification, denitrification, P removal, filtration, chlorine or UV.", highlight: ['n3'] },
      { title: "Sludge digestion", text: "Anaerobic digestion of sludge. About 35 C for 15 to 30 days gives methane.", highlight: ['n4'] },
      { title: "BOD test", text: "Oxygen used by microbes in 5 days at 20 C. BOD = (DOi - DOf) / P with P = V(sample) / V(bottle).", highlight: ['n5'] },
    ],
  },
};
