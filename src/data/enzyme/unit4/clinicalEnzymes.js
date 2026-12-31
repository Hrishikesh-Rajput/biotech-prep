import { node } from '../../cellbiology/unit4/node';

export default {
  id: "en-clinical-enzymes",
  title: "Clinical and Analytical Enzymes",
  summary: "Asparaginase, streptokinase and enzyme tests for diagnosis (LDH, CK, ALP).",
  what: "Enzymes are used in medicine both as drugs and as markers of disease. L-asparaginase turns asparagine into aspartate and ammonia, so it starves the leukaemia cells of acute lymphoblastic leukaemia (ALL), which have little asparagine synthetase. Streptokinase from beta-haemolytic Streptococcus is not itself an enzyme, but it binds plasminogen and forms an active complex that makes plasmin, which dissolves fibrin clots in heart attack and pulmonary embolism. When tissue is damaged, its enzymes leak into blood, so the serum level of LDH, CK and ALP shows which organ is injured. LDH has five isoenzymes: LDH-1 is high in heart and LDH-5 in liver and muscle. CK has CK-MM in muscle, CK-MB in heart and CK-BB in brain. ALP rises in bile duct blockage and in bone growth or bone disease.",
  why: "These enzymes save lives as drugs and give early, cheap signs of heart, liver and bone disease.",
  history: [
    {"year":"1953","event":"Kidd shows that guinea pig serum kills lymphoma cells, which was later traced to asparaginase."},
    {"year":"1954","event":"LaDue, Wroblewski and Karmen report raised serum transaminase in heart attack."},
    {"year":"1960s","event":"Enzyme tests of serum enter routine hospital diagnosis, and E. coli asparaginase begins to be used for leukaemia."},
  ],
  now: "Troponin has mostly replaced CK-MB for heart attack, but CK, LDH and ALP stay in routine panels.",
  how: [
    "Asparaginase: give the enzyme by injection, it lowers blood asparagine, and the leukaemia cells that cannot make their own die.",
    "Streptokinase: infuse it into the vein, it binds plasminogen, the complex cleaves plasminogen to plasmin, and plasmin digests fibrin.",
    "Diagnosis: collect serum and add substrate and cofactor under fixed pH and temperature.",
    "Measure the rate of product formation or of NADH change at 340 nm, which is proportional to the enzyme activity.",
    "Compare with the reference range and look at the pattern: CK-MB rises 3 to 6 hours after a heart attack, peaks at 12 to 24 hours and returns in 2 to 3 days, and LDH rises later and stays high for days.",
    "Worked example of LDH assay: pyruvate plus NADH gives lactate plus NAD+, and the fall of absorbance at 340 nm shows the activity.",
  ],
  production: [
    {"title":"Cancer treatment","text":"Asparaginase from E. coli or Erwinia chrysanthemi, and its PEG form, is used in ALL."},
    {"title":"Clot busters","text":"Streptokinase, urokinase and tissue plasminogen activator treat heart attack, stroke and pulmonary embolism."},
    {"title":"Diagnosis","text":"CK-MB in heart attack, LDH-1 greater than LDH-2 in heart attack, and ALP in liver and bone disease."},
  ],
  keyPoints: [
    "Asparaginase works because tumour cells of ALL lack asparagine synthetase.",
    "Streptokinase activates plasminogen to plasmin but is itself not a protease; it can cause antibody and allergic problems because it is bacterial.",
    "CK-MB is the cardiac isoenzyme of creatine kinase.",
    "LDH-1 is the heart form and LDH-5 the liver and muscle form.",
    "ALP is raised in obstructive jaundice and bone disease.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Asparaginase", '#3B82F6', "Asparagine gives aspartate and ammonia.", "Injected to deplete asparagine.", "Leukaemia treatment.", "PEG form lasts longer."),
      node('n1', 50, 74, 220, 40, "Streptokinase", '#EF4444', "Plasminogen activator.", "Complex forms plasmin that digests fibrin.", "Heart attack.", "Bacterial protein so antigenic."),
      node('n2', 50, 138, 220, 40, "LDH", '#F59E0B', "Lactate dehydrogenase with five isoenzymes.", "Measured by NADH change at 340 nm.", "LDH-1 high in heart attack.", "Also raised in haemolysis."),
      node('n3', 50, 202, 220, 40, "CK", '#10B981', "Creatine kinase with MM, MB and BB forms.", "Serum level and isoenzyme pattern.", "CK-MB in heart attack.", "Rises early."),
      node('n4', 50, 266, 220, 40, "ALP", '#8B5CF6', "Alkaline phosphatase.", "Hydrolyses phosphate esters at alkaline pH.", "Raised in bile duct block and bone disease.", "Liver and bone markers."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Asparaginase", text: "Asparagine gives aspartate and ammonia. Injected to deplete asparagine.", highlight: ['n0'] },
      { title: "Streptokinase", text: "Plasminogen activator. Complex forms plasmin that digests fibrin.", highlight: ['n1'] },
      { title: "LDH", text: "Lactate dehydrogenase with five isoenzymes. Measured by NADH change at 340 nm.", highlight: ['n2'] },
      { title: "CK", text: "Creatine kinase with MM, MB and BB forms. Serum level and isoenzyme pattern.", highlight: ['n3'] },
      { title: "ALP", text: "Alkaline phosphatase. Hydrolyses phosphate esters at alkaline pH.", highlight: ['n4'] },
    ],
  },
};
