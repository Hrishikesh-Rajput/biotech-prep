import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ib-amino-acids-vitamins",
  title: "Amino Acids and Vitamins: Glutamate, Lysine, B12 and Riboflavin",
  summary: "How strains are engineered to break feedback control and over-produce building blocks.",
  what: "Amino acids and vitamins are made by cells in tiny amounts for growth, so industry needs strains that ignore feedback control. Glutamic acid is made by Corynebacterium glutamicum, discovered in 1957 by Kinoshita and Udaka in Japan; it makes glutamate only when its membrane leaks, which is caused by limiting biotin, or by adding penicillin, a fatty acid-ester surfactant such as Tween 60, or ethambutol. The path is glycolysis, anaplerotic PEP carboxylase, the TCA cycle to 2-oxoglutarate, which has little 2-oxoglutarate dehydrogenase activity, then glutamate dehydrogenase adds NH4+ with NADPH. Lysine comes from the aspartate family: aspartate kinase is feedback inhibited by lysine plus threonine together (concerted inhibition), so strains lacking homoserine dehydrogenase (homoserine or threonine auxotroph, fed with limiting threonine and methionine) cannot make threonine, and mutants resistant to the analogue S-(2-aminoethyl)cysteine (AEC) have a desensitised kinase. Lysine yields of about 40 to 50 percent on sugar are common and most lysine is feed supplement. Vitamin B12 (cobalamin) has a corrin ring with cobalt, and is made only by microbes: Propionibacterium freudenreichii (shermanii) in a two-stage anaerobic then aerobic process, and Pseudomonas denitrificans aerobically; CoCl2 and 5,6-dimethylbenzimidazole (DMBI) are added as precursors. Riboflavin (B2) is made by the fungi Ashbya gossypii and Eremothecium ashbyii, Candida famata, and recombinant Bacillus subtilis; the flavin comes from GTP and ribulose-5-phosphate, vegetable oil is the carbon source for Ashbya, iron is limited, and titres are above 10 g/L. Industry has replaced chemical synthesis of riboflavin by fermentation in the last decades because it is cheaper.",
  why: "Overproduction logic (cut a branch, remove feedback, increase precursor, increase export) is the key idea of metabolic engineering and is asked in most exams.",
  history: [
    {"year":"1908","event":"Kikunae Ikeda isolates monosodium glutamate from kombu seaweed as the source of umami taste."},
    {"year":"1948","event":"Vitamin B12 is isolated from liver by Rickes and by Smith; Dorothy Hodgkin determines its structure in 1956."},
    {"year":"1957","event":"Kinoshita, Udaka and co-workers in Japan find a bacterium (later Corynebacterium glutamicum) that excretes glutamate in quantity."},
  ],
  now: "Glutamate and lysine are among the largest fermentation products by tonnage, and C. glutamicum is now engineered for many other amino acids and chemicals.",
  how: [
    "Prepare the medium with glucose or molasses, ammonia or urea as nitrogen, and limiting biotin (glutamate) or limiting threonine and methionine (lysine).",
    "For glutamate: grow C. glutamicum, then trigger leakage by biotin limitation or by adding penicillin or surfactant at the right growth stage; glutamate leaves the cell.",
    "For lysine: use a homoserine auxotroph or threonine-sensitive mutant that also has an AEC-resistant aspartate kinase, so the pathway flows to lysine and not threonine.",
    "For B12: grow Propionibacterium anaerobically for 3 to 4 days, then aerate and add DMBI so the lower ligand is added to cobinamide; keep cobalt supplied.",
    "For riboflavin: ferment Ashbya gossypii or recombinant Bacillus subtilis with the rib genes up, in fed-batch with oil or glucose at limiting iron; the yellow product crystallises or is dried with the biomass.",
    "Recover amino acids by ion exchange and crystallisation (MSG), or granulate feed lysine with the broth.",
  ],
  production: [
    {"title":"Flavour and food","text":"Monosodium glutamate is a flavour enhancer in food worldwide; glutamate also makes polyglutamic acid."},
    {"title":"Feed","text":"L-lysine hydrochloride is added to maize-soy pig and poultry feed because maize is low in lysine."},
    {"title":"Vitamins","text":"B12 treats pernicious anaemia and is added to feed and food; riboflavin is used in feed, food colouring and tablets."},
  ],
  keyPoints: [
    "Glutamate: C. glutamicum is biotin-limited or treated with penicillin or Tween 60 so the membrane leaks glutamate; low 2-oxoglutarate dehydrogenase.",
    "Lysine: concerted feedback inhibition of aspartate kinase by lysine plus threonine; fix by a homoserine auxotroph and AEC-resistant mutants.",
    "B12: corrin ring with cobalt; made only by microbes (Propionibacterium, Pseudomonas denitrificans); add cobalt and DMBI.",
    "Riboflavin: Ashbya gossypii or recombinant Bacillus subtilis, from GTP and ribulose-5-phosphate, titres above 10 g/L.",
    "Overproduction tools: feedback-resistant enzyme, auxotroph to block a branch, higher precursor supply, better export.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Glucose and TCA cycle", '#3B82F6', "PEP carboxylase and the TCA cycle supply oxaloacetate and 2-oxoglutarate.", "Anaplerotic reactions keep the cycle running.", "Glucose or molasses carbon source.", "Say what anaplerotic means."),
      node('n1', 50, 74, 220, 40, "Glutamate route", '#EF4444', "2-oxoglutarate plus NH4+ and NADPH gives glutamate via glutamate dehydrogenase.", "Low OGDH activity and a leaky membrane let glutamate flow out.", "Biotin limitation, penicillin, Tween 60.", "Name three triggers of leakage."),
      node('n2', 50, 138, 220, 40, "Lysine branch", '#F59E0B', "Aspartate to lysine, with aspartate kinase as the control point.", "Block homoserine dehydrogenase and use AEC-resistant kinase.", "Homoserine auxotroph of C. glutamicum.", "Explain concerted feedback inhibition."),
      node('n3', 50, 202, 220, 40, "B12 route", '#10B981', "Corrin ring made by a long pathway from aminolevulinic acid and uroporphyrinogen.", "Add Co and DMBI; anaerobic then aerobic stage.", "P. freudenreichii or P. denitrificans.", "List the two added precursors."),
      node('n4', 50, 266, 220, 40, "Riboflavin route", '#8B5CF6', "GTP and ribulose-5-phosphate give riboflavin through the rib genes.", "Oil as carbon source, low iron, overexpressed rib operon.", "Ashbya gossypii and Bacillus subtilis.", "Name two industrial organisms."),
      node('n5', 50, 330, 220, 40, "Overproduction scheme", '#3B82F6', "Combine four moves: remove feedback, cut a branch, push precursors, increase export.", "Mutagenesis with analogues or targeted gene edits.", "AEC-resistant lysine strain.", "Draw the scheme for lysine."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Glucose and TCA cycle", text: "PEP carboxylase and the TCA cycle supply oxaloacetate and 2-oxoglutarate. Anaplerotic reactions keep the cycle running.", highlight: ['n0'] },
      { title: "Glutamate route", text: "2-oxoglutarate plus NH4+ and NADPH gives glutamate via glutamate dehydrogenase. Low OGDH activity and a leaky membrane let glutamate flow out.", highlight: ['n1'] },
      { title: "Lysine branch", text: "Aspartate to lysine, with aspartate kinase as the control point. Block homoserine dehydrogenase and use AEC-resistant kinase.", highlight: ['n2'] },
      { title: "B12 route", text: "Corrin ring made by a long pathway from aminolevulinic acid and uroporphyrinogen. Add Co and DMBI; anaerobic then aerobic stage.", highlight: ['n3'] },
      { title: "Riboflavin route", text: "GTP and ribulose-5-phosphate give riboflavin through the rib genes. Oil as carbon source, low iron, overexpressed rib operon.", highlight: ['n4'] },
      { title: "Overproduction scheme", text: "Combine four moves: remove feedback, cut a branch, push precursors, increase export. Mutagenesis with analogues or targeted gene edits.", highlight: ['n5'] },
    ],
  },
};
