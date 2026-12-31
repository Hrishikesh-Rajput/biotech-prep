import { node } from '../../cellbiology/unit4/node';

export default {
  id: "pt-media-ms",
  title: "Nutrient Media and MS Medium",
  summary: "What goes into a plant culture medium and the MS recipe.",
  what: "A plant culture medium supplies water, inorganic nutrients, a carbon source, vitamins, growth regulators and a gelling agent. The best known is MS medium of Murashige and Skoog (1962), developed for tobacco and rich in nitrate and ammonium (about 39.4 mM nitrate and 20.6 mM ammonium). Macronutrients are used in large amounts: nitrogen, phosphorus, potassium, calcium, magnesium and sulphur, supplied as NH4NO3 (1650 mg per litre), KNO3 (1900), CaCl2·2H2O (440), MgSO4·7H2O (370) and KH2PO4 (170). Micronutrients are needed in tiny amounts: iron as FeSO4·7H2O (27.8 mg per litre) with Na2EDTA (37.3) so that it stays available, plus manganese, zinc, boron, iodine, molybdenum, copper and cobalt. Vitamins in MS are thiamine, pyridoxine, nicotinic acid, with glycine and myo-inositol (100 mg per litre). Sucrose at 30 g per litre is the usual carbon source because cultured cells are not fully photosynthetic. Agar at 0.6 to 0.8 percent (6 to 8 g per litre) gels the medium; gellan gum (Gelrite) is a clear alternative. pH is set to 5.7 to 5.8 before autoclaving. Other media are B5 (Gamborg), White, N6 and Woody Plant Medium.",
  why: "The medium decides whether explants grow, form callus or regenerate, so recipe and pH are critical.",
  history: [
    {"year":"1943","event":"White publishes White medium."},
    {"year":"1962","event":"Murashige and Skoog publish MS medium for tobacco."},
    {"year":"1968","event":"Gamborg designs B5 medium for soybean cell cultures."},
  ],
  now: "MS and its half strength versions are the default medium for most crops.",
  how: [
    "Make stock solutions of macro, micro, iron and vitamins.",
    "Mix measured volumes, add sucrose and myo-inositol, and dissolve.",
    "Adjust pH to 5.7 to 5.8 with NaOH or HCl.",
    "Add agar, heat to dissolve, and dispense into vessels.",
    "Autoclave at 121 °C for 15 to 20 minutes and cool.",
  ],
  production: [
    {"title":"General culture","text":"MS with hormones suits callus, shoots and roots."},
    {"title":"Special crops","text":"B5 for cell suspensions and WPM for woody plants."},
    {"title":"Stock use","text":"1000 times concentrated stocks save time and error."},
  ],
  keyPoints: [
    "MS has high nitrate and ammonium; total nitrogen about 60 mM.",
    "Sucrose is 3 percent; agar 0.6 to 0.8 percent; pH 5.7.",
    "Iron is chelated with EDTA.",
    "Vitamins: thiamine, pyridoxine, nicotinic acid, inositol, glycine.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Macronutrients", '#3B82F6', "Needed in large amounts.", "N, P, K, Ca, Mg, S.", "NH4NO3, KNO3.", "Hundreds of mg per litre."),
      node('n1', 170, 20, 130, 60, "Micronutrients", '#EF4444', "Trace amounts.", "Fe, Mn, Zn, B, Cu, Mo, I, Co.", "FeSO4 with EDTA.", "Under 30 mg per litre."),
      node('n2', 20, 110, 130, 60, "Vitamins", '#F59E0B', "Cofactors.", "Add small amounts.", "Thiamine, inositol.", "Thiamine is essential."),
      node('n3', 170, 110, 130, 60, "Carbon source", '#10B981', "Energy and carbon.", "Sucrose 3 percent.", "30 g per litre.", "Also osmotic."),
      node('n4', 20, 200, 130, 60, "Gelling agent", '#8B5CF6', "Makes solid medium.", "Agar 0.6 to 0.8 percent.", "Gelrite alternative.", "Liquid medium has none."),
      node('n5', 170, 200, 130, 60, "Hormones and pH", '#3B82F6', "Control growth.", "Auxin, cytokinin; pH 5.7.", "Added before autoclave.", "Filter sterilise labile ones."),
    ],
    edges: [],
    steps: [
      { title: "Macronutrients", text: "Needed in large amounts. N, P, K, Ca, Mg, S.", highlight: ['n0'] },
      { title: "Micronutrients", text: "Trace amounts. Fe, Mn, Zn, B, Cu, Mo, I, Co.", highlight: ['n1'] },
      { title: "Vitamins", text: "Cofactors. Add small amounts.", highlight: ['n2'] },
      { title: "Carbon source", text: "Energy and carbon. Sucrose 3 percent.", highlight: ['n3'] },
      { title: "Gelling agent", text: "Makes solid medium. Agar 0.6 to 0.8 percent.", highlight: ['n4'] },
      { title: "Hormones and pH", text: "Control growth. Auxin, cytokinin; pH 5.7.", highlight: ['n5'] },
    ],
  },
};
