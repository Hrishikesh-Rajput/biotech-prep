// Unit 2 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'en-u2-exam',
  title: 'Exam: Unit 2',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"In the Michaelis-Menten equation, Km equals the substrate concentration at which","options":["v = Vmax","v = 2 Vmax","v = Vmax/2","v = 0"],"answer":2,"why":"Definition of Km."},
      {"q":"With Vmax = 100 µmol/min and Km = 2 mM, the rate at [S] = 4 mM is","options":["50 µmol/min","66.7 µmol/min","80 µmol/min","33.3 µmol/min"],"answer":1,"why":"100 x 4/(2 + 4)."},
      {"q":"kcat is calculated as","options":["Vmax/[E]t","Vmax x [E]t","Km/Vmax","Vmax/Km"],"answer":0,"why":"Turnover number per active site."},
      {"q":"The best measure of catalytic efficiency and specificity of an enzyme is","options":["Km alone","Vmax alone","kcat alone","kcat/Km"],"answer":3,"why":"Unit M-1 s-1."},
      {"q":"The y-intercept of a Lineweaver-Burk plot is","options":["-1/Km","Km/Vmax","1/Vmax","Vmax"],"answer":2,"why":"Slope is Km/Vmax."},
      {"q":"In an Eadie-Hofstee plot (v against v/[S]) the slope is","options":["Km","-Km","Vmax","1/Vmax"],"answer":1,"why":"v = Vmax - Km(v/[S])."},
      {"q":"A Lineweaver-Burk plot has slope 0.05 and y-intercept 0.01 (in units of min mM per µmol and min per µmol). Km is","options":["5 mM","0.5 mM","20 mM","0.05 mM"],"answer":0,"why":"Vmax = 100 and Km = slope x Vmax = 5."},
      {"q":"A competitive inhibitor","options":["lowers Vmax and leaves Km unchanged","lowers both Km and Vmax","raises Vmax","raises Km(app) and leaves Vmax unchanged"],"answer":3,"why":"It competes at the active site."},
      {"q":"Parallel lines on a double-reciprocal plot indicate","options":["competitive inhibition","non-competitive inhibition","uncompetitive inhibition","no inhibition"],"answer":2,"why":"Both Km and Vmax fall by the same factor."},
      {"q":"Statins lower cholesterol by competitively inhibiting","options":["Xanthine oxidase","HMG-CoA reductase","Dihydrofolate reductase","Transpeptidase"],"answer":1,"why":"They resemble HMG-CoA."},
      {"q":"The half-life of an enzyme with kd = 0.0231 per min is about","options":["30 min","60 min","15 min","3 min"],"answer":0,"why":"t1/2 = 0.693/kd."},
      {"q":"A plot of ln k against 1/T has a slope equal to","options":["Ea/R","-R/Ea","ln A","-Ea/R"],"answer":3,"why":"From the Arrhenius equation."},
      {"q":"Thermal inactivation of an enzyme usually follows","options":["zero order kinetics","second order kinetics","first order kinetics","Michaelis-Menten kinetics"],"answer":2,"why":"A = A0 e^(-kd t)."},
      {"q":"Sequential and ping-pong mechanisms are distinguished by the double-reciprocal plot, where ping-pong gives","options":["lines meeting on the y-axis","parallel lines","a single line","lines meeting on the x-axis"],"answer":1,"why":"Modified enzyme intermediate."},
      {"q":"An allosteric enzyme shows","options":["a sigmoid v against [S] curve","a hyperbola","a straight line through origin","a bell curve in [S]"],"answer":0,"why":"Cooperativity, Hill n above 1."},
    ],
    theory: [
      {"marks":2,"q":"State the Michaelis-Menten equation and define Km, Vmax and kcat.","points":["v = Vmax[S]/(Km + [S])","Km is [S] at half Vmax","Vmax is rate at saturation","kcat = Vmax/[E]t"],"more":{"what":"Describes enzyme rate.","where":"Used in all enzyme processes.","how":"Derived from steady-state assumption.","real":"Enzyme loading in reactors."}},
      {"marks":5,"q":"Explain how Km and Vmax are found from a Lineweaver-Burk plot and give its drawbacks. Use data v = 16.7, 28.6, 50 and 66.7 at [S] = 1, 2, 5 and 10 mM.","points":["1/v against 1/[S]","slope Km/Vmax","y-intercept 1/Vmax","x-intercept -1/Km","worked data","error at low [S]","Eadie-Hofstee alternative"],"more":{"what":"Linear form of the equation.","where":"Enzyme characterisation.","how":"Plot reciprocals and draw a line.","real":"Industrial enzyme data sheets."}},
      {"marks":5,"q":"Compare competitive, uncompetitive and non-competitive inhibition with plots and effects on Km and Vmax.","points":["competitive Km up Vmax same","non-competitive Vmax down Km same","uncompetitive both down parallel lines","Km(app) formula","examples"],"more":{"what":"Reversible inhibition types.","where":"Drug action and reactors.","how":"Inhibitor binds E or ES.","real":"Statins, product inhibition."}},
      {"marks":5,"q":"Describe the effect of temperature on enzyme reaction rate and stability. Define half-life and calculate it for kd = 0.0231 per min.","points":["Arrhenius equation","Q10","denaturation","A = A0 e^(-kd t)","t1/2 = 0.693/kd = 30 min","stabilisers"],"more":{"what":"Temperature effect.","where":"Industrial reactors.","how":"Rate and loss of activity compete.","real":"Choice of process temperature."}},
      {"marks":10,"q":"Discuss how kinetics is used in designing an enzymatic process: parameter determination, inhibition, pH, temperature and stability.","points":["Km Vmax kcat/Km","linear plots","inhibitors and product inhibition","pH optimum","Arrhenius and half-life","enzyme cost","examples glucose isomerase, amylase"],"more":{"what":"Applied kinetics.","where":"Industrial biocatalysis.","how":"Measure parameters then optimise conditions.","real":"HFCS and detergents."}},
      {"marks":10,"q":"Explain multi-substrate, allosteric and regulated enzymes with the Hill equation and their industrial importance.","points":["sequential vs ping-pong","sigmoid curve","Hill equation","K-type and V-type","ATCase and PFK","feedback inhibition in lysine production","coenzyme regeneration","worked Hill example"],"more":{"what":"Kinetics beyond one substrate.","where":"Fermentations and chiral synthesis.","how":"Cooperativity and feedback.","real":"Lysine and NADPH recycling."}},
    ],
  },
};
