// Unit 4 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'en-u4-exam',
  title: 'Exam: Unit 4',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"Alpha-amylase hydrolyses starch by cutting","options":["internal alpha-1,4 bonds at random","only terminal glucose units","beta-1,4 bonds","only alpha-1,6 bonds"],"answer":0,"why":"It is an endo-enzyme that gives dextrins."},
      {"q":"Isomerization in HFCS production normally gives about","options":["90 percent fructose","10 percent fructose","100 percent fructose","42 percent fructose"],"answer":3,"why":"Equilibrium limits the conversion."},
      {"q":"Pectinases are used in fruit juice to","options":["add sweetness","add colour","clarify the juice and raise yield","kill microbes"],"answer":2,"why":"They break down pectin."},
      {"q":"Detergent proteases work best at","options":["pH 2","alkaline pH","pH 5 only","boiling temperature only"],"answer":1,"why":"Subtilisin is active at pH 9 to 11."},
      {"q":"Chymosin clots milk by cutting","options":["kappa-casein","beta-lactoglobulin","lactose","butterfat"],"answer":0,"why":"It cleaves the Phe105-Met106 bond."},
      {"q":"The products of biodiesel transesterification are","options":["soap and water","ethanol and glucose","fatty acids and starch","fatty acid methyl esters and glycerol"],"answer":3,"why":"Triglyceride plus 3 methanol."},
      {"q":"L-asparaginase helps treat leukaemia because tumour cells","options":["cannot make glucose","have excess asparagine synthetase","cannot make their own asparagine","lack DNA"],"answer":2,"why":"Blood asparagine is lowered."},
      {"q":"Streptokinase works by","options":["cutting fibrin directly","activating plasminogen to plasmin","inhibiting thrombin","binding calcium"],"answer":1,"why":"It forms an activator complex with plasminogen."},
      {"q":"The cardiac isoenzyme of creatine kinase is","options":["CK-MB","CK-MM","CK-BB","CK-AA"],"answer":0,"why":"CK-MB rises early after a heart attack."},
      {"q":"In a lactate dehydrogenase assay the change measured at 340 nm is that of","options":["ATP","FAD","lactate only","NADH"],"answer":3,"why":"NADH absorbs at 340 nm and NAD+ does not."},
      {"q":"The first generation glucose oxidase sensor measures","options":["a mediator only","direct electron transfer","oxygen fall or hydrogen peroxide rise","heat only"],"answer":2,"why":"It is oxygen dependent."},
      {"q":"A second generation biosensor uses","options":["oxygen as electron acceptor","an artificial mediator such as ferrocene","direct electron transfer","no enzyme"],"answer":1,"why":"The mediator carries electrons to the electrode."},
      {"q":"An amperometric biosensor measures","options":["current","pH only","mass change","light emission"],"answer":0,"why":"Current is proportional to analyte."},
      {"q":"In non-aqueous enzymology, the solvents that keep enzymes most active generally have","options":["low log P","no hydrophobicity","log P below zero","high log P"],"answer":3,"why":"They strip less essential water."},
      {"q":"The E-factor is","options":["kg product per kg waste","enzyme units per mg","kg waste per kg product","energy per mole"],"answer":2,"why":"It measures process cleanliness."},
    ],
    theory: [
      {"marks":2,"q":"What is a biosensor?","points":["bioreceptor","transducer","electrical signal"],"more":{"what":"A device that links a biological element to a signal.","where":"Glucose meters.","how":"Analyte reacts and the signal is measured.","real":"Diabetes care."}},
      {"marks":5,"q":"Describe how starch is converted to high-fructose corn syrup.","points":["liquefaction with alpha-amylase","saccharification with glucoamylase","isomerization with immobilized glucose isomerase","42 percent fructose","enrichment to 55 percent"],"more":{"what":"Three enzyme steps from starch to HFCS.","where":"Corn wet milling plants.","how":"Heat, add alpha-amylase, then glucoamylase, then glucose isomerase.","real":"Soft drink sweetener."}},
      {"marks":5,"q":"Explain the uses of proteases in detergents, leather and cheese making.","points":["subtilisin pH 9 to 11","stain removal","dehairing and bating","chymosin cuts kappa-casein","curd"],"more":{"what":"Protease applications.","where":"Industry.","how":"Enzyme cuts protein bonds.","real":"Cleaner, softer and clotted products."}},
      {"marks":5,"q":"Write short notes on asparaginase and streptokinase.","points":["asparaginase deprives leukaemia cells of asparagine","PEG form","streptokinase makes plasmin","fibrin dissolved","antigenic"],"more":{"what":"Enzymes as drugs.","where":"Hospitals.","how":"Injection or infusion.","real":"Leukaemia and heart attack."}},
      {"marks":10,"q":"Describe the generations of the glucose oxidase biosensor and the parts of a biosensor.","points":["bioreceptor","transducer","processor","display","GOx reaction","first generation oxygen or peroxide","second mediator ferrocene","third direct transfer","problems"],"more":{"what":"Enzyme-electrode sensors.","where":"Glucose meters.","how":"Enzyme oxidises glucose and electrons reach the electrode in three ways.","real":"Home diabetes monitoring."}},
      {"marks":10,"q":"Discuss enzymes in non-aqueous media, nanobiocatalysis and green chemistry.","points":["essential water layer","log P","synthesis not hydrolysis","solvent stability","reverse micelles","nanoparticles","magnetic recovery","12 principles","E-factor","regulation"],"more":{"what":"Enzymes working in organic solvents and green processes.","where":"Pharma and fine chemicals.","how":"Keep low water, use immobilized enzyme, remove the water formed.","real":"Chiral drugs with low waste."}},
    ],
  },
};
