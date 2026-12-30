// Unit 4 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'mb-u4-exam',
  title: 'Exam: Unit 4',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"The number of codons that specify amino acids is","options":["61","64","20","3"],"answer":0,"why":"Three are stop codons."},
      {"q":"Which is a stop codon?","options":["AUG","UGG","UUU","UGA"],"answer":3,"why":"UGG is tryptophan."},
      {"q":"\"Degenerate\" code means","options":["one codon has several meanings","codons overlap","one amino acid has several codons","the code breaks down"],"answer":2,"why":"It reduces mutation effects."},
      {"q":"Wobble occurs at the codon's","options":["first position","third position","second position","all positions"],"answer":1,"why":"Pairing is looser there."},
      {"q":"The first codon deciphered was","options":["UUU","AUG","UAA","GGG"],"answer":0,"why":"It gives phenylalanine."},
      {"q":"The 3' end of tRNA ends in","options":["AAA","GGU","UAG","CCA"],"answer":3,"why":"The amino acid joins there."},
      {"q":"Charging is done by","options":["peptidyl transferase","release factor","aminoacyl-tRNA synthetase","helicase"],"answer":2,"why":"It uses ATP."},
      {"q":"The bacterial ribosome is","options":["80S","70S","60S","40S"],"answer":1,"why":"30S and 50S."},
      {"q":"Peptide bonds are made by","options":["rRNA","a DNA enzyme","mRNA","tRNA synthetase"],"answer":0,"why":"The ribosome is a ribozyme."},
      {"q":"Bacterial ribosomes are positioned by the","options":["TATA box","poly-A tail","cap","Shine-Dalgarno sequence"],"answer":3,"why":"It pairs with 16S rRNA."},
      {"q":"Proteins are synthesised from","options":["C to N","5' to 3'","N to C","both ends"],"answer":2,"why":"The amino end comes first."},
      {"q":"Proteins tagged for the proteasome carry","options":["insulin","ubiquitin","cyclic AMP","methionine only"],"answer":1,"why":"It is a small protein tag."},
      {"q":"Kinases add","options":["phosphate","sugar","lipid","ubiquitin"],"answer":0,"why":"Phosphatases remove it."},
      {"q":"Tetracycline blocks","options":["peptidyl transferase","transcription","DNA replication","tRNA entry to the A site"],"answer":3,"why":"It binds the 30S subunit."},
      {"q":"Which acts on the 50S subunit?","options":["Streptomycin","Tetracycline","Chloramphenicol","Rifampicin"],"answer":2,"why":"It blocks bond formation."},
    ],
    theory: [
      {"marks":5,"q":"What is the wobble hypothesis?","points":["Crick 1966","third position","G-U and inosine","fewer tRNAs"],"more":{"what":"Flexible pairing at the third codon position.","where":"Between codon and anticodon.","how":"Non-standard pairs are allowed there.","real":"Explains codon usage in gene design."}},
      {"marks":5,"q":"Write a note on chaperones and proteasomes.","points":["folding help","heat shock proteins","ubiquitin tag","degradation"],"more":{"what":"Systems that fold good proteins and remove bad ones.","where":"Cytosol, ER and nucleus.","how":"Chaperones use ATP; proteasomes cut tagged proteins.","real":"Bortezomib treats myeloma."}},
      {"marks":5,"q":"How do antibiotics inhibit protein synthesis?","points":["30S drugs","50S drugs","steps","selectivity"],"more":{"what":"Drugs that disturb ribosome function.","where":"Mainly on bacterial 70S ribosomes.","how":"Each blocks a particular step.","real":"Infection treatment and selection markers."}},
      {"marks":10,"q":"Explain the properties of the genetic code.","points":["triplet","degenerate","unambiguous","non-overlapping","nearly universal","start and stop","wobble"],"more":{"what":"Rules that convert base triplets into amino acids.","where":"Used on mRNA by ribosomes.","how":"Each codon is read in order from a fixed start.","real":"Codon optimisation of genes."}},
      {"marks":10,"q":"Describe the mechanism of translation.","points":["charging","initiation","elongation","translocation","termination"],"more":{"what":"Making a protein from an mRNA.","where":"On ribosomes in cytoplasm, rough ER and organelles.","how":"The ribosome matches codons with tRNA and joins amino acids.","real":"Producing insulin and antibodies."}},
      {"marks":10,"q":"Describe post-translational modifications.","points":["phosphorylation","glycosylation","cleavage","disulphide","ubiquitination"],"more":{"what":"Chemical changes to a finished or growing protein.","where":"Cytosol, ER and Golgi.","how":"Enzymes add groups or cut the chain.","real":"Choosing host cells for antibody drugs."}},
    ],
  },
};
