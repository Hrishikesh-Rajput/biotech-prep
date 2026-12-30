// Unit 1 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'mb-u1-exam',
  title: 'Exam: Unit 1',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"The term \"molecular biology\" was used in 1938 by","options":["Gregor Mendel","Warren Weaver","Robert Hooke","Louis Pasteur"],"answer":1,"why":"Weaver used it while funding such research."},
      {"q":"Griffith's experiment showed","options":["transformation","semi-conservative replication","splicing","the genetic code"],"answer":0,"why":"Harmless bacteria gained virulence."},
      {"q":"Avery and colleagues found that transformation is stopped by","options":["protease","RNase","lipase","DNase"],"answer":3,"why":"So the transforming substance is DNA."},
      {"q":"Hershey and Chase labelled phage DNA with","options":["sulphur-35","nitrogen-15","phosphorus-32","carbon-14"],"answer":2,"why":"DNA has phosphorus and no sulphur."},
      {"q":"If a DNA has 20% adenine, its guanine content is","options":["20%","30%","40%","80%"],"answer":1,"why":"A = T = 20, so G = C = 30."},
      {"q":"A G-C base pair has","options":["three hydrogen bonds","two hydrogen bonds","one hydrogen bond","a covalent bond"],"answer":0,"why":"This makes G-C rich DNA more stable."},
      {"q":"The left-handed form of DNA is","options":["A-DNA","B-DNA","C-DNA","Z-DNA"],"answer":3,"why":"A and B are right-handed."},
      {"q":"The sugar in RNA is","options":["deoxyribose","glucose","ribose","fructose"],"answer":2,"why":"It has a 2' hydroxyl."},
      {"q":"The most abundant cellular RNA is","options":["mRNA","rRNA","tRNA","miRNA"],"answer":1,"why":"Ribosomes are very numerous."},
      {"q":"A catalytic RNA is called a","options":["ribozyme","zymogen","ribosome","coenzyme"],"answer":0,"why":"Cech and Altman showed RNA can catalyse."},
      {"q":"Melting temperature is when","options":["all DNA is degraded","the backbone breaks","DNA crystallises","half the DNA is single-stranded"],"answer":3,"why":"It is the midpoint of the transition."},
      {"q":"The rise in UV absorbance on melting is","options":["fluorescence","hypochromicity","hyperchromicity","chirality"],"answer":2,"why":"Unstacked bases absorb more."},
      {"q":"A nucleosome core has","options":["a single histone","a histone octamer","only H1","no protein"],"answer":1,"why":"Two each of H2A, H2B, H3, H4."},
      {"q":"Bacterial genomes are usually","options":["one circular chromosome","many linear chromosomes","made of RNA","inside a nucleus"],"answer":0,"why":"Plasmids may be extra."},
      {"q":"About what share of human DNA codes for protein?","options":["50 percent","90 percent","100 percent","1 to 2 percent"],"answer":3,"why":"Most is non-coding."},
    ],
    theory: [
      {"marks":2,"q":"State Chargaff's rule.","points":["A equals T","G equals C"],"more":{"what":"In double-stranded DNA, purines equal pyrimidines.","where":"It applies to double-stranded DNA.","how":"It follows from A-T and G-C pairing.","real":"Used to work out base composition."}},
      {"marks":5,"q":"Write a note on the types of RNA.","points":["mRNA","tRNA","rRNA","small RNAs"],"more":{"what":"Single-stranded nucleic acids with different jobs.","where":"Made in the nucleus of eukaryotes; act mostly in cytoplasm and nucleus.","how":"They fold and pair to carry codes, adapt, catalyse or regulate.","real":"mRNA vaccines and siRNA drugs."}},
      {"marks":5,"q":"What is DNA melting temperature? What affects it?","points":["definition","G-C content","length","salt","solvents"],"more":{"what":"The temperature at which half the duplex has separated.","where":"Measured in solution and used in PCR.","how":"Heat breaks bonds; G-C, length and salt raise stability.","real":"Choosing annealing temperature for primers."}},
      {"marks":10,"q":"Describe the experiments proving that DNA is the genetic material.","points":["Griffith transformation","Avery and enzymes","Hershey-Chase labels","conclusion"],"more":{"what":"Three experiments showing genes are made of DNA.","where":"In pneumococcus and T2 phage infecting E. coli.","how":"Transformation, then enzyme destruction, then radioactive labelling.","real":"Transformation is used to put genes into bacteria."}},
      {"marks":10,"q":"Explain the Watson and Crick model of DNA.","points":["antiparallel strands","base pairing","backbone and grooves","B form dimensions"],"more":{"what":"A right-handed double helix of two complementary strands.","where":"In the nucleus, mitochondria, chloroplasts and bacterial nucleoid.","how":"Bases pair inside while sugar and phosphate form the outside.","real":"Primer design and DNA profiling depend on pairing rules."}},
      {"marks":10,"q":"Compare prokaryotic and eukaryotic genome organization.","points":["size","chromosome shape","histones","introns","plasmids","repeats"],"more":{"what":"The arrangement and packing of all genetic material.","where":"Nucleoid in bacteria; nucleus and organelles in eukaryotes.","how":"Supercoiling in bacteria; nucleosomes and higher folding in eukaryotes.","real":"Plasmid vectors and STR profiling."}},
    ],
  },
};
