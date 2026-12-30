import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bp-finishing",
  title: "Finishing, Formulation and Yield",
  summary: "Drying, crystallization, lyophilization, formulation and calculating yield.",
  what: "The last steps make a stable, safe, ready-to-use product. Crystallization forms pure crystals from a supersaturated solution by nucleation (first tiny crystals) and crystal growth; it also purifies because impurities stay in the liquid (used for citric acid, amino acids, insulin and penicillin salts). Drying removes water. In spray drying a concentrated liquid is atomised into hot air, droplets dry in seconds and give a powder (enzymes, milk, yeast extract); in drum drying a thin film dries on a heated rotating drum and is scraped off (heat-stable products); in freeze drying (lyophilization) the product is frozen, then water leaves as vapour by sublimation under vacuum (primary drying) and bound water is removed by desorption (secondary drying). Lyophilization is gentle and preserves activity, so it is used for vaccines, antibiotics and sensitive proteins, often with sugars such as sucrose or trehalose as cryoprotectants. Formulation adds excipients such as buffers, stabilisers, bulking agents and preservatives, and fills the product as a liquid, powder or tablet. Process performance is judged by yield and purification fold. Specific activity = activity units / mg protein. Purification fold = specific activity after / specific activity before. Percent yield = total activity after / total activity before x 100.",
  why: "A product that is not stable, pure and well formulated cannot be stored, shipped or approved for use.",
  history: [
    {"year":"1872","event":"Samuel Percy patents a spray-drying process."},
    {"year":"1935","event":"Flosdorf and Mudd introduce lyophilization of serum and biological materials."},
    {"year":"1940s","event":"Freeze-dried blood plasma and penicillin become common during the war years."},
  ],
  now: "Freeze-dried vaccines and biologics, spray-dried enzymes for detergents, and crystalline insulin are routine products.",
  how: [
    "Crystallization: concentrate the solution to supersaturation by cooling or evaporation, add seeds, let crystals grow, then filter and wash them.",
    "Spray drying: atomise the feed into a hot-air chamber (inlet air hot, outlet cooler); water evaporates in seconds and powder is collected in a cyclone.",
    "Freeze drying: freeze the product, apply vacuum and gentle heat so ice sublimes (primary drying), then raise the temperature to remove bound water (secondary drying); seal under nitrogen.",
    "Formulate: blend with buffer, stabiliser and filler, filter sterilise, fill and pack; test for potency, purity and sterility.",
    "Worked example: crude extract has 1000 mg protein and 20000 units activity (specific activity 20 U per mg). After purification: 50 mg protein and 15000 units (300 U per mg). Purification fold = 300 / 20 = 15. Yield = 15000 / 20000 x 100 = 75 percent. Overall yield of several steps is the product of step yields, such as 0.9 x 0.8 x 0.85 = 0.61.",
  ],
  production: [
    {"title":"Vaccines and antibiotics","text":"Lyophilized powders keep activity for years without cold chain during storage."},
    {"title":"Enzymes","text":"Spray-dried granules go into detergents and animal feed."},
    {"title":"Biopharmaceuticals","text":"Crystallization and careful formulation keep insulin and proteins stable."},
  ],
  keyPoints: [
    "Spray drying: fast, hot air; drum drying: heated roller; freeze drying: sublimation under vacuum for heat-sensitive products.",
    "Lyophilization steps: freezing, primary drying (sublimation), secondary drying (desorption); cryoprotectants such as trehalose.",
    "Crystallization needs supersaturation, nucleation and growth, and gives high purity.",
    "Specific activity = units per mg protein; purification fold = SA after / SA before; yield = activity after / before x 100.",
    "Overall yield is the product of the step yields; more steps lower yield, so use few steps.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Crystallization", '#3B82F6', "Pure crystals from solution.", "Supersaturate, nucleate, grow.", "Citric acid, insulin.", "Mention supersaturation."),
      node('n1', 170, 20, 130, 60, "Spray drying", '#EF4444', "Droplets dried in hot air.", "Atomiser plus hot chamber.", "Enzymes, milk powder.", "Fast, so less damage."),
      node('n2', 20, 110, 130, 60, "Drum drying", '#F59E0B', "Film on a hot drum.", "Scrape dry film off.", "Heat-stable foods.", "Not for fragile proteins."),
      node('n3', 170, 110, 130, 60, "Lyophilization", '#10B981', "Ice sublimes under vacuum.", "Freeze, primary, secondary drying.", "Vaccines, antibiotics.", "Best activity retention."),
      node('n4', 20, 200, 130, 60, "Formulation", '#8B5CF6', "Add excipients and fill.", "Buffer, stabiliser, bulking agent.", "Vials and tablets.", "Say why each is added."),
      node('n5', 170, 200, 130, 60, "Yield and fold", '#3B82F6', "Judge the process.", "SA ratio; activity ratio.", "15-fold and 75 percent.", "Show worked sums."),
    ],
    edges: [],
    steps: [
      { title: "Crystallization", text: "Pure crystals from solution. Supersaturate, nucleate, grow.", highlight: ['n0'] },
      { title: "Spray drying", text: "Droplets dried in hot air. Atomiser plus hot chamber.", highlight: ['n1'] },
      { title: "Drum drying", text: "Film on a hot drum. Scrape dry film off.", highlight: ['n2'] },
      { title: "Lyophilization", text: "Ice sublimes under vacuum. Freeze, primary, secondary drying.", highlight: ['n3'] },
      { title: "Formulation", text: "Add excipients and fill. Buffer, stabiliser, bulking agent.", highlight: ['n4'] },
      { title: "Yield and fold", text: "Judge the process. SA ratio; activity ratio.", highlight: ['n5'] },
    ],
  },
};
