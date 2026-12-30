// Unit 1 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'mc-u1-exam',
  title: 'Exam: Unit 1',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"Who first observed bacteria with simple microscopes?","options":["Koch","Leeuwenhoek","Pasteur","Fleming"],"answer":1,"why":"He called them animalcules."},
      {"q":"Swan-neck flasks were used by","options":["Pasteur","Jenner","Gram","Lister"],"answer":0,"why":"They argued against spontaneous generation."},
      {"q":"Koch identified the cause of","options":["smallpox","influenza","AIDS","tuberculosis"],"answer":3,"why":"Reported in 1882."},
      {"q":"Penicillin was observed by","options":["Waksman","Domagk","Fleming","Ehrlich"],"answer":2,"why":"In 1928."},
      {"q":"Which is a limit of Koch's postulates?","options":["Microbes are too large","Some pathogens cannot be cultured","Stains do not work","Hosts have no cells"],"answer":1,"why":"Viruses need living cells."},
      {"q":"The three domains are based largely on","options":["rRNA sequences","colour","size","habitat"],"answer":0,"why":"Woese's approach."},
      {"q":"Archaea lack","options":["ribosomes","membranes","DNA","peptidoglycan"],"answer":3,"why":"Their walls differ."},
      {"q":"The resolution limit of a light microscope is about","options":["2 nanometres","20 micrometres","0.2 micrometres","2 millimetres"],"answer":2,"why":"Set by the wavelength."},
      {"q":"Which microscope shows surface detail?","options":["Bright field","Scanning electron","Phase contrast","Dark field"],"answer":1,"why":"SEM scans surfaces."},
      {"q":"The mordant in Gram staining is","options":["iodine","safranin","alcohol","crystal violet"],"answer":0,"why":"It forms a complex with the dye."},
      {"q":"Gram-negative cells finally appear","options":["purple","green","black","pink"],"answer":3,"why":"They take up safranin."},
      {"q":"The stain for Mycobacterium is","options":["simple stain","capsule stain","acid-fast stain","spore stain"],"answer":2,"why":"Ziehl-Neelsen."},
      {"q":"Bacterial ribosomes are","options":["80S","70S","60S","90S"],"answer":1,"why":"Made of 30S and 50S."},
      {"q":"Penicillin targets the","options":["cell wall","nucleus","mitochondria","capsule"],"answer":0,"why":"It blocks cross-linking."},
      {"q":"Endospores are mainly for","options":["reproduction","movement","feeding","survival"],"answer":3,"why":"One cell forms one spore."},
    ],
    theory: [
      {"marks":2,"q":"Define resolution.","points":["smallest separable distance"],"more":{"what":"The smallest distance at which two points look separate.","where":"A property of the microscope.","how":"Improved by shorter wavelength and higher aperture.","real":"Choosing oil immersion for bacteria."}},
      {"marks":5,"q":"State Koch's postulates.","points":["present","isolated","reproduces disease","re-isolated","limitations"],"more":{"what":"Conditions for linking a microbe to a disease.","where":"In disease investigation.","how":"Find, grow, infect and recover.","real":"Confirming the cause of outbreaks."}},
      {"marks":5,"q":"Compare light and electron microscopes.","points":["source","lenses","resolution","specimen","uses"],"more":{"what":"Two kinds of magnifying instruments.","where":"Teaching and research labs.","how":"One uses light and glass lenses, the other electrons and magnets.","real":"Imaging viruses needs electron microscopes."}},
      {"marks":10,"q":"Explain Gram staining and its principle.","points":["four reagents","wall structure","results","errors"],"more":{"what":"A differential stain dividing bacteria into two groups.","where":"On a fixed smear.","how":"Thick walls keep the dye complex, thin walls lose it.","real":"First guide to antibiotic choice."}},
      {"marks":10,"q":"Describe the structure of a bacterial cell.","points":["capsule","wall","membrane","nucleoid","ribosomes","flagella","spores"],"more":{"what":"A prokaryotic cell with several parts.","where":"In all bacteria, with some optional parts.","how":"Each structure has a protective, metabolic or movement role.","real":"Drug and vaccine targets."}},
      {"marks":10,"q":"Trace the history of microbiology.","points":["Leeuwenhoek","Jenner","Pasteur","Koch","Fleming"],"more":{"what":"The growth of knowledge about microbes.","where":"Mostly Europe in this period.","how":"Better lenses and culture methods led discoveries.","real":"Vaccines and antibiotics."}},
    ],
  },
};
