import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ib-industrial-enzymes",
  title: "Industrial Enzymes: Amylase, Protease, Lipase, Cellulase, Formulation and Markets",
  summary: "How bulk enzymes are made in microbes, formulated and sold to many industries.",
  what: "Industrial enzymes are made in tonnes by large fermentations and sold as liquids or granules. Most come from a few safe microbial hosts: Bacillus (amylase, protease), Aspergillus (glucoamylase, lipase, protease) and Trichoderma reesei (cellulase). They are secreted into the broth, which makes recovery easy: remove cells by filtration or centrifugation, concentrate by ultrafiltration and stabilise. Alpha-amylase from Bacillus licheniformis is heat-stable and thins starch at high temperature; glucoamylase then makes glucose, and glucose isomerase turns it into fructose syrup. Alkaline protease (subtilisin) and lipase work in detergents at pH 9 to 11. Cellulases are used for biostoning of denim, fabric softening and bioethanol. Final enzyme products are standardised by activity (units per gram or millilitre), not by protein weight, and granules are coated to prevent allergenic dust. Detergents are the biggest market, followed by food and beverages, animal feed, textiles, paper and biofuels.",
  why: "Enzymes replace harsh chemicals and high temperatures, saving energy and giving a cleaner process.",
  history: [
    {"year":"1894","event":"Takamine patents a fungal amylase preparation (Takadiastase)."},
    {"year":"1960s","event":"Subtilisin proteases are added to washing powders."},
    {"year":"1990","event":"Recombinant chymosin becomes the first genetically engineered food enzyme to be approved."},
  ],
  now: "Protein engineering and directed evolution create enzymes that work in cold wash and survive heat.",
  how: [
    "Choose a safe production host and often improve it by genetic engineering (more copies of the gene, strong promoter).",
    "Run a submerged fed-batch fermentation, usually aerobic, with starch or sugar and a nitrogen source.",
    "Separate cells from the broth by filtration or centrifugation.",
    "Concentrate by ultrafiltration and add stabilisers such as polyols, salts or preservatives.",
    "Formulate as liquid or as coated granules and standardise by activity before packing.",
  ],
  production: [
    {"title":"Starch processing","text":"Liquefaction with alpha-amylase at about 90 to 105 degrees C and pH 6, saccharification with glucoamylase at about 60 degrees C and pH 4.5, then glucose isomerase makes high fructose corn syrup (42 percent fructose)."},
    {"title":"Detergents and leather","text":"Protease and lipase remove protein and fat stains; amylase removes starch; cellulase brightens cotton. Proteases are also used for dehairing and bating of hides."},
    {"title":"Food, feed and textile","text":"Rennet or chymosin for cheese, pectinase for juice clarity, phytase in animal feed to release phosphate, cellulase for denim biostoning, and lipase in fat modification."},
  ],
  keyPoints: [
    "Alpha-amylase from B. licheniformis is thermostable and needs calcium.",
    "Alkaline protease (subtilisin, e.g. Alcalase) is the main detergent enzyme by volume.",
    "Cellulase system: endoglucanase, cellobiohydrolase (exoglucanase) and beta-glucosidase.",
    "Enzyme dose is expressed as activity units; one unit usually converts 1 micromole of substrate per minute.",
    "Granule coating prevents dust that can cause respiratory allergy in workers.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Amylase", '#3B82F6', "Cuts starch bonds.", "Bacillus fermentation; thin starch at high heat.", "Syrup, brewing, detergent.", "Thermostable, Ca needed."),
      node('n1', 170, 20, 130, 60, "Protease", '#EF4444', "Cuts proteins.", "Alkaline subtilisin from Bacillus.", "Washing powder, leather.", "Biggest detergent enzyme."),
      node('n2', 20, 110, 130, 60, "Lipase", '#F59E0B', "Cuts fats.", "Fungal host such as Aspergillus.", "Detergent, dairy flavour.", "Works at the oil-water edge."),
      node('n3', 170, 110, 130, 60, "Cellulase", '#10B981', "Breaks cellulose.", "Trichoderma reesei secretes it.", "Denim, biofuel, paper.", "Three enzyme types."),
      node('n4', 20, 200, 130, 60, "Glucose isomerase", '#8B5CF6', "Glucose to fructose.", "Immobilised in columns.", "High fructose corn syrup.", "Reusable immobilised enzyme."),
      node('n5', 170, 200, 130, 60, "Formulation", '#3B82F6', "Final product form.", "Ultrafiltration, stabilise, granulate.", "Coated detergent granules.", "Standardised by activity."),
    ],
    edges: [],
    steps: [
      { title: "Amylase", text: "Cuts starch bonds. Bacillus fermentation; thin starch at high heat.", highlight: ['n0'] },
      { title: "Protease", text: "Cuts proteins. Alkaline subtilisin from Bacillus.", highlight: ['n1'] },
      { title: "Lipase", text: "Cuts fats. Fungal host such as Aspergillus.", highlight: ['n2'] },
      { title: "Cellulase", text: "Breaks cellulose. Trichoderma reesei secretes it.", highlight: ['n3'] },
      { title: "Glucose isomerase", text: "Glucose to fructose. Immobilised in columns.", highlight: ['n4'] },
      { title: "Formulation", text: "Final product form. Ultrafiltration, stabilise, granulate.", highlight: ['n5'] },
    ],
  },
};
