import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-downstream",
  title: "Downstream Processing: Filtration, Centrifugation, Disruption, Extraction, Precipitation, Chromatography, Drying and Crystallization",
  summary: "Recovering and purifying the product after fermentation.",
  what: "Downstream processing (DSP) is the set of steps that separate, concentrate, purify and finish the product after fermentation. It often costs 50-80 percent of the production cost. Broth is dilute, with cells, medium residue and by-products. The route depends on whether the product is extracellular (antibiotics, most enzymes) or intracellular (recombinant proteins), and on the purity needed. Cheap high-capacity steps come first and costly high-resolution ones last. Filtration (rotary vacuum drum with filter aid, filter press, microfiltration) and centrifugation (disc-stack) remove cells. Cell disruption for intracellular products uses a bead mill, high-pressure homogenizer, sonication, lysozyme or osmotic shock. Extraction moves the product into a solvent by its partition coefficient; penicillin goes into butyl acetate at pH 2.5. Precipitation uses salting-out with ammonium sulfate, solvents or isoelectric pH. Chromatography (ion exchange, gel filtration, affinity) gives high purity. Crystallization from a supersaturated solution gives pure solid, and drying (spray or freeze) finishes the product; freeze drying suits heat-sensitive products.",
  why: "Because DSP is the biggest cost and decides purity, it often determines whether a product is commercially viable.",
  history: [
    {"year":"1940s","event":"Filtration of mycelium and solvent extraction are developed for penicillin recovery."},
    {"year":"1950s","event":"Ion-exchange and later gel filtration chromatography are introduced for protein purification."},
    {"year":"1982","event":"Recombinant insulin is purified by chromatography on a large scale."},
  ],
  now: "Membrane filtration and chromatography are the core of modern DSP for biopharmaceuticals and enzymes.",
  how: [
    "Separate cells from broth by filtration or centrifugation; keep the liquid if the product is extracellular.",
    "If the product is intracellular, break the cells with a bead mill, homogenizer or sonicator, then remove debris.",
    "Concentrate and isolate by solvent extraction, ultrafiltration or precipitation (ammonium sulfate, ethanol or pH).",
    "Purify by chromatography: ion exchange by charge, gel filtration by size, affinity by specific binding.",
    "Finish by crystallization and drying (spray dryer for enzymes, freeze dryer for vaccines and proteins).",
  ],
  production: [
    {"title":"Penicillin","text":"Filter mycelium, acidify, extract into butyl acetate, back-extract into water, crystallize as potassium salt and dry."},
    {"title":"Citric acid","text":"Filter, precipitate as calcium citrate, add sulfuric acid, treat with carbon and ion exchange, then crystallize."},
    {"title":"Industrial enzymes","text":"Centrifuge, ultrafilter and spray dry to a powder."},
  ],
  keyPoints: [
    "DSP is 50-80 percent of production cost.",
    "Order: separation, disruption (if intracellular), isolation, purification, finishing.",
    "Cheap high-capacity steps first; high-resolution chromatography late.",
    "Spray drying is fast and cheap; freeze drying is gentle for sensitive products.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 20, 20, 130, 60, "Filtration", '#3B82F6', "Size-based cell removal.", "Drum filter, press, membrane.", "Penicillin mycelium.", "Filter aid helps."),
      node('n1', 170, 20, 130, 60, "Centrifugation", '#EF4444', "Density separation.", "Disc-stack centrifuge.", "Yeast, bacteria.", "High g force."),
      node('n2', 20, 110, 130, 60, "Cell disruption", '#F59E0B', "Release inner product.", "Bead mill, homogenizer.", "Recombinant proteins.", "Cool the broth."),
      node('n3', 170, 110, 130, 60, "Extraction", '#10B981', "Partition to solvent.", "Control pH.", "Penicillin to butyl acetate.", "Uses coefficient K."),
      node('n4', 20, 200, 130, 60, "Precipitation", '#8B5CF6', "Make product insoluble.", "Salt, solvent or pH.", "Calcium citrate.", "Salting-out."),
      node('n5', 170, 200, 130, 60, "Chromatography", '#3B82F6', "Separate by charge or size.", "Packed column.", "Insulin.", "High purity, costly."),
      node('n6', 20, 290, 130, 60, "Crystallization", '#EF4444', "Supersaturation gives crystals.", "Cool or evaporate.", "Citric acid.", "Impurities stay in liquor."),
      node('n7', 170, 290, 130, 60, "Drying", '#F59E0B', "Remove water.", "Spray or freeze dryer.", "Enzyme powder.", "Freeze for sensitive."),
    ],
    edges: [],
    steps: [
      { title: "Filtration", text: "Size-based cell removal. Drum filter, press, membrane.", highlight: ['n0'] },
      { title: "Centrifugation", text: "Density separation. Disc-stack centrifuge.", highlight: ['n1'] },
      { title: "Cell disruption", text: "Release inner product. Bead mill, homogenizer.", highlight: ['n2'] },
      { title: "Extraction", text: "Partition to solvent. Control pH.", highlight: ['n3'] },
      { title: "Precipitation", text: "Make product insoluble. Salt, solvent or pH.", highlight: ['n4'] },
      { title: "Chromatography", text: "Separate by charge or size. Packed column.", highlight: ['n5'] },
      { title: "Crystallization", text: "Supersaturation gives crystals. Cool or evaporate.", highlight: ['n6'] },
      { title: "Drying", text: "Remove water. Spray or freeze dryer.", highlight: ['n7'] },
    ],
  },
};
