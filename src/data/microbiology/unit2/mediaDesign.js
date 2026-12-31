import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-media-design",
  title: "Media: Carbon, Nitrogen, Minerals, Precursors, Inducers and Antifoams",
  summary: "What goes into an industrial fermentation medium and why.",
  what: "An industrial medium supplies energy, building blocks and growth factors, and often precursors and inducers for the product. It uses cheap crude raw materials, not pure chemicals, because medium cost may be 30-40 percent of production cost. It should give a high yield and rate, be available all year, sterilize easily and not hinder recovery. Carbon sources give energy and skeletons: molasses (cheap sucrose with minerals), glucose, starch, whey lactose, vegetable oils and methanol; slowly used sugars like lactose avoid catabolite repression. Nitrogen sources make amino acids and proteins: ammonium salts, urea, corn steep liquor (rich in amino acids and vitamins), soybean meal and yeast extract. Minerals include P, S, K, Mg and Ca in g/L and trace Fe, Zn, Mn, Cu, Co in mg/L; excess phosphate can repress antibiotics. Precursors are built into the product, such as phenylacetic acid for penicillin G and cobalt for vitamin B12; they are fed slowly because they are toxic in excess. Inducers switch on inducible genes, such as starch for alpha-amylase, cellulose for cellulase, and lactose or IPTG for the lac promoter. Antifoams (silicone oil, polypropylene glycol, vegetable oils) lower surface tension but can reduce kLa.",
  why: "The medium is a big share of production cost and strongly affects titre, so careful choice raises profit.",
  history: [
    {"year":"1940s","event":"Corn steep liquor, a by-product of starch making, is found to raise penicillin yields greatly."},
    {"year":"1948","event":"Adding phenylacetic acid as a precursor is shown to direct synthesis to penicillin G."},
    {"year":"1920s","event":"Molasses becomes the standard cheap carbon source for yeast and citric acid fermentations."},
  ],
  now: "Media are optimized with statistical designs and cheap agro-industrial wastes to cut cost.",
  how: [
    "List what the cells need: carbon, nitrogen, minerals, growth factors and, for the product, precursors and inducers.",
    "Choose cheap sources such as molasses for carbon and corn steep liquor or soybean meal for nitrogen.",
    "Add minerals and a buffer such as phosphate or calcium carbonate to hold the pH.",
    "Add precursors slowly and inducers at the right time; keep antifoam to the lowest dose that works.",
    "Sterilize the medium, often with sugars and phosphates heated separately, then test in shake flasks before scale-up.",
  ],
  production: [
    {"title":"Citric acid and penicillin","text":"Molasses with corn steep liquor as carbon and nitrogen source."},
    {"title":"Penicillin G","text":"Phenylacetic acid is fed as precursor."},
    {"title":"Recombinant E. coli","text":"IPTG induces the lac promoter to start protein synthesis."},
  ],
  keyPoints: [
    "Industrial media are complex and cheap: molasses, corn steep liquor, soy meal.",
    "Carbon = energy and skeleton; nitrogen = proteins; minerals = cofactors.",
    "Precursors enter the product molecule; inducers switch on genes.",
    "Antifoams control foam but can reduce oxygen transfer.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Carbon", '#3B82F6', "Energy and skeleton.", "Molasses, starch, whey.", "Cheap sucrose.", "Avoid repression."),
      node('n1', 170, 20, 130, 60, "Nitrogen", '#EF4444', "Amino acids, proteins.", "Corn steep liquor, soy meal.", "Urea, ammonium.", "Organic N adds vitamins."),
      node('n2', 20, 110, 130, 60, "Minerals", '#F59E0B', "Cofactors and structure.", "P, Mg, K; trace Fe, Zn.", "Phosphate level.", "Excess P represses."),
      node('n3', 170, 110, 130, 60, "Precursors", '#10B981', "Built into product.", "Fed slowly.", "Phenylacetic acid.", "Toxic in excess."),
      node('n4', 20, 200, 130, 60, "Inducers", '#8B5CF6', "Switch on genes.", "Added at right time.", "Starch, IPTG.", "Not consumed fast."),
      node('n5', 170, 200, 130, 60, "Antifoams", '#3B82F6', "Reduce foam.", "Lower surface tension.", "Silicone, PPG.", "Excess cuts kLa."),
    ],
    edges: [],
    steps: [
      { title: "Carbon", text: "Energy and skeleton. Molasses, starch, whey.", highlight: ['n0'] },
      { title: "Nitrogen", text: "Amino acids, proteins. Corn steep liquor, soy meal.", highlight: ['n1'] },
      { title: "Minerals", text: "Cofactors and structure. P, Mg, K; trace Fe, Zn.", highlight: ['n2'] },
      { title: "Precursors", text: "Built into product. Fed slowly.", highlight: ['n3'] },
      { title: "Inducers", text: "Switch on genes. Added at right time.", highlight: ['n4'] },
      { title: "Antifoams", text: "Reduce foam. Lower surface tension.", highlight: ['n5'] },
    ],
  },
};
