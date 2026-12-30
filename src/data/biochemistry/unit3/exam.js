// Unit 3 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'bc-u3-exam',
  title: 'Exam: Unit 3',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"Enzymes speed up reactions by","options":["changing ΔG","shifting the equilibrium","being used up","lowering activation energy"],"answer":3,"why":"They do not change equilibrium."},
      {"q":"Hexokinase belongs to the class","options":["hydrolases","lyases","transferases","ligases"],"answer":2,"why":"EC 2.7.1.1 transfers phosphate."},
      {"q":"The inactive protein part of an enzyme is the","options":["holoenzyme","apoenzyme","prosthetic group","coenzyme"],"answer":1,"why":"With cofactor it becomes holoenzyme."},
      {"q":"The induced-fit model was proposed by","options":["Koshland","Fischer","Michaelis","Pauling"],"answer":0,"why":"Fischer proposed lock-and-key."},
      {"q":"The catalytic triad of chymotrypsin is","options":["Cys, His, Asp","Lys, Glu, Ser","Ser, Arg, Glu","Ser195, His57, Asp102"],"answer":3,"why":"Serine is the nucleophile."},
      {"q":"In the Michaelis-Menten equation, Km is the substrate concentration at which","options":["v = Vmax","v = 0","v = Vmax/2","v = 2 Vmax"],"answer":2,"why":"By definition."},
      {"q":"With Vmax = 100 µmol/min and Km = 2 mM, v at [S] = 4 mM is","options":["50 µmol/min","66.7 µmol/min","80 µmol/min","33.3 µmol/min"],"answer":1,"why":"100 x 4 / (2 + 4)."},
      {"q":"The y-intercept of the Lineweaver-Burk plot is","options":["1/Vmax","-1/Km","Km/Vmax","Vmax/Km"],"answer":0,"why":"Slope is Km/Vmax."},
      {"q":"The x-intercept of the Lineweaver-Burk plot is","options":["1/Km","1/Vmax","Km","-1/Km"],"answer":3,"why":"Where 1/v is zero."},
      {"q":"A competitive inhibitor","options":["lowers Vmax and leaves Km unchanged","lowers both Km and Vmax","raises Km and leaves Vmax unchanged","raises Vmax"],"answer":2,"why":"It binds the active site."},
      {"q":"Lowering of both Vmax and Km with parallel lines indicates","options":["competitive inhibition","uncompetitive inhibition","non-competitive inhibition","allosteric activation"],"answer":1,"why":"Inhibitor binds only ES."},
      {"q":"Allosteric enzymes give a","options":["sigmoid curve","hyperbolic curve","straight line","bell curve only"],"answer":0,"why":"Because of cooperativity."},
      {"q":"Standard free energy of ATP hydrolysis (ΔG°′) is about","options":["+30.5 kJ/mol","-7.3 kJ/mol","-100 kJ/mol","-30.5 kJ/mol"],"answer":3,"why":"About -7.3 kcal/mol."},
      {"q":"If ΔG is negative the reaction is","options":["endergonic","at equilibrium","exergonic and spontaneous","impossible"],"answer":2,"why":"It can proceed forward."},
      {"q":"The relation between ΔG°′ and standard reduction potential is","options":["ΔG°′ = nFΔE°′","ΔG°′ = -nFΔE°′","ΔG°′ = RT ln Q","ΔG°′ = ΔE°′/nF"],"answer":1,"why":"F = 96.485 kJ/(V mol)."},
    ],
    theory: [
      {"marks":2,"q":"State the Michaelis-Menten equation and define Km.","points":["v = Vmax[S]/(Km + [S])","Km is [S] at half Vmax","low Km high affinity"],"more":{"what":"Defines enzyme velocity.","where":"In all enzyme-catalysed reactions.","how":"Hyperbola from steady-state theory.","real":"Drug and enzyme characterisation."}},
      {"marks":5,"q":"Describe the six classes of enzymes with an example of each.","points":["oxidoreductase","transferase","hydrolase","lyase","isomerase","ligase","EC number","examples"],"more":{"what":"Classification by reaction type.","where":"All enzymes get an EC number.","how":"Four-digit code, class first.","real":"Naming enzymes in databases."}},
      {"marks":5,"q":"Explain lock-and-key and induced-fit models and how enzymes lower activation energy.","points":["Fischer","Koshland","transition-state stabilisation","proximity","acid-base","covalent","metal ion"],"more":{"what":"Models of enzyme-substrate binding.","where":"At the active site.","how":"Binding changes shape and stabilises the transition state.","real":"Hexokinase and chymotrypsin."}},
      {"marks":5,"q":"Compare competitive, non-competitive and uncompetitive inhibition.","points":["binding site","effect on Km","effect on Vmax","Lineweaver-Burk lines","examples","reversibility"],"more":{"what":"Types of reversible inhibition.","where":"Drugs and poisons.","how":"Different binding sites change Km and Vmax.","real":"Statins and methotrexate."}},
      {"marks":10,"q":"Derive the Lineweaver-Burk equation, explain the plot and the effects of pH and temperature on enzyme activity.","points":["take reciprocal","slope Km/Vmax","intercepts","worked example","optimum pH","optimum temperature","denaturation"],"more":{"what":"Straight-line form of Michaelis-Menten.","where":"Kinetic data analysis.","how":"Plot 1/v against 1/[S].","real":"Finding Km and Vmax of unknown enzymes."}},
      {"marks":10,"q":"Explain free energy, ΔG = ΔG°′ + RT ln Q, coupled reactions and the high-energy nature of ATP, with a worked example.","points":["exergonic and endergonic","formula and symbols","ATP calculation -50 kJ/mol","coupling","resonance, strain, solvation","redox potential"],"more":{"what":"Energy change and ATP role.","where":"All cells.","how":"Hydrolysis of terminal phosphate of ATP drives reactions.","real":"Metabolism and muscle."}},
    ],
  },
};
