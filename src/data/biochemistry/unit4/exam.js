// Unit 4 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'bc-u4-exam',
  title: 'Exam: Unit 4',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"The main regulatory enzyme of glycolysis is","options":["phosphofructokinase-1","aldolase","enolase","triose phosphate isomerase"],"answer":0,"why":"It catalyses the committed step."},
      {"q":"Net ATP from glycolysis of one glucose is","options":["4","6","8","2"],"answer":3,"why":"4 made, 2 used."},
      {"q":"Pyruvate dehydrogenase requires all of these except","options":["TPP","lipoate","biotin","FAD"],"answer":2,"why":"Biotin is for carboxylases."},
      {"q":"Per turn of the TCA cycle, the products include","options":["2 NADH, 2 FADH2","3 NADH, 1 FADH2, 1 GTP","1 NADH, 3 FADH2","4 NADH only"],"answer":1,"why":"Plus 2 CO2."},
      {"q":"The rate-limiting enzyme of the pentose phosphate pathway is","options":["glucose 6-phosphate dehydrogenase","transketolase","transaldolase","lactonase"],"answer":0,"why":"Inhibited by NADPH."},
      {"q":"A gluconeogenesis bypass enzyme is","options":["hexokinase","pyruvate kinase","PFK-1","pyruvate carboxylase"],"answer":3,"why":"It makes oxaloacetate from pyruvate."},
      {"q":"The complex of the ETC that does not pump protons is","options":["Complex I","Complex III","Complex II","Complex IV"],"answer":2,"why":"Succinate dehydrogenase."},
      {"q":"Cyanide inhibits","options":["Complex I","cytochrome c oxidase","ATP synthase","Complex II"],"answer":1,"why":"Complex IV binds the Fe of a3."},
      {"q":"The P/O ratio for NADH is about","options":["2.5","1.5","3.5","0.5"],"answer":0,"why":"Modern value; older value is 3."},
      {"q":"The uncoupling protein of brown fat is","options":["ATP synthase","cyt c","CPT-I","UCP1 (thermogenin)"],"answer":3,"why":"It makes heat."},
      {"q":"The regulated step of fatty acid entry into mitochondria is","options":["CPT-II","thiolase","CPT-I","acyl-CoA synthetase"],"answer":2,"why":"Inhibited by malonyl-CoA."},
      {"q":"Net ATP from complete oxidation of palmitate (modern values) is","options":["129","106","38","32"],"answer":1,"why":"108 minus 2 for activation."},
      {"q":"The coenzyme of transaminases is","options":["pyridoxal phosphate","biotin","TPP","NAD+"],"answer":0,"why":"Derived from vitamin B6."},
      {"q":"Carbamoyl phosphate synthetase I is activated by","options":["citrulline","arginine only","urea","N-acetylglutamate"],"answer":3,"why":"It is the rate-limiting urea cycle enzyme."},
      {"q":"The final urea cycle enzyme, which gives urea and ornithine, is","options":["argininosuccinate lyase","OTC","arginase","CPS-I"],"answer":2,"why":"It hydrolyses arginine."},
    ],
    theory: [
      {"marks":2,"q":"Name the three irreversible steps of glycolysis and the main control enzyme.","points":["hexokinase","PFK-1","pyruvate kinase","PFK-1 controls"],"more":{"what":"Glycolysis control points.","where":"Cytosol of all cells.","how":"Large negative ΔG steps are irreversible.","real":"Regulation by ATP, AMP and citrate."}},
      {"marks":5,"q":"Describe the TCA cycle with enzymes, products and regulation.","points":["citrate synthase","aconitase","isocitrate DH","α-KG DH","succinyl-CoA synthetase","succinate DH","fumarase","malate DH","3 NADH 1 FADH2 1 GTP","regulation"],"more":{"what":"The citric acid cycle.","where":"Mitochondrial matrix.","how":"Acetyl-CoA is oxidised to 2 CO2.","real":"About 10 ATP per turn."}},
      {"marks":5,"q":"Explain gluconeogenesis and how it bypasses the irreversible steps of glycolysis.","points":["pyruvate carboxylase","PEPCK","fructose 1,6-bisphosphatase","glucose 6-phosphatase","liver and kidney","hormone control"],"more":{"what":"Making glucose from non-sugars.","where":"Liver, kidney.","how":"Four bypass enzymes; glucagon activates.","real":"Fasting and blood sugar control."}},
      {"marks":5,"q":"Describe the urea cycle with enzymes and its link to transamination and deamination.","points":["transamination PLP","GDH","CPS-I","OTC","ASS","ASL","arginase","location","energy cost"],"more":{"what":"Nitrogen disposal.","where":"Liver mitochondria and cytosol.","how":"Ammonia becomes urea.","real":"OTC deficiency and liver tests."}},
      {"marks":10,"q":"Describe the electron transport chain and oxidative phosphorylation, with inhibitors and the ATP yield of NADH and FADH2.","points":["complexes I-IV","Q","cyt c","proton numbers","chemiosmosis","ATP synthase","P/O 2.5 and 1.5","rotenone antimycin cyanide oligomycin","shuttles"],"more":{"what":"Mitochondrial ATP formation.","where":"Inner mitochondrial membrane.","how":"Electron flow builds a gradient used by ATP synthase.","real":"Poisons and brown fat."}},
      {"marks":10,"q":"Explain beta oxidation of palmitate and fatty acid synthesis, with energy yield and regulation.","points":["activation","carnitine shuttle","four steps","7 turns 8 acetyl-CoA","106 ATP","ACC malonyl-CoA FAS NADPH","ketone bodies","hormone control"],"more":{"what":"Fat breakdown and synthesis.","where":"Mitochondria and cytosol.","how":"Two-carbon units removed or added.","real":"Ketosis in diabetes."}},
    ],
  },
};
