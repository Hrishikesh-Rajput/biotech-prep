import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-ethanol-polymers-scp",
  title: "Ethanol, Xanthan Gum, PHB and Single-Cell Protein",
  summary: "Four products with different forms: a solvent, a gum, a plastic granule and whole cells.",
  what: "Ethanol is made by Saccharomyces cerevisiae (or Zymomonas mobilis) from molasses, cane juice or saccharified starch; glycolysis gives pyruvate, pyruvate decarboxylase gives acetaldehyde and CO2, alcohol dehydrogenase makes ethanol, so glucose gives 2 ethanol and 2 CO2 (0.51 g per g). It runs anaerobic at 30-35 C and pH 4-5 for 48-72 hours and is recovered by distillation to the 95.6 percent azeotrope and then dehydration. Xanthan gum is an extracellular polysaccharide from Xanthomonas campestris grown aerobically on glucose or sucrose at 28-30 C; it has a beta-1,4-glucose backbone with a mannose-glucuronic acid-mannose side chain built from sugar nucleotides, the broth becomes viscous, and the gum is precipitated with isopropanol. PHB is a carbon storage polyester made by Cupriavidus necator from acetyl-CoA by PhaA, PhaB and PhaC when carbon is in excess and nitrogen or phosphate is limited, in a two-stage fed-batch. Single-cell protein (SCP) is the biomass itself, from Methylophilus methylotrophus on methanol (RuMP cycle), Fusarium venenatum (Quorn), Candida utilis or Spirulina, grown continuously and treated to lower RNA.",
  why: "These four products show fuel, thickener, bioplastic and protein from microbes, each needing its own recovery method.",
  history: [
    {"year":"1860","event":"Pasteur shows that living yeast carries out alcoholic fermentation."},
    {"year":"1960s","event":"ICI develops methanol-based Pruteen as single-cell protein."},
    {"year":"1926","event":"Maurice Lemoigne first describes PHB in Bacillus."},
  ],
  now: "Bioethanol is blended with petrol, and xanthan, bioplastics and mycoprotein are growing markets.",
  how: [
    "Ethanol: cook and liquefy starch with alpha-amylase, saccharify with glucoamylase, ferment with yeast anaerobically at pH 4-5, then distil in beer and rectifier columns and dehydrate to 99.5 percent.",
    "Xanthan: grow X. campestris aerobically on glucose at pH 6.5-7 with nitrogen limitation, use strong agitation for the viscous broth, pasteurize, remove cells and precipitate with isopropanol or ethanol.",
    "PHB: stage 1 grow C. necator to high density on balanced medium, stage 2 limit N or P and feed sugar so granules accumulate up to 70-80 percent of dry weight.",
    "PHB recovery: harvest and dry cells, extract with hot chloroform or acetone or digest the rest of the cell with hypochlorite or enzymes, precipitate with methanol and dry.",
    "SCP: grow bacteria on methanol, yeast on molasses or whey, Fusarium on glucose and ammonia, or algae with light and CO2, in continuous airlift reactors with high aeration and cooling.",
    "SCP recovery: harvest by centrifugation, heat at about 64 C to lower RNA, wash and dry or texturize.",
  ],
  production: [
    {"title":"Ethanol uses","text":"Fuel blended with petrol, beverages and sanitizers, solvent and raw material for acetic acid and ethyl acetate; stillage makes biogas or DDGS feed."},
    {"title":"Xanthan and PHB uses","text":"Xanthan thickens dressings, sauces and ice cream (E415) and is used in drilling mud and enhanced oil recovery; PHB is a biodegradable plastic and a medical material for sutures and implants but is brittle and costly."},
    {"title":"SCP uses","text":"Animal feed protein, mycoprotein for human food, Spirulina tablets; drawbacks are high RNA (uric acid and gout), tough cell walls and cost."},
  ],
  keyPoints: [
    "Ethanol: glycolysis, pyruvate decarboxylase, alcohol dehydrogenase; 0.51 g per g; azeotrope 95.6 percent.",
    "Xanthan: Xanthomonas campestris, viscous pseudoplastic broth, isopropanol precipitation.",
    "PHB: acetyl-CoA, PhaA, PhaB, PhaC; excess carbon and limited N or P.",
    "SCP: cells are the product; methanol enters the RuMP cycle; RNA must be reduced.",
  ],
  diagram: {
    width: 320,
    height: 508,
    nodes: [
      node('n0', 50, 10, 220, 40, "Ethanol: process", '#3B82F6', "S. cerevisiae on molasses or starch.", "Glycolysis, PDC, ADH; anaerobic pH 4-5.", "Glucose gives 2 ethanol + 2 CO2.", "Yield 0.51 g per g."),
      node('n1', 50, 74, 220, 40, "Ethanol: recovery", '#EF4444', "Beer column to 40-50 percent.", "Rectifier to 95.6 percent azeotrope.", "Molecular sieve gives 99.5 percent.", "By-products: stillage, fusel oil."),
      node('n2', 50, 138, 220, 40, "Xanthan: process", '#F59E0B', "X. campestris on glucose or sucrose.", "Sugar nucleotides build the repeat unit.", "Aerobic, viscous, 3-4 days.", "Beta-1,4 glucose backbone."),
      node('n3', 50, 202, 220, 40, "Xanthan: recovery", '#10B981', "Pasteurize and remove cells.", "Precipitate with isopropanol.", "Press, dry and mill.", "Pseudoplastic broth."),
      node('n4', 50, 266, 220, 40, "PHB: process", '#8B5CF6', "C. necator, two-stage fed-batch.", "Acetyl-CoA to PhaA, PhaB, PhaC.", "Excess carbon, limited N or P.", "Up to 80 percent dry weight."),
      node('n5', 50, 330, 220, 40, "PHB: recovery", '#3B82F6', "Dry cells.", "Solvent extraction or digestion.", "Precipitate with methanol.", "PHBV is less brittle."),
      node('n6', 50, 394, 220, 40, "SCP: process", '#EF4444', "Methylophilus, Fusarium, Candida, Spirulina.", "Methanol to formaldehyde to RuMP cycle.", "Continuous airlift reactor.", "Yield Y decides cost."),
      node('n7', 50, 458, 220, 40, "SCP: recovery", '#F59E0B', "Harvest cells.", "Heat at 64 C to cut RNA.", "Dry or texturize (Quorn).", "RNA 6-10 percent."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }, { from: 'n5', to: 'n6' }, { from: 'n6', to: 'n7' }],
    steps: [
      { title: "Ethanol: process", text: "S. cerevisiae on molasses or starch. Glycolysis, PDC, ADH; anaerobic pH 4-5.", highlight: ['n0'] },
      { title: "Ethanol: recovery", text: "Beer column to 40-50 percent. Rectifier to 95.6 percent azeotrope.", highlight: ['n1'] },
      { title: "Xanthan: process", text: "X. campestris on glucose or sucrose. Sugar nucleotides build the repeat unit.", highlight: ['n2'] },
      { title: "Xanthan: recovery", text: "Pasteurize and remove cells. Precipitate with isopropanol.", highlight: ['n3'] },
      { title: "PHB: process", text: "C. necator, two-stage fed-batch. Acetyl-CoA to PhaA, PhaB, PhaC.", highlight: ['n4'] },
      { title: "PHB: recovery", text: "Dry cells. Solvent extraction or digestion.", highlight: ['n5'] },
      { title: "SCP: process", text: "Methylophilus, Fusarium, Candida, Spirulina. Methanol to formaldehyde to RuMP cycle.", highlight: ['n6'] },
      { title: "SCP: recovery", text: "Harvest cells. Heat at 64 C to cut RNA.", highlight: ['n7'] },
    ],
  },
};
