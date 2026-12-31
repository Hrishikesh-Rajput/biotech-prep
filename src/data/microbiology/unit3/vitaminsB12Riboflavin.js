import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-vitamins-b12-riboflavin",
  title: "Vitamin B12 and Riboflavin",
  summary: "Microbial vitamins: a cobalt corrin from bacteria and a yellow vitamin from a fungus.",
  what: "Vitamin B12 (cobalamin) has cobalt in a corrin ring and is made only by prokaryotes, so industry uses Propionibacterium shermanii (P. freudenreichii) or aerobic Pseudomonas denitrificans on glucose or molasses and corn steep liquor. Cobalt chloride and 5,6-dimethylbenzimidazole (DMB) are added as precursors. The pathway runs from glutamate and succinyl-CoA/glycine through delta-aminolevulinic acid and uroporphyrinogen III to precorrins, the corrin ring with Co2+ inserted, adenosylcobinamide, and finally adenosylcobalamin when DMB is attached. P. shermanii is grown in two stages, anaerobic for 3-4 days and then aerobic for 3 days, at 30 C and pH near 7. Riboflavin (vitamin B2) is made by the fungus Ashbya gossypii (also Eremothecium ashbyii, Candida famata, engineered Bacillus subtilis) on vegetable oil, glucose, corn steep liquor and glycine. It is built from GTP and ribulose-5-phosphate through GTP cyclohydrolase II, DHBP synthase, lumazine synthase and riboflavin synthase. Riboflavin forms yellow crystals and reaches over 10 g/L, while B12 reaches only mg/L and is mostly inside the cells.",
  why: "Humans cannot make these vitamins, and industry gets them cheaply by fermentation instead of long chemical synthesis.",
  history: [
    {"year":"1948","event":"Vitamin B12 is first isolated in crystals as the anti-pernicious-anaemia factor."},
    {"year":"1955","event":"Dorothy Hodgkin works out the structure of B12 by X-ray crystallography."},
    {"year":"1935","event":"Riboflavin is first obtained as a pure yellow growth factor and synthesized chemically."},
  ],
  now: "Most riboflavin and a large part of B12 go into animal feed and supplements.",
  how: [
    "B12 fermentation: P. shermanii on glucose and corn steep liquor with Co2+ at 20-100 mg/L; stage 1 anaerobic for growth and cobinamide, stage 2 aerobic with DMB added.",
    "B12 pathway: glutamate or glycine plus succinyl-CoA to ALA, uroporphyrinogen III, precorrins, corrin ring with cobalt, adenosylcobinamide, then DMB gives adenosylcobalamin.",
    "B12 recovery: heat the cells at 80-120 C at pH 6.5-8.5 with cyanide to release B12 and form stable cyanocobalamin, filter, adsorb on alumina or resin, extract with phenol, run chromatography and crystallize from acetone-water.",
    "Riboflavin fermentation: A. gossypii on vegetable oil, glucose, corn steep liquor and glycine, 28-30 C, pH 6.8-7.5, aerobic, 6-7 days, made mainly after growth stops (idiophase).",
    "Riboflavin pathway: GTP gives a diaminopyrimidine and 5-amino-6-ribitylamino-uracil; ribulose-5-P gives a four-carbon unit by DHBP synthase; lumazine synthase joins them and riboflavin synthase makes riboflavin.",
    "Riboflavin recovery: heat to kill cells, separate solids, dissolve and re-crystallize, wash and dry; feed grade is made by spray-drying the whole broth.",
  ],
  production: [
    {"title":"B12 uses","text":"Treatment of pernicious anaemia and B12 deficiency, supplements for vegetarians and vegans, animal feed additive."},
    {"title":"Riboflavin uses","text":"Feed additive for poultry and pigs (about 70-80 percent of production), B-complex supplements, food colour E101 and cereal fortification."},
    {"title":"Why cyanide","text":"Natural adenosyl and methyl cobalamins are unstable to light and heat; cyanide gives stable crystalline cyanocobalamin."},
  ],
  keyPoints: [
    "B12 is made only by bacteria; cobalt and DMB are precursors; two-stage anaerobic then aerobic process in P. shermanii.",
    "Pseudomonas denitrificans is aerobic with the highest B12 yield; betaine is added.",
    "Cyanide in recovery converts labile forms to cyanocobalamin.",
    "Riboflavin: Ashbya gossypii, oil medium, purine and pentose phosphate pathways, crystals in broth.",
    "Yield: B12 mg/L; riboflavin g/L.",
  ],
  diagram: {
    width: 320,
    height: 444,
    nodes: [
      node('n0', 50, 10, 220, 40, "B12: strain", '#3B82F6', "P. shermanii or P. denitrificans.", "Glucose, corn steep liquor, CoCl2, DMB.", "Co2+ added early, DMB at aerobic stage.", "Two precursors: Co and DMB."),
      node('n1', 50, 74, 220, 40, "B12: pathway", '#EF4444', "ALA to uroporphyrinogen III.", "Precorrins, corrin ring, Co2+ inserted.", "Adenosylcobinamide + DMB gives B12.", "About 30 steps."),
      node('n2', 50, 138, 220, 40, "B12: two stages", '#F59E0B', "Stage 1 anaerobic 3-4 days.", "Stage 2 aerobic 3 days.", "pH near 7, 30 C.", "Link stage to step."),
      node('n3', 50, 202, 220, 40, "B12: recovery", '#10B981', "Heat with cyanide to release B12.", "Filter, adsorb on alumina or resin.", "Extract, chromatography, crystallize.", "Gives cyanocobalamin."),
      node('n4', 50, 266, 220, 40, "Riboflavin: strain", '#8B5CF6', "Ashbya gossypii on vegetable oil.", "Plus glucose, corn steep liquor, glycine.", "Aerobic, 6-7 days, pH to 7.5.", "Oil gives acetyl-CoA, NADPH."),
      node('n5', 50, 330, 220, 40, "Riboflavin: pathway", '#3B82F6', "GTP plus ribulose-5-P.", "GTP cyclohydrolase II, DHBP synthase.", "Lumazine synthase then riboflavin synthase.", "Draw the two precursors."),
      node('n6', 50, 394, 220, 40, "Riboflavin: recovery", '#EF4444', "Heat to kill cells.", "Separate solids, dissolve, re-crystallize.", "Or spray-dry broth for feed.", "Yellow crystals."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }, { from: 'n5', to: 'n6' }],
    steps: [
      { title: "B12: strain", text: "P. shermanii or P. denitrificans. Glucose, corn steep liquor, CoCl2, DMB.", highlight: ['n0'] },
      { title: "B12: pathway", text: "ALA to uroporphyrinogen III. Precorrins, corrin ring, Co2+ inserted.", highlight: ['n1'] },
      { title: "B12: two stages", text: "Stage 1 anaerobic 3-4 days. Stage 2 aerobic 3 days.", highlight: ['n2'] },
      { title: "B12: recovery", text: "Heat with cyanide to release B12. Filter, adsorb on alumina or resin.", highlight: ['n3'] },
      { title: "Riboflavin: strain", text: "Ashbya gossypii on vegetable oil. Plus glucose, corn steep liquor, glycine.", highlight: ['n4'] },
      { title: "Riboflavin: pathway", text: "GTP plus ribulose-5-P. GTP cyclohydrolase II, DHBP synthase.", highlight: ['n5'] },
      { title: "Riboflavin: recovery", text: "Heat to kill cells. Separate solids, dissolve, re-crystallize.", highlight: ['n6'] },
    ],
  },
};
