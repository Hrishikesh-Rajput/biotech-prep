import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ib-downstream-recovery",
  title: "Downstream Processing, Product Recovery, Purity and Cost",
  summary: "Recovery and purification train, and why purity drives cost.",
  what: "Downstream processing (DSP) means all the steps that recover and purify the product from the fermentation broth. It often makes up a large part of the total production cost, from about 20 percent for bulk chemicals to well over half for biopharmaceuticals. A usual train has four stages. First is separation of cells from broth by centrifugation, filtration or microfiltration, or cell disruption if the product is inside the cells. Second is concentration, by evaporation, ultrafiltration, precipitation or solvent extraction. Third is purification by chromatography, crystallisation or extraction. Fourth is polishing, formulation and drying, for example spray or freeze drying. The product dictates the train: ethanol is simply distilled, citric acid is precipitated as calcium citrate, penicillin is extracted at acid pH into an organic solvent such as butyl acetate, and a therapeutic protein needs several chromatography steps. Required purity depends on use: technical grade for fuels and detergents, food grade for additives, and pharmaceutical grade for injections, which need removal of endotoxin, DNA and host proteins. Each extra step raises purity but loses some product, so overall yield is the product of the step yields. Example: six steps at 90 percent each give 0.9 to the power 6 = 0.53, so only 53 percent is recovered. Fewer, better steps reduce cost.",
  why: "Recovery decides the real cost, quality and safety of the product, so the process is designed around it.",
  history: [
    {"year":"1940s","event":"Solvent extraction and crystallisation are developed to recover penicillin on a large scale."},
    {"year":"1960s","event":"Industrial centrifuges and ultrafiltration membranes become common."},
    {"year":"1980s","event":"Large-scale chromatography is introduced for recombinant protein drugs."},
  ],
  now: "Single-use filters and continuous or integrated purification lower cost and cleaning needs.",
  how: [
    "Remove cells and solids from the broth by centrifugation or filtration (or disrupt cells if the product is intracellular).",
    "Concentrate the product by evaporation, ultrafiltration, precipitation or extraction.",
    "Purify with chromatography, crystallisation or selective extraction.",
    "Polish, formulate and dry the product, and test the purity.",
    "Overall yield = product of the step yields; six steps at 90 percent each give 0.9 to the power 6 = 0.53, or 53 percent.",
  ],
  production: [
    {"title":"Ethanol","text":"Distillation removes water to give fuel or beverage ethanol."},
    {"title":"Citric acid","text":"Calcium citrate precipitation then sulphuric acid, then crystallisation."},
    {"title":"Biopharmaceuticals","text":"Multi-step chromatography gives injectable grade protein."},
  ],
  keyPoints: [
    "DSP stages: separation, concentration, purification, polishing.",
    "Cost rises steeply as the required purity rises; pharmaceuticals cost the most.",
    "Overall yield is the product of the step yields, so fewer steps save product.",
    "Intracellular products need cell disruption; extracellular products are recovered from the supernatant.",
    "Penicillin is extracted at about pH 2 to 2.5 into butyl or amyl acetate.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Cell separation", '#3B82F6', "Remove cells and solids.", "Centrifuge or filter.", "Broth clarification.", "First step."),
      node('n1', 50, 74, 220, 40, "Concentration", '#EF4444', "Reduce volume.", "Ultrafiltration, evaporation.", "Protein concentration.", "Saves later cost."),
      node('n2', 50, 138, 220, 40, "Extraction", '#F59E0B', "Move product to another phase.", "Solvent at the right pH.", "Penicillin to butyl acetate.", "Selective."),
      node('n3', 50, 202, 220, 40, "Purification", '#10B981', "Remove similar impurities.", "Chromatography, crystallisation.", "Insulin purification.", "Costly step."),
      node('n4', 50, 266, 220, 40, "Polishing", '#8B5CF6', "Final form.", "Dry and formulate.", "Spray or freeze drying.", "Quality testing."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Cell separation", text: "Remove cells and solids. Centrifuge or filter.", highlight: ['n0'] },
      { title: "Concentration", text: "Reduce volume. Ultrafiltration, evaporation.", highlight: ['n1'] },
      { title: "Extraction", text: "Move product to another phase. Solvent at the right pH.", highlight: ['n2'] },
      { title: "Purification", text: "Remove similar impurities. Chromatography, crystallisation.", highlight: ['n3'] },
      { title: "Polishing", text: "Final form. Dry and formulate.", highlight: ['n4'] },
    ],
  },
};
