// Unit 1 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'gx-u1-exam',
  title: 'Exam: Unit 1',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"The recognition site of EcoRI is","options":["GGATCC","GAATTC","AAGCTT","CCCGGG"],"answer":1,"why":"BamHI is GGATCC, HindIII AAGCTT, SmaI CCCGGG."},
      {"q":"Restriction enzymes used in cloning are mainly","options":["Type II","Type I","Type III","Type IV only"],"answer":0,"why":"They need only Mg2+ and cut within the site."},
      {"q":"A 6-base recognition site is expected on average once in","options":["256 bp","1024 bp","65536 bp","4096 bp"],"answer":3,"why":"4^6 = 4096."},
      {"q":"Cutting a circular plasmid at three sites gives","options":["4 fragments","2 fragments","3 fragments","6 fragments"],"answer":2,"why":"Circular DNA gives as many fragments as cuts."},
      {"q":"Which enzyme prevents self-ligation of a cut vector?","options":["DNA ligase","Alkaline phosphatase","Klenow fragment","Reverse transcriptase"],"answer":1,"why":"It removes the 5' phosphate."},
      {"q":"Terminal transferase is used to","options":["add homopolymer tails at 3' ends","cut single strands","join nicks","make cDNA"],"answer":0,"why":"It works without a template."},
      {"q":"The vector pUC19 carries","options":["tetR and kanR","only ori","lacI only","ampR and lacZ-alpha"],"answer":3,"why":"Used for blue-white screening."},
      {"q":"The vector able to carry the largest insert is a","options":["plasmid","cosmid","YAC","lambda vector"],"answer":2,"why":"It can carry up to about 1 Mb or more."},
      {"q":"Blue colonies on X-gal with pUC19 mean","options":["an insert in lacZ-alpha","no insert","no plasmid","ampicillin sensitivity"],"answer":1,"why":"LacZ-alpha is intact and makes beta-galactosidase."},
      {"q":"IPTG induces the lac promoter because it","options":["is a non-metabolised lactose analogue","is an antibiotic","is a sugar food","cuts DNA"],"answer":0,"why":"It binds the repressor."},
      {"q":"In pET vectors the T7 promoter works in","options":["DH5-alpha","any host","yeast only","BL21(DE3)"],"answer":3,"why":"DE3 carries the T7 RNA polymerase gene."},
      {"q":"A His-tag is purified on","options":["glutathione resin","amylose resin","nickel resin","protein A"],"answer":2,"why":"Eluted with imidazole."},
      {"q":"Chemical competence of E. coli is made with","options":["NaCl","ice-cold CaCl2","SDS","ethanol"],"answer":1,"why":"Followed by heat shock at 42 °C."},
      {"q":"The gene gun is mainly used for","options":["plant cells","bacteria","blood","viruses"],"answer":0,"why":"It fires coated gold or tungsten particles."},
      {"q":"If 200 colonies grow from 0.01 microgram of DNA, efficiency is","options":["2 x 10^3 per microgram","2 x 10^5 per microgram","2 per microgram","2 x 10^4 per microgram"],"answer":3,"why":"200 / 0.01 = 20000 transformants per microgram."},
    ],
    theory: [
      {"marks":2,"q":"Define a palindromic sequence with an example.","points":["reads same 5' to 3' on both strands","GAATTC","recognition site"],"more":{"what":"Sequence identical on both strands in the 5' to 3' direction.","where":"Restriction sites.","how":"Complementary strand read the other way gives the same sequence.","real":"EcoRI site."}},
      {"marks":5,"q":"Differentiate sticky and blunt ends.","points":["staggered versus straight cut","overhangs","EcoRI","SmaI","ligation efficiency"],"more":{"what":"Types of ends made by restriction cuts.","where":"Cloning.","how":"Staggered cut leaves overhangs; straight cut leaves none.","real":"Choosing ligation strategy."}},
      {"marks":5,"q":"Describe the role of DNA ligase, alkaline phosphatase and polynucleotide kinase in cloning.","points":["ligase seals phosphodiester","phosphatase blocks self-ligation","kinase adds phosphate","cofactors"],"more":{"what":"Enzymes that modify ends.","where":"Cloning and labelling.","how":"Join, protect and label.","real":"Recombinant plasmids."}},
      {"marks":5,"q":"Explain blue-white screening using pUC19.","points":["lacZ-alpha","MCS","X-gal and IPTG","blue no insert","white insert"],"more":{"what":"Colour test for recombinants.","where":"On agar plates.","how":"Insert disrupts lacZ-alpha.","real":"Fast screening."}},
      {"marks":10,"q":"Describe the types of restriction enzymes and their properties.","points":["type I","type II","type III","cofactors","cutting sites","sticky","blunt","isoschizomers","nomenclature","uses"],"more":{"what":"Classification of restriction enzymes.","where":"Bacteria; used in labs.","how":"Different cofactors and cutting positions.","real":"Cloning and RFLP."}},
      {"marks":10,"q":"Compare cloning vectors: plasmid, lambda, cosmid, BAC and YAC.","points":["plasmid","phage","cos sites","F plasmid","CEN TEL ARS","capacity","examples","uses"],"more":{"what":"Vectors for different insert sizes.","where":"Libraries and cloning.","how":"Capacity grows from plasmid to YAC.","real":"Genome projects."}},
    ],
  },
};
