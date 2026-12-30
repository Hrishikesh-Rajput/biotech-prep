import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bc-amino-acid-metabolism",
  title: "Amino Acid Metabolism and Urea Cycle",
  summary: "Transamination, deamination and the urea cycle.",
  what: "Amino acids are broken down by removing the amino group first and then using the carbon skeleton as fuel. In transamination, an aminotransferase (ALT or AST) moves the amino group from an amino acid to α-ketoglutarate, making glutamate and a new keto acid. The coenzyme is pyridoxal phosphate (PLP, vitamin B6) and the reaction is reversible. Oxidative deamination by glutamate dehydrogenase (GDH, in mitochondria, uses NAD+ or NADP+) then releases free ammonia (NH3) from glutamate and regenerates α-ketoglutarate. Together this is called transdeamination. Ammonia is toxic, so the liver turns it into urea in the urea cycle. The first two steps are in the mitochondria and the others in the cytosol: carbamoyl phosphate synthetase I (CPS-I, needs N-acetylglutamate and 2 ATP) makes carbamoyl phosphate, ornithine transcarbamoylase gives citrulline, argininosuccinate synthetase adds aspartate (using ATP) to make argininosuccinate, argininosuccinate lyase releases fumarate and arginine, and arginase splits arginine into urea and ornithine. The cycle costs 4 high-energy phosphate bonds per urea (3 ATP, two of them to AMP + PPi). Amino acids are classed as glucogenic, ketogenic or both; carbon skeletons enter the TCA cycle as pyruvate, acetyl-CoA, α-ketoglutarate, succinyl-CoA, fumarate or oxaloacetate.",
  why: "Removing nitrogen safely prevents ammonia poisoning of the brain, and the carbon skeletons give energy and glucose.",
  history: [
    {"year":"1932","event":"Hans Krebs and Kurt Henseleit describe the urea cycle, the first metabolic cycle."},
    {"year":"1937","event":"Braunstein and Kritzmann discover transamination."},
    {"year":"1955","event":"Karmen, Wroblewski and LaDue use serum AST in the diagnosis of heart disease."},
  ],
  now: "Serum ALT and AST are routine liver function tests.",
  how: [
    "Transamination: amino acid + α-ketoglutarate gives keto acid + glutamate (aminotransferase with PLP). Example: alanine + α-KG gives pyruvate + glutamate (ALT); aspartate + α-KG gives oxaloacetate + glutamate (AST).",
    "Oxidative deamination: glutamate + NAD+ + H2O gives α-ketoglutarate + NH4+ + NADH (glutamate dehydrogenase). Muscle sends nitrogen to the liver as alanine (glucose-alanine cycle) and glutamine.",
    "Urea cycle step 1 to 2 (mitochondria): NH4+ + CO2 + 2 ATP gives carbamoyl phosphate (CPS-I, N-acetylglutamate activates); with ornithine this gives citrulline (OTC).",
    "Urea cycle step 3 to 5 (cytosol): citrulline + aspartate + ATP gives argininosuccinate; this gives fumarate + arginine; arginase splits arginine into urea + ornithine, which returns to the mitochondrion.",
    "Overall: NH3 + CO2 + aspartate + 3 ATP give urea + fumarate + 2 ADP + AMP + PPi. Fumarate joins the TCA cycle and links the cycles (the Krebs bicycle).",
    "Regulation: CPS-I is activated by N-acetylglutamate, which rises with a high protein diet and arginine. Skeletons: glucogenic (pyruvate, α-KG, succinyl-CoA, fumarate, oxaloacetate) or ketogenic (acetyl-CoA, acetoacetate); leucine and lysine are only ketogenic.",
  ],
  production: [
    {"title":"Liver tests","text":"High serum ALT shows liver damage and high AST with CK-MB shows heart damage."},
    {"title":"Urea cycle disorders","text":"OTC deficiency or CPS-I deficiency causes high blood ammonia, vomiting and brain damage; treatment is low protein diet and sodium benzoate."},
    {"title":"Phenylketonuria and maple syrup urine disease","text":"Faulty breakdown of particular amino acids is detected in newborn screening."},
  ],
  keyPoints: [
    "Transamination needs PLP; amino group goes to α-ketoglutarate making glutamate; reversible.",
    "Glutamate dehydrogenase is the main oxidative deamination enzyme and releases NH4+.",
    "Urea cycle: CPS-I, OTC (mitochondria); ASS, ASL, arginase (cytosol); 4 high-energy bonds per urea.",
    "Rate-limiting step is CPS-I, activated by N-acetylglutamate; arginase gives urea and ornithine.",
    "Glucogenic amino acids give pyruvate or TCA intermediates; leucine and lysine are purely ketogenic.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Transamination", '#3B82F6', "Moves the amino group.", "Aminotransferase with PLP.", "Alanine + α-KG gives pyruvate + glutamate.", "Reversible; ALT and AST."),
      node('n1', 50, 74, 220, 40, "Oxidative deamination", '#EF4444', "Releases NH3 from glutamate.", "Glutamate dehydrogenase, NAD+.", "Gives α-KG and NH4+.", "Mitochondrial."),
      node('n2', 50, 138, 220, 40, "CPS-I and OTC", '#F59E0B', "First urea cycle steps.", "NH4+ + CO2 + 2 ATP to carbamoyl-P to citrulline.", "N-acetylglutamate activates CPS-I.", "In mitochondria."),
      node('n3', 50, 202, 220, 40, "Argininosuccinate", '#10B981', "Aspartate brings the second N.", "Synthetase and lyase.", "Gives arginine and fumarate.", "In cytosol."),
      node('n4', 50, 266, 220, 40, "Arginase", '#8B5CF6', "Final step.", "Arginine hydrolysed to urea + ornithine.", "Urea goes to kidney.", "Ornithine recycled."),
      node('n5', 50, 330, 220, 40, "Carbon skeletons", '#3B82F6', "Used for energy or glucose.", "Enter TCA as 7 entry points.", "Glucogenic or ketogenic.", "Leu and Lys ketogenic only."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Transamination", text: "Moves the amino group. Aminotransferase with PLP.", highlight: ['n0'] },
      { title: "Oxidative deamination", text: "Releases NH3 from glutamate. Glutamate dehydrogenase, NAD+.", highlight: ['n1'] },
      { title: "CPS-I and OTC", text: "First urea cycle steps. NH4+ + CO2 + 2 ATP to carbamoyl-P to citrulline.", highlight: ['n2'] },
      { title: "Argininosuccinate", text: "Aspartate brings the second N. Synthetase and lyase.", highlight: ['n3'] },
      { title: "Arginase", text: "Final step. Arginine hydrolysed to urea + ornithine.", highlight: ['n4'] },
      { title: "Carbon skeletons", text: "Used for energy or glucose. Enter TCA as 7 entry points.", highlight: ['n5'] },
    ],
  },
};
