// Unit 4 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'ge-u4-exam',
  title: 'Exam: Unit 4',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"An Hfr strain differs from F plus because in Hfr the F factor is","options":["integrated into the chromosome","lost","on a phage","inside the pilus"],"answer":0,"why":"It transfers chromosomal genes."},
      {"q":"In Hfr x F minus mating the recipient seldom becomes Hfr because","options":["F is destroyed","the recipient has no ribosomes","F cannot recombine","the F genes enter last and the bridge breaks"],"answer":3,"why":"Transfer is time-dependent."},
      {"q":"In interrupted mating gene distance is measured in","options":["centimorgans","kilobases only","minutes","percent recombinants"],"answer":2,"why":"Time of first entry gives position."},
      {"q":"An F prime cell carries","options":["a prophage","host genes on the F factor","an IS element only","no oriT"],"answer":1,"why":"Gives a partial diploid."},
      {"q":"Lambda dgal is produced by","options":["imprecise excision of the prophage","headful packaging","plasmid integration","DNase action"],"answer":0,"why":"Specialized transduction."},
      {"q":"The lac operon is normally","options":["ON until lactose is present","ON always","OFF even with allolactose","OFF until an inducer is present"],"answer":3,"why":"It is inducible."},
      {"q":"Maximum expression of the lac operon occurs when","options":["both sugars are present","neither sugar is present","lactose is present and glucose is absent","glucose only is present"],"answer":2,"why":"Repressor off and cAMP-CAP bound."},
      {"q":"In the trp operon, tryptophan acts as a","options":["inducer","co-repressor","activator","promoter"],"answer":1,"why":"It activates the TrpR aporepressor."},
      {"q":"In attenuation, high tryptophan leads to formation of the","options":["3-4 terminator hairpin","2-3 antiterminator","1-2 pause hairpin only","no hairpin"],"answer":0,"why":"Transcription stops early."},
      {"q":"If p = 0.7, the frequency of heterozygotes under Hardy-Weinberg is","options":["0.49","0.21","0.09","0.42"],"answer":3,"why":"2pq = 2 x 0.7 x 0.3."},
      {"q":"A recessive disease affecting 1 in 10000 people has carrier frequency about","options":["0.01","0.0001","0.0198","0.5"],"answer":2,"why":"q = 0.01 and 2pq = 2 x 0.99 x 0.01."},
      {"q":"The chi-square test for Hardy-Weinberg at a two-allele locus has","options":["2 degrees of freedom","1 degree of freedom","3 degrees of freedom","no degrees of freedom"],"answer":1,"why":"3 classes minus 2 alleles."},
      {"q":"Which is NOT an assumption of Hardy-Weinberg equilibrium?","options":["natural selection acts","large population","random mating","no migration"],"answer":0,"why":"Selection must be absent."},
      {"q":"The random loss of alleles in a small population is","options":["gene flow","mutation pressure","natural selection","genetic drift"],"answer":3,"why":"Sampling error."},
      {"q":"The inbreeding coefficient F of the child of first cousins is","options":["1/4","1/8","1/16","1/2"],"answer":2,"why":"Two paths, each (1/2) to the power 5."},
    ],
    theory: [
      {"marks":2,"q":"Define an operon and name the parts of the lac operon.","points":["operon is genes transcribed together from one promoter","lacI regulator","CAP site","promoter","operator","lacZ lacY lacA"],"more":{"what":"A cluster of co-regulated genes.","where":"In bacteria.","how":"One polycistronic mRNA under common control.","real":"Lactose use in E. coli."}},
      {"marks":5,"q":"Differentiate generalized and specialized transduction.","points":["generalized any gene by headful packaging error","P1 and P22","lytic","specialized only gal or bio by imprecise lambda excision","lysogenic","hybrid DNA"],"more":{"what":"Phage-mediated gene transfer.","where":"In bacteria.","how":"Phage heads carry host DNA.","real":"Gene mapping and spread of toxin genes."}},
      {"marks":5,"q":"Explain the interrupted mating experiment and how it maps genes.","points":["Hfr x F minus","blender at timed intervals","selective plates","time of first entry","map in minutes","circular map of 100 minutes","worked example of entry times"],"more":{"what":"A time-based mapping method.","where":"E. coli conjugation.","how":"Order and time of marker entry give distance.","real":"Mapping of bacterial genes."}},
      {"marks":5,"q":"A recessive disease occurs in 1 in 2500 births. Find the carrier frequency and the risk that two random people have an affected child.","points":["q squared 0.0004","q 0.02","p 0.98","carriers 2pq 0.0392","both carriers 0.00154","child risk one quarter gives 0.000384"],"more":{"what":"Hardy-Weinberg calculation.","where":"Genetic counselling.","how":"Take the square root then apply 2pq.","real":"Cystic fibrosis risk."}},
      {"marks":10,"q":"Describe the regulation of the lac operon in all four conditions of lactose and glucose.","points":["lacI repressor","no lactose with glucose OFF","lactose with glucose low catabolite repression","lactose without glucose high with cAMP-CAP","no lactose and no glucose OFF","allolactose","diauxic growth","cis and trans mutants"],"more":{"what":"Inducible operon with two controls.","where":"In E. coli.","how":"Repressor gives negative control and cAMP-CAP gives positive control.","real":"IPTG expression systems and blue-white screening."}},
      {"marks":10,"q":"Derive the Hardy-Weinberg law, state its assumptions and describe the forces that disturb it.","points":["p plus q equals 1","random union gives p squared, 2pq, q squared","allele frequency constant","assumptions","selection","drift bottleneck and founder","migration delta q equals m(qm minus q)","mutation","inbreeding F"],"more":{"what":"Baseline of population genetics.","where":"In sexually reproducing populations.","how":"Random union of gametes gives fixed ratios in one generation.","real":"Carrier frequency and conservation genetics."}},
    ],
  },
};
