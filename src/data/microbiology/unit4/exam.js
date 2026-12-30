// Unit 4 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'mc-u4-exam',
  title: 'Exam: Unit 4',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"In aerobic respiration the final electron acceptor is","options":["oxygen","nitrate","pyruvate","sulphate"],"answer":0,"why":"It forms water."},
      {"q":"Bacterial electron transport is located in the","options":["mitochondria","nucleus","cell wall","cell membrane"],"answer":3,"why":"Bacteria lack mitochondria."},
      {"q":"Chemiosmosis was proposed by","options":["Krebs","Pasteur","Mitchell","Buchner"],"answer":2,"why":"In 1961."},
      {"q":"The net ATP of fermentation per glucose is usually","options":["38","2","36","0"],"answer":1,"why":"From glycolysis."},
      {"q":"Yeast fermentation gives","options":["ethanol and CO2","lactic acid only","methane","butanol only"],"answer":0,"why":"Used in brewing."},
      {"q":"The main purpose of fermentation for the cell is to","options":["make oxygen","fix nitrogen","copy DNA","regenerate NAD+"],"answer":3,"why":"So glycolysis continues."},
      {"q":"The enzyme of nitrogen fixation is","options":["nitrate reductase","urease","nitrogenase","catalase"],"answer":2,"why":"It is oxygen sensitive."},
      {"q":"The oxygen-binding protein in root nodules is","options":["myoglobin","leghaemoglobin","catalase","ferredoxin"],"answer":1,"why":"Gives a pink colour."},
      {"q":"Conjugation was discovered by","options":["Lederberg and Tatum","Zinder and Lederberg","Griffith","Watson and Crick"],"answer":0,"why":"In 1946."},
      {"q":"Gene transfer by a phage is","options":["transformation","conjugation","translation","transduction"],"answer":3,"why":"No cell contact needed."},
      {"q":"Uptake of naked DNA is","options":["transduction","conjugation","transformation","transcription"],"answer":2,"why":"DNase stops it."},
      {"q":"Penicillin inhibits","options":["protein synthesis","cell wall synthesis","DNA synthesis","membrane pumps"],"answer":1,"why":"It blocks cross-linking."},
      {"q":"MIC is the","options":["lowest concentration stopping visible growth","highest safe dose","time to kill","number of cells"],"answer":0,"why":"Minimum inhibitory concentration."},
      {"q":"Beta-lactamase","options":["makes penicillin","copies DNA","builds walls","destroys penicillin"],"answer":3,"why":"It opens the ring."},
      {"q":"MRSA is resistant through","options":["loss of ribosomes","thicker capsule only","an altered penicillin-binding protein","no DNA"],"answer":2,"why":"PBP2a, coded by mecA."},
    ],
    theory: [
      {"marks":2,"q":"Define bactericidal and bacteriostatic.","points":["kills","inhibits"],"more":{"what":"One kills bacteria, the other stops growth.","where":"Describes drug action.","how":"Depends on drug and dose.","real":"Choosing therapy."}},
      {"marks":5,"q":"Compare respiration and fermentation.","points":["acceptor","ATP","oxygen","products"],"more":{"what":"Two ways of getting energy.","where":"In microbial cells.","how":"One uses a chain, the other an organic acceptor.","real":"Brewing and wastewater."}},
      {"marks":5,"q":"Classify antimicrobials by mode of action.","points":["wall","membrane","protein","nucleic acid","folate"],"more":{"what":"Grouping drugs by target.","where":"Act on microbial cells.","how":"Each blocks an essential process.","real":"Choosing combinations."}},
      {"marks":10,"q":"Explain bacterial gene transfer.","points":["conjugation","transformation","transduction","differences"],"more":{"what":"Horizontal movement of genes.","where":"Between bacteria.","how":"By contact, free DNA or phage.","real":"Cloning and spread of resistance."}},
      {"marks":10,"q":"Describe biological nitrogen fixation.","points":["organisms","nitrogenase","nodule formation","oxygen protection"],"more":{"what":"Reduction of nitrogen gas to ammonia.","where":"Soil, water and root nodules.","how":"Nitrogenase uses ATP and electrons.","real":"Biofertilisers."}},
      {"marks":10,"q":"Explain the mechanisms of antibiotic resistance.","points":["enzymes","target change","efflux","uptake","spread"],"more":{"what":"Survival of microbes despite drugs.","where":"Hospitals, farms and nature.","how":"Mutation or gene transfer then selection.","real":"Stewardship programmes."}},
    ],
  },
};
