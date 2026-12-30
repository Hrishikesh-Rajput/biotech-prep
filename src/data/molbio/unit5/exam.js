// Unit 5 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'mb-u5-exam',
  title: 'Exam: Unit 5',
  summary: '15 MCQs and 7 theory questions.',
  exam: {
    mcqs: [
      {"q":"The natural inducer of the lac operon is","options":["glucose","allolactose","IPTG","tryptophan"],"answer":1,"why":"It is made from lactose."},
      {"q":"The lac repressor binds the","options":["operator","terminator","ribosome","lacZ protein"],"answer":0,"why":"It hinders transcription."},
      {"q":"CAP is activated by","options":["ATP","glucose","lactose","cAMP"],"answer":3,"why":"cAMP rises when glucose is low."},
      {"q":"The trp operon is","options":["inducible by lactose","constitutive","repressible","eukaryotic"],"answer":2,"why":"Tryptophan is the corepressor."},
      {"q":"Attenuation depends on","options":["splicing","coupled transcription and translation","a nucleus","DNA methylation"],"answer":1,"why":"The ribosome position shapes the RNA."},
      {"q":"Histone acetylation usually","options":["opens chromatin","closes chromatin","cuts DNA","stops translation"],"answer":0,"why":"It favours transcription."},
      {"q":"Epigenetic changes","options":["always delete genes","occur only in bacteria","cannot be reversed","do not change the DNA sequence"],"answer":3,"why":"Marks sit on DNA or histones."},
      {"q":"The enzyme that makes siRNA is","options":["Drosha only","Taq","Dicer","ligase"],"answer":2,"why":"It cuts double-stranded RNA."},
      {"q":"The key protein in RISC is","options":["sigma","Argonaute","actin","RecA"],"answer":1,"why":"It can cut the target."},
      {"q":"PCR uses Taq polymerase because it is","options":["heat stable","proofreading","an RNA enzyme","from humans"],"answer":0,"why":"It survives 95 °C."},
      {"q":"Southern blotting detects","options":["RNA","protein","lipid","DNA"],"answer":3,"why":"Northern detects RNA."},
      {"q":"In electrophoresis DNA moves to the","options":["negative electrode","centre","positive electrode","wells"],"answer":2,"why":"DNA is negatively charged."},
      {"q":"A ddNTP lacks a","options":["base","3' OH group","phosphate","sugar"],"answer":1,"why":"So the chain cannot grow."},
      {"q":"EcoRI recognises","options":["GAATTC","GGATCC","AAGCTT","TATAAT"],"answer":0,"why":"It leaves sticky ends."},
      {"q":"The first approved recombinant DNA medicine for diabetes was","options":["penicillin","aspirin","interferon gamma","human insulin"],"answer":3,"why":"Approved in 1982."},
    ],
    theory: [
      {"marks":5,"q":"Compare Southern, northern and western blotting.","points":["target","probe","use"],"more":{"what":"Methods to find a specific molecule after separation.","where":"In research and diagnostic laboratories.","how":"Separate, transfer, probe and detect.","real":"Western blot confirms protein expression."}},
      {"marks":5,"q":"Explain Sanger sequencing.","points":["template","primer","ddNTP","separation","reading"],"more":{"what":"A chain-termination method to read DNA.","where":"In automated sequencers.","how":"Coloured terminators stop chains at each position.","real":"Confirming a patient's gene variant."}},
      {"marks":5,"q":"What is RNA interference?","points":["dsRNA","Dicer","RISC","target","uses"],"more":{"what":"Silencing of genes by small RNAs.","where":"In the cytoplasm of many eukaryotes.","how":"A guide RNA leads RISC to a matching mRNA.","real":"Patisiran medicine and pest control."}},
      {"marks":10,"q":"Explain the lac operon.","points":["genes","repressor","inducer","CAP-cAMP","four conditions"],"more":{"what":"A jointly controlled set of genes for using lactose.","where":"In E. coli.","how":"A repressor gives negative and CAP positive control.","real":"IPTG induction in protein production."}},
      {"marks":10,"q":"Describe the trp operon and attenuation.","points":["repressor and corepressor","leader","Trp codons","hairpins"],"more":{"what":"A repressible operon for tryptophan synthesis.","where":"In E. coli.","how":"Repression and early termination both respond to tryptophan.","real":"Engineering strains that overproduce tryptophan."}},
      {"marks":10,"q":"Explain the principle and steps of PCR.","points":["ingredients","denaturation","annealing","extension","2^n","applications"],"more":{"what":"A method to copy a chosen DNA region.","where":"In a thermocycler in a laboratory.","how":"Repeated temperature cycles with primers and Taq.","real":"Diagnosis and forensics."}},
      {"marks":10,"q":"Describe the steps of recombinant DNA technology.","points":["isolation","restriction","ligation","transformation","selection","expression"],"more":{"what":"Joining DNA from different sources and copying it in a host.","where":"In laboratories and bioreactors.","how":"Cut, join, deliver, select and grow.","real":"Insulin and hepatitis B vaccine."}},
    ],
  },
};
