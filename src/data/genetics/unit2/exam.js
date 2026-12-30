// Unit 2 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'ge-u2-exam',
  title: 'Exam: Unit 2',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"A nucleosome core contains DNA wound round","options":["histone H1 only","four H3 proteins","an octamer of H2A, H2B, H3 and H4","a protein scaffold"],"answer":2,"why":"Two copies of each core histone."},
      {"q":"The linker histone that helps form the 30 nm fibre is","options":["H2A","H1","H3","H4"],"answer":1,"why":"H1 binds linker DNA."},
      {"q":"Heterochromatin is","options":["tightly packed, dark and gene-poor","loose and gene-rich","always transcribed","found only in prokaryotes"],"answer":0,"why":"Examples: centromeres, telomeres, inactive X."},
      {"q":"A chromosome with the centromere near one end and very short p arm is","options":["metacentric","submetacentric","telocentric","acrocentric"],"answer":3,"why":"Human 13, 14, 15, 21, 22 and Y."},
      {"q":"Colchicine is used in karyotyping because it","options":["stains the chromosomes","swells the cells","blocks the spindle so cells stop at metaphase","cuts DNA"],"answer":2,"why":"Chromosomes are most condensed at metaphase."},
      {"q":"In a test cross, 40 recombinants out of 400 progeny give a map distance of","options":["40 cM","10 cM","4 cM","90 cM"],"answer":1,"why":"40/400 x 100 = 10."},
      {"q":"The maximum recombination frequency between two genes is","options":["50 percent","100 percent","25 percent","75 percent"],"answer":0,"why":"A crossover involves only two of four chromatids."},
      {"q":"In a three-point cross the double crossovers are","options":["the commonest classes","equal to parentals","absent always","the rarest classes"],"answer":3,"why":"Both regions have a crossover."},
      {"q":"Interference is calculated as","options":["observed DCO / expected DCO","RF x total","1 - coefficient of coincidence","d1 + d2"],"answer":2,"why":"CoC = observed / expected."},
      {"q":"Crossing over occurs between","options":["sister chromatids in metaphase","non-sister chromatids of homologues in prophase I","different chromosomes in anaphase","DNA strands in S phase"],"answer":1,"why":"Chiasmata mark the sites."},
      {"q":"The sex-determining gene on the human Y chromosome is","options":["SRY","XIST","SOX2","MSL"],"answer":0,"why":"It starts the testis pathway."},
      {"q":"The number of Barr bodies in a 47,XXY cell is","options":["0","2","3","1"],"answer":3,"why":"X chromosomes minus one."},
      {"q":"A colour-blind woman marries a normal man. Their sons will be","options":["all normal","half colour-blind","all colour-blind","one quarter colour-blind"],"answer":2,"why":"Sons get the X from the mother."},
      {"q":"Human mitochondrial DNA is inherited","options":["only from the father","only from the mother","equally from both","from grandparents only"],"answer":1,"why":"Sperm mitochondria are destroyed."},
      {"q":"In snail coiling (Lymnaea) the phenotype of the offspring depends on","options":["the genotype of the mother","its own genotype only","the genotype of the father","temperature"],"answer":0,"why":"It is a maternal effect."},
    ],
    theory: [
      {"marks":2,"q":"What is a nucleosome? Name its parts.","points":["histone octamer","H2A H2B H3 H4 two each","146 bp DNA","1.65 turns","linker DNA","H1"],"more":{"what":"Basic unit of chromatin.","where":"In every eukaryotic nucleus.","how":"DNA wraps around the octamer.","real":"Packing of metre-long DNA."}},
      {"marks":5,"q":"Describe the levels of DNA packaging in a chromosome.","points":["double helix 2 nm","nucleosome 11 nm","30 nm fibre","loops","coiled chromatin","metaphase chromosome","10,000-fold"],"more":{"what":"Stepwise compaction of DNA.","where":"Nucleus of eukaryotes.","how":"Histones, H1 and a scaffold fold DNA.","real":"Gene control and cell division."}},
      {"marks":5,"q":"Explain crossing over and the chiasma.","points":["prophase I","synapsis","non-sister chromatids","Spo11 breaks","chiasma at diplotene","2 parental 2 recombinant chromatids"],"more":{"what":"Exchange of chromosome segments.","where":"Meiosis, pachytene.","how":"Break and rejoin of non-sister chromatids.","real":"Variation and gene maps."}},
      {"marks":5,"q":"Explain dosage compensation in mammals.","points":["Lyon hypothesis","random inactivation","Xist RNA","Barr body","Barr = X - 1","mosaic","calico cat"],"more":{"what":"Equalising X gene activity.","where":"Female mammals.","how":"One X silenced early in development.","real":"Calico cats and diagnosis."}},
      {"marks":10,"q":"In a three-point test cross the progeny are: abc 420, +++ 413, a++ 50, +bc 47, ab+ 34, ++c 33, a+c 2, +b+ 1. Find the gene order, distances, CoC and interference.","points":["parentals","double crossovers","order a-b-c","a-b 10 cM","b-c 7 cM","expected DCO 7","CoC 0.43","I 0.57"],"more":{"what":"Mapping with three linked genes.","where":"Drosophila and other organisms.","how":"Compare DCO with parental; add region crossovers plus DCO.","real":"Genetic maps."}},
      {"marks":10,"q":"Describe sex determination systems with examples, and explain X-linked inheritance with a colour blindness cross.","points":["XX-XY","XX-XO","ZZ-ZW","haplodiploidy","SRY","XCXc x XCY","half sons affected","criss-cross inheritance"],"more":{"what":"Systems that fix sex.","where":"Mammals, birds, insects.","how":"Sex chromosomes or ploidy decide sex.","real":"Counselling and chick sexing."}},
    ],
  },
};
