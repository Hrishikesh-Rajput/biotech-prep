import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ib-biopolymers",
  title: "Biopolymers: Xanthan, PHB, Dextran and Alginate",
  summary: "Gums and plastics made by microbes, with their structure, production and uses.",
  what: "Microbial biopolymers are large molecules made by fermentation and used as thickeners, gels, plasma expanders and biodegradable plastics. Xanthan is an exopolysaccharide made by Xanthomonas campestris. Its backbone is a beta-1,4 glucose chain like cellulose, with a trisaccharide side chain (mannose, glucuronic acid, mannose) on every second glucose. Xanthan solutions are strongly pseudoplastic: they thin when stirred and thicken at rest. Polyhydroxybutyrate (PHB) is a storage polyester made by Cupriavidus necator (earlier Ralstonia or Alcaligenes) when carbon is in excess but nitrogen or phosphorus is limited; granules can reach about 80 percent of the dry cell weight. Dextran is an alpha-1,6 linked glucan made from sucrose by dextransucrase of Leuconostoc mesenteroides. Alginate is a copolymer of mannuronic (M) and guluronic (G) acids, mostly harvested from brown seaweed but also made by Azotobacter and Pseudomonas; it gels with calcium ions in an egg-box structure.",
  why: "These renewable, biodegradable polymers can replace petroleum products and have high-value food, medical and oil-field uses.",
  history: [
    {"year":"1950s","event":"Xanthan is discovered at the US Department of Agriculture laboratories in Peoria."},
    {"year":"1959","event":"Pharmacia introduces Sephadex, a cross-linked dextran gel for chromatography."},
    {"year":"1980s","event":"ICI launches Biopol, a PHB-PHV copolymer plastic made by bacterial fermentation."},
  ],
  now: "Cheaper carbon sources and recombinant strains aim to bring PHA plastics closer to the cost of oil-based plastics.",
  how: [
    "Xanthan: grow X. campestris aerobically in glucose or sucrose medium at about 28 to 30 degrees C and neutral pH; the broth becomes very viscous so mixing and oxygen supply are hard.",
    "Recover xanthan by heat treatment, removing cells, then precipitating with isopropanol; dry and mill the gum.",
    "PHB: feed carbon in excess with limited nitrogen or phosphorus to trigger granule storage in C. necator.",
    "Break the cells and extract PHB with solvent or by dissolving the other cell matter with hypochlorite or enzymes.",
    "Dextran: add sucrose to Leuconostoc culture, make dextran by dextransucrase, precipitate with ethanol and partly hydrolyse to the required molecular weight.",
  ],
  production: [
    {"title":"Xanthan uses","text":"Food thickener (E415), salad dressing, toothpaste, cosmetics, and drilling mud in oil wells."},
    {"title":"PHB and PHBV","text":"Biodegradable packaging, films and surgical sutures; PHBV copolymer is less brittle than PHB."},
    {"title":"Dextran and alginate","text":"Dextran 40 and 70 are plasma volume expanders, and cross-linked dextran is used for gel filtration. Alginate beads immobilise cells and enzymes and are used in wound dressings and food."},
  ],
  keyPoints: [
    "Xanthan comes from Xanthomonas campestris and is a pseudoplastic thickener.",
    "PHB is made under nutrient limitation (N or P) with excess carbon; genes are phaA, phaB and phaC.",
    "Dextran has an alpha-1,6 backbone with alpha-1,3 branches and is made by dextransucrase.",
    "Alginate gels with Ca2+ through G blocks (egg-box model).",
    "Other microbial gums: gellan from Sphingomonas, pullulan from Aureobasidium.",
  ],
  diagram: {
    width: 320,
    height: 200,
    nodes: [
      node('n0', 20, 20, 130, 60, "Xanthan", '#3B82F6', "Branched gum with pyruvate and acetyl groups.", "Aerobic batch, isopropanol precipitation.", "Food and drilling mud.", "X. campestris."),
      node('n1', 170, 20, 130, 60, "PHB", '#EF4444', "Polyester of 3-hydroxybutyrate.", "Nutrient limitation, solvent extraction.", "Biodegradable plastic.", "C. necator."),
      node('n2', 20, 110, 130, 60, "Dextran", '#F59E0B', "Alpha-1,6 glucose polymer.", "Dextransucrase on sucrose.", "Plasma expander, Sephadex.", "L. mesenteroides."),
      node('n3', 170, 110, 130, 60, "Alginate", '#10B981', "Mannuronic and guluronic acid blocks.", "Seaweed or Azotobacter.", "Cell beads, dressings.", "Gels with calcium."),
    ],
    edges: [],
    steps: [
      { title: "Xanthan", text: "Branched gum with pyruvate and acetyl groups. Aerobic batch, isopropanol precipitation.", highlight: ['n0'] },
      { title: "PHB", text: "Polyester of 3-hydroxybutyrate. Nutrient limitation, solvent extraction.", highlight: ['n1'] },
      { title: "Dextran", text: "Alpha-1,6 glucose polymer. Dextransucrase on sucrose.", highlight: ['n2'] },
      { title: "Alginate", text: "Mannuronic and guluronic acid blocks. Seaweed or Azotobacter.", highlight: ['n3'] },
    ],
  },
};
