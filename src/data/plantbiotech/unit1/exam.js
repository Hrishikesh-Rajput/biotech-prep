// Unit 1 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'pt-u1-exam',
  title: 'Exam: Unit 1',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"Totipotency was first proposed by","options":["White","Haberlandt","Murashige","Skoog"],"answer":1,"why":"Haberlandt in 1902."},
      {"q":"Ability of a mature cell to return to a dividing state is","options":["dedifferentiation","redifferentiation","determination","lysis"],"answer":0,"why":"Cells lose specialisation and divide."},
      {"q":"Skoog and Miller (1957) showed the effect of","options":["gibberellin","ethylene","light","auxin to cytokinin ratio"],"answer":3,"why":"Ratio controls roots and shoots."},
      {"q":"The usual autoclave setting for media is","options":["100 °C and 1 psi","80 °C and 5 psi","121 °C and 15 psi","160 °C and 15 psi"],"answer":2,"why":"Steam under pressure."},
      {"q":"Heat-labile additives such as GA3 are sterilised by","options":["dry heat","0.22 micrometre filtration","autoclaving","boiling"],"answer":1,"why":"They break down on heating."},
      {"q":"Air in a laminar flow cabinet is cleaned by a","options":["HEPA filter","charcoal bed","sand filter","water bath"],"answer":0,"why":"Removes particles of 0.3 micrometre or more."},
      {"q":"Which is a surface sterilant for explants?","options":["Agar","Sucrose","Kinetin","Sodium hypochlorite"],"answer":3,"why":"It kills microbes on the surface."},
      {"q":"MS medium was published in","options":["1902","1934","1962","1986"],"answer":2,"why":"Murashige and Skoog."},
      {"q":"The usual sucrose level in MS medium is","options":["3 g per litre","30 g per litre","300 g per litre","0.3 g per litre"],"answer":1,"why":"That is 3 percent."},
      {"q":"The usual pH of plant medium before autoclaving is","options":["5.7 to 5.8","3.0","7.4","9.0"],"answer":0,"why":"Slightly acidic."},
      {"q":"The usual callus-inducing auxin is","options":["BAP","GA3","ABA","2,4-D"],"answer":3,"why":"A strong synthetic auxin."},
      {"q":"A high cytokinin to auxin ratio promotes","options":["root formation","only callus","shoot formation","no growth"],"answer":2,"why":"Skoog and Miller rule."},
      {"q":"To make 100 mL of 1 mM BAP (MW 225.25) you weigh","options":["225 mg","22.5 mg","2.25 mg","22.5 g"],"answer":1,"why":"0.001 x 225.25 x 0.1 = 0.0225 g."},
      {"q":"The correct order of somatic embryo stages is","options":["globular, heart, torpedo, cotyledonary","heart, globular, torpedo, cotyledonary","torpedo, heart, globular, cotyledonary","cotyledonary, torpedo, heart, globular"],"answer":0,"why":"Embryo shape changes with time."},
      {"q":"Synthetic seeds are usually coated with","options":["agar only","cellulose","paraffin","calcium alginate"],"answer":3,"why":"Sodium alginate gels with CaCl2."},
    ],
    theory: [
      {"marks":2,"q":"Define totipotency.","points":["ability of a cell to form a whole plant","Haberlandt 1902","needs medium and hormones"],"more":{"what":"The power of one cell to give a plant.","where":"Living plant cells.","how":"Dedifferentiate, divide, redifferentiate.","real":"Cloning and propagation."}},
      {"marks":5,"q":"Describe aseptic technique and sterilisation in plant tissue culture.","points":["autoclave 121 °C 15 psi","filter 0.22 micrometre","dry heat","laminar flow HEPA","ethanol and hypochlorite for explants"],"more":{"what":"Keeping cultures free of microbes.","where":"In the lab and transfer room.","how":"Sterilise media, tools, hood and explants.","real":"Healthy cultures."}},
      {"marks":5,"q":"Write the composition of MS medium.","points":["macronutrients","micronutrients","iron EDTA","vitamins","sucrose 30 g per litre","agar","pH 5.7"],"more":{"what":"The standard medium of 1962.","where":"Most plant cultures.","how":"Salts, vitamins, sugar, gel and hormones.","real":"Routine propagation."}},
      {"marks":5,"q":"Explain the role of auxin and cytokinin in tissue culture. Prepare 100 mL of 1 mM BAP stock.","points":["auxin roots","cytokinin shoots","equal callus","Skoog and Miller","weight = M x MW x V = 22.5 mg"],"more":{"what":"Hormone control of regeneration.","where":"In the medium.","how":"Change the ratio; calculate stock by molarity.","real":"Shoot multiplication."}},
      {"marks":10,"q":"Describe the history and scope of plant tissue culture with totipotency and differentiation.","points":["Haberlandt 1902","White 1934","Skoog and Miller 1957","MS 1962","dedifferentiation","redifferentiation","micropropagation, haploids, protoplasts, transformation"],"more":{"what":"From concept to practice.","where":"Research and industry.","how":"Timeline and cell cycle diagram.","real":"Mass propagation of crops."}},
      {"marks":10,"q":"Explain callus culture, organogenesis, somatic embryogenesis and synthetic seeds.","points":["callus by auxin","direct and indirect organogenesis","embryo stages","2,4-D removal","alginate beads with CaCl2","uses"],"more":{"what":"Regeneration pathways.","where":"From explants.","how":"Hormone shifts and encapsulation.","real":"Clonal plants and seed substitutes."}},
    ],
  },
};
