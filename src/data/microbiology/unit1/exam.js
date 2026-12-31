// Unit 1 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'mb-u1-exam',
  title: 'Exam: Unit 1',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"The word biotechnology was first used in 1919 by","options":["Louis Pasteur","Karl Ereky","Robert Koch","Alexander Fleming"],"answer":1,"why":"Ereky was a Hungarian engineer."},
      {"q":"Who showed that a cell-free yeast extract can ferment sugar?","options":["Eduard Buchner","Louis Pasteur","Joseph Lister","Julius Petri"],"answer":0,"why":"Buchner, 1897."},
      {"q":"The organism used for industrial citric acid is","options":["Saccharomyces cerevisiae","Streptomyces griseus","Bacillus subtilis","Aspergillus niger"],"answer":3,"why":"A mould."},
      {"q":"Most natural antibiotics come from","options":["yeasts","algae","actinomycetes","viruses"],"answer":2,"why":"Mainly Streptomyces."},
      {"q":"Plates suitable for counting colonies have","options":["3 to 30 colonies","30 to 300 colonies","300 to 3000 colonies","exactly 1000 colonies"],"answer":1,"why":"Too few is unreliable, too many overlap."},
      {"q":"With 150 colonies from 0.1 mL of the 10 to the minus 4 dilution, CFU per mL is","options":["1.5 x 10 to the 7","1.5 x 10 to the 5","1.5 x 10 to the 4","1.5 x 10 to the 3"],"answer":0,"why":"150 / (0.1 x 0.0001)."},
      {"q":"A clear zone around a colony on starch agar after adding iodine shows","options":["protease activity","lipase activity","cellulase activity","amylase activity"],"answer":3,"why":"Starch is hydrolysed, so no blue colour forms."},
      {"q":"Auxanography is used to detect","options":["antibiotic zones only","spore size","growth factor requirements","cell wall thickness"],"answer":2,"why":"It finds vitamins or amino acids that are needed or made."},
      {"q":"A mutant that cannot make an essential nutrient is a","options":["prototroph","auxotroph","protoplast","lysogen"],"answer":1,"why":"It needs the nutrient in the medium."},
      {"q":"AEC is used to select","options":["lysine-overproducing analogue-resistant mutants","penicillin producers","thermophiles","spore formers"],"answer":0,"why":"It mimics lysine as a false feedback inhibitor."},
      {"q":"Covering a slant with sterile liquid paraffin is called","options":["lyophilization","cryopreservation","soil culture","mineral oil preservation"],"answer":3,"why":"It reduces drying and oxygen."},
      {"q":"Lyophilization removes water by","options":["boiling","filtration","sublimation under vacuum","centrifugation"],"answer":2,"why":"Ice goes directly to vapour."},
      {"q":"Cryopreserved cultures are stored in liquid nitrogen at","options":["minus 20 degrees C","minus 196 degrees C","4 degrees C","37 degrees C"],"answer":1,"why":"Metabolism stops."},
      {"q":"Inoculum is best taken from the","options":["log phase","lag phase","death phase","stationary phase after 1 week"],"answer":0,"why":"Cells are actively dividing."},
      {"q":"Fungal inocula are usually made from","options":["dried yeast","protoplasts","plasmids","spores"],"answer":3,"why":"Spores are washed off with Tween 80."},
    ],
    theory: [
      {"marks":2,"q":"List four desirable traits of an industrial microorganism.","points":["safe or GRAS","fast growth","high yield","cheap medium","genetic stability","easy recovery"],"more":{"what":"A good production strain.","where":"Fermentation industry.","how":"Selected by screening and improved.","real":"Citric acid by Aspergillus niger."}},
      {"marks":5,"q":"Describe the scope and branches of microbial biotechnology with examples.","points":["industrial products","health","agriculture","environment","food","energy","research tools","branches overlap","examples"],"more":{"what":"Scope means the areas of use.","where":"Industry, hospitals, farms, plants.","how":"Microbes make or do the job.","real":"Penicillin, biofertilizer, biogas, curd."}},
      {"marks":5,"q":"Describe isolation of a pure culture from soil.","points":["sampling","enrichment","serial dilution","streak plate","spread plate","pour plate","pick single colony","CFU per mL"],"more":{"what":"Getting one kind of microbe.","where":"Soil sampling in laboratory.","how":"Dilute and plate on agar.","real":"Streptomyces from soil."}},
      {"marks":5,"q":"Explain primary and secondary screening of industrial microbes.","points":["crowded plate","auxanography","enzyme zones","hydrolysis ratio","secondary qualitative","dereplication","secondary quantitative titre","pilot trial"],"more":{"what":"Picking best producers.","where":"Antibiotic and enzyme labs.","how":"Funnel from many to few strains.","real":"Amylase on starch agar."}},
      {"marks":10,"q":"Explain the methods of strain improvement.","points":["mutation with UV or NTG","screening","auxotrophs and replica plating","analogue resistance with AEC","protoplast fusion with PEG","recombinant DNA","comparison","examples"],"more":{"what":"Changing genes for higher yield.","where":"Industrial strain labs.","how":"Mutate, screen, select, fuse or clone.","real":"Penicillin, lysine, insulin."}},
      {"marks":10,"q":"Describe the methods of preservation of cultures and culture collections.","points":["slant","mineral oil","soil","lyophilization with skim milk","cryopreservation with glycerol","storage times","ATCC","MTCC","NCIM","Budapest Treaty"],"more":{"what":"Keeping strains alive and stable.","where":"Culture collections and industry.","how":"Lower metabolism by cold, dryness, no oxygen.","real":"Master stock in liquid nitrogen."}},
    ],
  },
};
