import { node } from '../../cellbiology/unit4/node';

export default {
  id: "en-carbohydrases",
  title: "Carbohydrases in Industry",
  summary: "Amylases, glucose isomerase, cellulases, lactase and pectinases, and how starch becomes HFCS.",
  what: "Carbohydrases are enzymes that break down or rearrange sugars and polysaccharides, and they are the largest group of industrial food enzymes. Starch is first thinned by alpha-amylase, which cuts internal alpha-1,4 bonds at random and is made by Bacillus licheniformis in a heat-stable form that needs calcium. Glucoamylase from Aspergillus niger then removes glucose units one by one from the non-reducing ends, and pullulanase can cut the alpha-1,6 branch points. Glucose isomerase, really a xylose isomerase from Streptomyces, then turns glucose into fructose, which is sweeter, to give high-fructose corn syrup (HFCS). Cellulases (endoglucanase, cellobiohydrolase and beta-glucosidase) from Trichoderma reesei digest cellulose to glucose for biofuel, textile finishing and paper. Lactase (beta-galactosidase) splits lactose into glucose and galactose for lactose-free milk, and pectinases (polygalacturonase, pectin lyase and pectin methylesterase) break pectin to clear fruit juice and raise juice yield.",
  why: "These enzymes turn cheap starch and plant waste into sweeteners, fuels and better foods under mild, clean conditions.",
  history: [
    {"year":"1894","event":"Jokichi Takamine patents Taka-diastase, a fungal amylase preparation, as a digestive aid."},
    {"year":"1967","event":"Immobilized glucose isomerase is first used in the USA to make fructose syrup from glucose."},
    {"year":"1980s","event":"HFCS replaces much of the sucrose in soft drinks in the USA."},
  ],
  now: "Cellulases and amylases now support second-generation bioethanol, while engineered enzymes keep lowering cost and energy use.",
  how: [
    "Slurry the milled starch in water and cook it at about 105 °C with heat-stable alpha-amylase (liquefaction) to give short dextrins.",
    "Cool to about 60 °C and pH 4 to 4.5 and add glucoamylase, with pullulanase if needed, to make glucose syrup (saccharification).",
    "Filter, refine and adjust to pH 7.5 to 8 with Mg2+ for the isomerization step.",
    "Pass the syrup through a column of immobilized glucose isomerase at 55 to 60 °C to reach about 42 percent fructose (HFCS-42).",
    "Enrich by chromatography to about 90 percent fructose and blend with HFCS-42 to make HFCS-55 for soft drinks.",
    "Worked example: 100 kg of glucose that is isomerized to 42 percent fructose gives about 42 kg fructose and 58 kg glucose, as isomerization stops at equilibrium.",
  ],
  production: [
    {"title":"Sweeteners","text":"Glucose syrup and HFCS are made from corn starch for drinks, sweets and baking."},
    {"title":"Dairy and juice","text":"Lactase makes lactose-free milk and pectinase clarifies apple and grape juice and increases yield."},
    {"title":"Biofuel and textiles","text":"Cellulases saccharify straw and bagasse for ethanol, and also polish cotton and give denim a stonewashed look."},
  ],
  keyPoints: [
    "Alpha-amylase is an endo-enzyme that cuts alpha-1,4 bonds at random and needs Ca2+; glucoamylase is an exo-enzyme that releases glucose.",
    "Glucose isomerase is reversible and stops at about 42 percent fructose, so enrichment is needed to reach HFCS-55.",
    "Cellulase is a mixture of three activities: endoglucanase, cellobiohydrolase (exoglucanase) and beta-glucosidase.",
    "Lactase is beta-galactosidase; lactose gives glucose plus galactose.",
    "The steps in order are liquefaction, saccharification, isomerization.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Starch slurry", '#3B82F6', "Milled corn or wheat starch in water.", "Cooked with steam in a jet cooker.", "Corn starch.", "Starts every flow chart."),
      node('n1', 50, 74, 220, 40, "Liquefaction", '#EF4444', "Alpha-amylase cuts internal alpha-1,4 bonds.", "About 105 °C and pH 6 to 6.5 with Ca2+.", "Bacillus licheniformis enzyme.", "Gives dextrins."),
      node('n2', 50, 138, 220, 40, "Saccharification", '#F59E0B', "Glucoamylase makes glucose.", "About 60 °C and pH 4 to 4.5.", "Aspergillus niger enzyme.", "Gives about 95 percent glucose syrup."),
      node('n3', 50, 202, 220, 40, "Isomerization", '#10B981', "Glucose isomerase makes fructose.", "Immobilized in a packed column at 55 to 60 °C and pH 7.5 to 8.", "Streptomyces enzyme.", "Gives about 42 percent fructose."),
      node('n4', 50, 266, 220, 40, "Enrichment", '#8B5CF6', "Fructose is concentrated.", "Chromatographic separation and blending.", "HFCS-55.", "Used in soft drinks."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Starch slurry", text: "Milled corn or wheat starch in water. Cooked with steam in a jet cooker.", highlight: ['n0'] },
      { title: "Liquefaction", text: "Alpha-amylase cuts internal alpha-1,4 bonds. About 105 °C and pH 6 to 6.5 with Ca2+.", highlight: ['n1'] },
      { title: "Saccharification", text: "Glucoamylase makes glucose. About 60 °C and pH 4 to 4.5.", highlight: ['n2'] },
      { title: "Isomerization", text: "Glucose isomerase makes fructose. Immobilized in a packed column at 55 to 60 °C and pH 7.5 to 8.", highlight: ['n3'] },
      { title: "Enrichment", text: "Fructose is concentrated. Chromatographic separation and blending.", highlight: ['n4'] },
    ],
  },
};
