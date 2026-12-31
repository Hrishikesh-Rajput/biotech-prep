import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ib-scp-probiotics",
  title: "Single-Cell Protein, Probiotics, Food and Dairy Fermentations",
  summary: "Microbes as food, as health supplements and as the engine of fermented foods.",
  what: "Single-cell protein (SCP) is dried microbial biomass used as food or feed. Producers include yeasts (Candida utilis on molasses or sulphite liquor), bacteria (Methylophilus methylotrophus on methanol), algae (Spirulina, Chlorella) and the fungus Fusarium venenatum, sold as Quorn mycoprotein. Typical protein content is about 50 to 80 percent in bacteria, 45 to 55 in yeasts, 40 to 60 in algae and 30 to 50 in fungi. A key problem is the high nucleic acid content, which raises uric acid in humans, and it is reduced by heating the biomass to about 64 degrees C so that RNases break down the RNA. Probiotics are live microbes that, in adequate amounts, give a health benefit (FAO and WHO definition); common ones are Lactobacillus, Bifidobacterium and Saccharomyces boulardii. Prebiotics such as inulin feed them. Dairy fermentations use starter cultures: Streptococcus thermophilus with Lactobacillus delbrueckii subsp. bulgaricus for yoghurt, Lactococcus lactis for cheese, Leuconostoc for flavour and Propionibacterium for Swiss cheese.",
  why: "SCP offers extra protein for a growing world, and fermented foods and probiotics improve nutrition, shelf life and gut health.",
  history: [
    {"year":"1968","event":"ICI begins work on Pruteen, methanol-grown SCP in a large airlift fermenter."},
    {"year":"1985","event":"Quorn mycoprotein is launched in the UK."},
    {"year":"2001","event":"FAO and WHO give the working definition of probiotics."},
  ],
  now: "Mycoprotein and fermentation-made proteins are expanding as meat alternatives; Pruteen stopped because soybean meal became cheaper.",
  how: [
    "SCP: choose a safe organism that grows fast on a cheap substrate such as molasses, methanol, whey or starch.",
    "Ferment continuously in a large airlift fermenter with ammonia as nitrogen source and strict sterility and cooling.",
    "Harvest the biomass by centrifugation or filtration.",
    "Reduce the RNA by heat treatment, then dry or texture the product and test for safety and toxins.",
    "Dairy: pasteurise milk, add a starter culture, hold at the right temperature (about 42 to 45 degrees C for yoghurt), and cool when the acid and flavour are right.",
  ],
  production: [
    {"title":"SCP products","text":"Quorn from Fusarium venenatum, Spirulina tablets, Torula yeast for food and animal feed."},
    {"title":"Dairy and food fermentations","text":"Yoghurt, cheese (curd by rennet plus lactic acid, ripened by Penicillium roqueforti or camemberti), kefir, idli and dosa batter, bread, soy sauce, tempeh and sauerkraut. Nisin from L. lactis is a food preservative."},
    {"title":"Probiotic products","text":"Curd and yoghurt drinks, capsules, and infant formula with Lactobacillus or Bifidobacterium; they must stay alive until the expiry date, usually in millions to billions of colony-forming units per dose."},
  ],
  keyPoints: [
    "Mycoprotein (Quorn) is from Fusarium venenatum grown in airlift fermenters.",
    "Nucleic acid in SCP is lowered by heat treatment at about 64 degrees C.",
    "Pruteen was made by Methylophilus methylotrophus on methanol.",
    "Yoghurt starter is Streptococcus thermophilus plus Lactobacillus bulgaricus.",
    "Probiotics must be live, in adequate numbers and give a proven health benefit.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Yeast SCP", '#3B82F6', "Candida utilis grown on molasses.", "Aerobic continuous culture.", "Torula yeast.", "High vitamin B content."),
      node('n1', 170, 20, 130, 60, "Bacterial SCP", '#EF4444', "Methylophilus on methanol.", "Airlift fermenter.", "Pruteen.", "Stopped on cost."),
      node('n2', 20, 110, 130, 60, "Mycoprotein", '#F59E0B', "Fusarium venenatum biomass.", "Heat treatment lowers RNA.", "Quorn.", "Fibrous, meat-like texture."),
      node('n3', 170, 110, 130, 60, "Algal SCP", '#10B981', "Spirulina and Chlorella.", "Open ponds with sunlight.", "Health tablets.", "Light is the energy."),
      node('n4', 20, 200, 130, 60, "Probiotic", '#8B5CF6', "Live helpful microbes.", "Added to curd or capsules.", "Lactobacillus, Bifidobacterium.", "Prebiotic feeds them."),
      node('n5', 170, 200, 130, 60, "Dairy starter", '#3B82F6', "Culture that sours milk.", "Added to pasteurised milk.", "Yoghurt, cheese.", "Lactic acid sets the curd."),
    ],
    edges: [],
    steps: [
      { title: "Yeast SCP", text: "Candida utilis grown on molasses. Aerobic continuous culture.", highlight: ['n0'] },
      { title: "Bacterial SCP", text: "Methylophilus on methanol. Airlift fermenter.", highlight: ['n1'] },
      { title: "Mycoprotein", text: "Fusarium venenatum biomass. Heat treatment lowers RNA.", highlight: ['n2'] },
      { title: "Algal SCP", text: "Spirulina and Chlorella. Open ponds with sunlight.", highlight: ['n3'] },
      { title: "Probiotic", text: "Live helpful microbes. Added to curd or capsules.", highlight: ['n4'] },
      { title: "Dairy starter", text: "Culture that sours milk. Added to pasteurised milk.", highlight: ['n5'] },
    ],
  },
};
