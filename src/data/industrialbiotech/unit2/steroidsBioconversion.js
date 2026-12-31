import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ib-steroids-bioconversion",
  title: "Steroid Transformation and Other Bioconversions",
  summary: "One-step microbial reactions that replace many chemical steps.",
  what: "A bioconversion (biotransformation) uses living cells or their enzymes to make a defined chemical change in a supplied precursor, usually one or two steps, whereas fermentation builds a product from sugar. Microbes are chosen because they act at a specific position and with correct stereochemistry on complex molecules. In steroids, the 11-alpha-hydroxylation of progesterone by Rhizopus arrhizus (nigricans), found by Peterson and Murray at Upjohn in 1952, cut cortisone synthesis from dozens of chemical steps to a few. Curvularia lunata makes hydrocortisone by 11-beta-hydroxylation of Reichstein substance S, and Arthrobacter (Nocardioides) simplex makes prednisolone from hydrocortisone by Delta-1 dehydrogenation, which increases anti-inflammatory power. Mycobacterium strains cut the side chain from plant sterols (sitosterol, stigmasterol from soy) to give androstenedione (AD) and ADD, now the main starting materials; diosgenin from Mexican yam was the earlier source (Marker degradation). The steroids are poorly soluble, so they are added as fine powder or with cyclodextrin, surfactant or organic solvent, and cells can be free, immobilised or used as resting cells. Other industrial bioconversions include sorbitol to L-sorbose by Gluconobacter oxydans (a step of vitamin C synthesis), glucose to fructose by immobilised glucose isomerase (high-fructose syrup, 42 percent then enriched to 55 percent), fumarate to L-aspartate by aspartase (Tanabe, 1973, the first industrial immobilised cell process), and acrylonitrile to acrylamide by nitrile hydratase of Rhodococcus. Yield for any conversion is conversion percent = product formed / substrate fed x 100, in mol terms.",
  why: "Bioconversions give pure stereo-specific products in one step, which is hard or costly for chemistry.",
  history: [
    {"year":"1940s","event":"Russell Marker degrades diosgenin from Mexican yam to progesterone, which starts a cheap supply of steroid hormones."},
    {"year":"1949","event":"Philip Hench reports that cortisone relieves rheumatoid arthritis; Kendall, Reichstein and Hench share the 1950 Nobel Prize."},
    {"year":"1952","event":"Peterson and Murray at Upjohn show that Rhizopus converts progesterone to 11-alpha-hydroxyprogesterone in a single step."},
  ],
  now: "Phytosterol side-chain cleavage and engineered whole-cell biocatalysts now supply most steroid drug intermediates, and immobilised enzymes serve food and chemical industries.",
  how: [
    "Choose the organism and enzyme for the exact reaction (position, stereochemistry), for example Rhizopus for 11-alpha or Curvularia for 11-beta.",
    "Grow the cells first on a rich medium, often with inducer; the steroid is added later in the idiophase, or to resting cells.",
    "Dissolve the poorly soluble steroid in a water-miscible solvent or cyclodextrin, add 0.1 to 1 percent, and run the conversion for 1 to 3 days at about 28 degrees C.",
    "Extract steroid with organic solvent (methylene chloride) and purify by crystallisation; recycle immobilised cells or enzymes.",
    "Conversion worked example: if 10 g of progesterone is fed (MW 314) and 8.5 g of 11-alpha-hydroxyprogesterone (MW 330) is recovered, moles in = 10 / 314 = 0.0318, moles out = 8.5 / 330 = 0.0258, conversion = 0.0258 / 0.0318 x 100 = 81 percent.",
  ],
  production: [
    {"title":"Corticosteroids","text":"Cortisone, hydrocortisone and prednisolone treat inflammation, allergy and arthritis; dexamethasone and others come from related routes."},
    {"title":"Sex hormones and contraceptives","text":"Androstenedione from phytosterols is the base of oestrogens, progestogens and androgens."},
    {"title":"Other bioconversions","text":"High-fructose syrup, L-aspartate, L-sorbose for vitamin C, and acrylamide are made on a large scale by immobilised enzymes or cells."},
  ],
  keyPoints: [
    "Bioconversion is a one or two step enzymatic change of a given substrate; fermentation builds from sugar.",
    "Rhizopus: 11-alpha hydroxylation of progesterone; Curvularia lunata: 11-beta hydroxylation; Arthrobacter simplex: Delta-1 dehydrogenation (prednisolone).",
    "Phytosterol side-chain cleavage by Mycobacterium gives AD and ADD, replacing diosgenin as raw material.",
    "Insolubility of steroids is solved by powder, cyclodextrin, surfactant or solvent; cells may be immobilised.",
    "Other examples: sorbitol to sorbose (Gluconobacter), glucose to fructose (glucose isomerase), acrylonitrile to acrylamide (nitrile hydratase).",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Precursor", '#3B82F6', "Plant sterol or diosgenin, or a steroid intermediate.", "Soy phytosterols or yam diosgenin.", "Progesterone as the model precursor.", "Name two starting materials."),
      node('n1', 50, 74, 220, 40, "Biocatalyst", '#EF4444', "Whole cells or enzymes that act at one position.", "Growing, resting or immobilised cells.", "Rhizopus, Curvularia, Arthrobacter, Mycobacterium.", "Name an organism for each step."),
      node('n2', 50, 138, 220, 40, "Hydroxylation", '#F59E0B', "Introduces an OH group at C11 by a P450 monooxygenase.", "Alpha form by Rhizopus; beta form by Curvularia.", "Progesterone to 11-alpha-hydroxyprogesterone.", "Say why microbes beat chemistry here."),
      node('n3', 50, 202, 220, 40, "Dehydrogenation", '#10B981', "Adds a double bond at C1-C2 (Delta-1).", "Arthrobacter simplex converts hydrocortisone to prednisolone.", "Prednisolone is stronger than hydrocortisone.", "Name the enzyme reaction type."),
      node('n4', 50, 266, 220, 40, "Side-chain cleavage", '#8B5CF6', "Mycobacterium removes the side chain of sitosterol.", "Gives androstenedione and ADD.", "Base for sex hormone drugs.", "Give the product names."),
      node('n5', 50, 330, 220, 40, "Recovery and other uses", '#3B82F6', "Extract with solvent, crystallise, reuse the biomass.", "Immobilised glucose isomerase and aspartase work for months.", "High-fructose syrup, L-aspartate, acrylamide.", "Give two non-steroid examples."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Precursor", text: "Plant sterol or diosgenin, or a steroid intermediate. Soy phytosterols or yam diosgenin.", highlight: ['n0'] },
      { title: "Biocatalyst", text: "Whole cells or enzymes that act at one position. Growing, resting or immobilised cells.", highlight: ['n1'] },
      { title: "Hydroxylation", text: "Introduces an OH group at C11 by a P450 monooxygenase. Alpha form by Rhizopus; beta form by Curvularia.", highlight: ['n2'] },
      { title: "Dehydrogenation", text: "Adds a double bond at C1-C2 (Delta-1). Arthrobacter simplex converts hydrocortisone to prednisolone.", highlight: ['n3'] },
      { title: "Side-chain cleavage", text: "Mycobacterium removes the side chain of sitosterol. Gives androstenedione and ADD.", highlight: ['n4'] },
      { title: "Recovery and other uses", text: "Extract with solvent, crystallise, reuse the biomass. Immobilised glucose isomerase and aspartase work for months.", highlight: ['n5'] },
    ],
  },
};
