import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-fermented-foods",
  title: "Curd, Cheese, Idli, Probiotics and Prebiotics",
  summary: "Fermented foods made by lactic acid bacteria and the live microbes and fibres that help gut health.",
  what: "Fermented foods are foods changed by microbes and their enzymes to give new flavour, texture, keeping quality and nutrition. Curd (dahi) is milk coagulated by lactic acid bacteria (Lactococcus lactis, Lactobacillus, Streptococcus thermophilus, with Leuconostoc for the buttery diacetyl flavour): milk is heated, cooled to 37 to 45 C, inoculated with 1 to 2 percent old curd, and incubated 4 to 8 h, when lactose becomes lactic acid and casein clots as the pH falls from 6.6 to about 4.6. Cheese is concentrated casein curd: pasteurised milk, starter LAB, rennet (chymosin cuts kappa-casein), cutting and cooking the curd, draining whey, salting, pressing and ripening for weeks to years; Swiss cheese holes come from CO2 of Propionibacterium, blue cheese from Penicillium roqueforti and soft cheese rind from P. camemberti and Brevibacterium. Idli is a steamed South Indian cake of fermented rice and black gram batter (about 3:1); Leuconostoc mesenteroides starts the fermentation and makes CO2 gas and acid, with Lactobacillus, Enterococcus faecalis and yeasts helping, so the batter doubles in volume in 8 to 14 h and the product has more B vitamins and digestible protein. Probiotics are live microbes that, in adequate amounts, give a health benefit (FAO/WHO 2002), for example Lactobacillus acidophilus, L. rhamnosus GG, Bifidobacterium, and the yeast Saccharomyces boulardii; they must survive stomach acid and bile, stick to the gut, block pathogens and be safe, and the effect is strain-specific. Prebiotics are non-digestible food ingredients such as inulin, fructo-oligosaccharides (FOS) and galacto-oligosaccharides (GOS) that selectively feed Bifidobacterium and Lactobacillus in the colon, giving short-chain fatty acids. A synbiotic combines a probiotic with a prebiotic.",
  why: "Fermented foods, probiotics and prebiotics improve nutrition, digestion and food safety and form a large food-biotechnology industry.",
  history: [
    {"year":"1857","event":"Pasteur shows that lactic acid fermentation is caused by living microbes."},
    {"year":"1907","event":"Metchnikoff links long life of Bulgarian peasants to lactic acid bacteria in yoghurt and promotes probiotics."},
    {"year":"1990","event":"Recombinant chymosin made in microbes becomes the first GM food enzyme approved (USA 1990) and replaces calf rennet."},
  ],
  now: "Probiotic curds, drinks and capsules, prebiotic infant formula and synbiotics are common functional foods.",
  how: [
    "Curd: heat milk 85 to 90 C, cool to 37 to 45 C, add 1 to 2 percent starter, incubate 4 to 8 h, pH falls to 4.6 and casein sets, cool to 4 C.",
    "Cheese: pasteurise milk, add starter LAB then rennet, cut the curd, cook, drain whey, salt, press, ripen at 8 to 15 C.",
    "Idli: soak rice and urad dal, grind to batter, mix with salt, ferment 8 to 14 h at 25 to 35 C, steam 10 to 15 minutes.",
    "Probiotic action: survives acid and bile, adheres to gut lining, makes lactic acid and bacteriocins, excludes pathogens and modulates immunity.",
    "Prebiotic action: fibre reaches the colon undigested, Bifidobacterium ferments it to short-chain fatty acids; probiotic plus prebiotic is a synbiotic.",
  ],
  production: [
    {"title":"Dairy and cereal foods","text":"Curd, yoghurt, buttermilk, cheese, idli, dosa and dhokla give flavour, longer shelf life and more B vitamins."},
    {"title":"Health uses","text":"Probiotics shorten infectious and antibiotic-associated diarrhoea and ease lactose intolerance; prebiotics help calcium absorption and gut flora."},
    {"title":"Functional foods","text":"Probiotic drinks and capsules, infant formula with GOS or FOS and synbiotic yoghurts are sold as nutraceuticals."},
  ],
  keyPoints: [
    "Curd: LAB ferment lactose to lactic acid; pH 4.6 coagulates casein; starter 1 to 2 percent.",
    "Cheese: starter plus rennet (chymosin), whey drained, salted, ripened; Swiss uses Propionibacterium, blue cheese uses Penicillium roqueforti.",
    "Idli: rice plus black gram, Leuconostoc mesenteroides and other LAB, CO2 leavening, more B vitamins.",
    "Probiotic = live microbes giving health benefit (FAO/WHO); strain-specific; Lactobacillus, Bifidobacterium, S. boulardii.",
    "Prebiotic = non-digestible substrate for beneficial gut bacteria (inulin, FOS, GOS); synbiotic = both together.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Curd flow chart", '#3B82F6', "Milk fermented by LAB.", "Heat, cool, add starter, incubate, cool.", "Home dahi from old curd.", "Give the pH and organisms."),
      node('n1', 50, 74, 220, 40, "Cheese flow chart", '#EF4444', "Milk curd concentrated and ripened.", "Starter, rennet, cut, drain whey, salt, press, ripen.", "Cheddar, Swiss, Roquefort.", "Name the role of rennet."),
      node('n2', 50, 138, 220, 40, "Ripening microbes", '#F59E0B', "Moulds and bacteria give cheese its type.", "Propionibacterium gives holes; Penicillium gives veins or rind.", "Emmental, Roquefort, Camembert.", "Match cheese to microbe."),
      node('n3', 50, 202, 220, 40, "Idli flow chart", '#10B981', "Rice and dal batter leavened by microbes.", "Soak, grind, ferment 8 to 14 h, steam.", "Leuconostoc mesenteroides, yeasts.", "Say CO2 makes it rise."),
      node('n4', 50, 266, 220, 40, "Probiotics", '#8B5CF6', "Live microbes that benefit health.", "Survive acid and bile, adhere, exclude pathogens, modulate immunity.", "Lactobacillus rhamnosus GG, Bifidobacterium.", "Quote the FAO/WHO definition."),
      node('n5', 50, 330, 220, 40, "Prebiotics and synbiotics", '#3B82F6', "Fibre that feeds good bacteria; probiotic plus prebiotic.", "Reach colon, fermented to short-chain fatty acids.", "Inulin, FOS, GOS; yoghurt with inulin.", "Contrast probiotic and prebiotic."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Curd flow chart", text: "Milk fermented by LAB. Heat, cool, add starter, incubate, cool.", highlight: ['n0'] },
      { title: "Cheese flow chart", text: "Milk curd concentrated and ripened. Starter, rennet, cut, drain whey, salt, press, ripen.", highlight: ['n1'] },
      { title: "Ripening microbes", text: "Moulds and bacteria give cheese its type. Propionibacterium gives holes; Penicillium gives veins or rind.", highlight: ['n2'] },
      { title: "Idli flow chart", text: "Rice and dal batter leavened by microbes. Soak, grind, ferment 8 to 14 h, steam.", highlight: ['n3'] },
      { title: "Probiotics", text: "Live microbes that benefit health. Survive acid and bile, adhere, exclude pathogens, modulate immunity.", highlight: ['n4'] },
      { title: "Prebiotics and synbiotics", text: "Fibre that feeds good bacteria; probiotic plus prebiotic. Reach colon, fermented to short-chain fatty acids.", highlight: ['n5'] },
    ],
  },
};
