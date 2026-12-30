// Unit 1 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'ge-u1-exam',
  title: 'Exam: Unit 1',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"Mendel chose the garden pea mainly because it","options":["is a perennial tree","has clear contrasting traits and is self-pollinating","has many chromosomes","cannot be cross-pollinated"],"answer":1,"why":"Pure lines and easy hand crosses."},
      {"q":"The F2 phenotypic ratio of a monohybrid cross is","options":["3 : 1","1 : 1","9 : 3 : 3 : 1","1 : 2 : 1"],"answer":0,"why":"Tt x Tt gives 3 dominant : 1 recessive."},
      {"q":"The F2 ratio of a dihybrid cross with independent assortment is","options":["3 : 1","1 : 1 : 1 : 1","9 : 7","9 : 3 : 3 : 1"],"answer":3,"why":"Four phenotypes in 16 combinations."},
      {"q":"The law of segregation states that","options":["genes on one chromosome stay together","dominant alleles always win","the two alleles of a gene separate into different gametes","alleles blend in the hybrid"],"answer":2,"why":"Gametes are pure."},
      {"q":"How many gamete types does AaBbCc produce?","options":["6","8","9","27"],"answer":1,"why":"2^3 = 8."},
      {"q":"Tt x tt gives","options":["1 tall : 1 dwarf","all tall","3 tall : 1 dwarf","all dwarf"],"answer":0,"why":"Heterozygote gives two gamete types."},
      {"q":"After three back crosses to the recurrent parent the recipient genome recovered is","options":["75 percent","87.5 percent","99 percent","93.75 percent"],"answer":3,"why":"1 - (1/2)^4 = 15/16."},
      {"q":"Red x white snapdragon gives pink F1; the F2 ratio is","options":["3 red : 1 white","9 : 3 : 3 : 1","1 red : 2 pink : 1 white","1 pink : 1 red"],"answer":2,"why":"Incomplete dominance."},
      {"q":"A man of group AB and a woman of group O can have children of group","options":["AB or O","A or B only","O only","A, B, AB and O"],"answer":1,"why":"IAi and IBi."},
      {"q":"The number of genotypes for 4 alleles of a gene is","options":["10","6","4","16"],"answer":0,"why":"n(n+1)/2 = 10."},
      {"q":"Yellow mouse crossed with yellow mouse gives","options":["3 yellow : 1 agouti","all yellow","1 yellow : 1 agouti","2 yellow : 1 agouti"],"answer":3,"why":"AYAY dies in the uterus."},
      {"q":"Complementary gene action gives an F2 ratio of","options":["12 : 3 : 1","15 : 1","9 : 7","13 : 3"],"answer":2,"why":"Both dominant genes are needed (sweet pea)."},
      {"q":"In Labrador retrievers, ee is epistatic and gives a","options":["black coat","yellow coat whatever the B genotype","brown coat only","white coat"],"answer":1,"why":"Recessive epistasis gives 9 : 3 : 4."},
      {"q":"For a 9 : 3 : 3 : 1 test with N = 160, the expected number in the 9 class is","options":["90","60","30","10"],"answer":0,"why":"160 x 9/16 = 90."},
      {"q":"Chi-square with 3 degrees of freedom is 0.47. At p = 0.05 (table value 7.81) the data","options":["do not fit","are proved true","must be repeated with percentages","fit the expected ratio"],"answer":3,"why":"Value is below the table value."},
    ],
    theory: [
      {"marks":2,"q":"State the product rule and the sum rule of probability.","points":["product rule: independent events multiply","and","sum rule: exclusive events add","or","example Aa x Aa aa = 1/4"],"more":{"what":"Rules for combining chances.","where":"Genetics problems.","how":"Multiply for and, add for or.","real":"Risk in genetic counselling."}},
      {"marks":5,"q":"Explain the law of independent assortment with a dihybrid cross.","points":["RRYY x rryy","F1 RrYy","four gametes","16-box square","9 : 3 : 3 : 1","315 : 108 : 101 : 32","meiosis basis"],"more":{"what":"Genes of different pairs assort freely.","where":"Unlinked genes.","how":"Chromosome pairs orient at random in metaphase I.","real":"Prediction in breeding."}},
      {"marks":5,"q":"Explain test cross and back cross with ratios.","points":["test cross definition","TT x tt all tall","Tt x tt 1 : 1","dihybrid 1:1:1:1","back cross F1 x parent","breeding use"],"more":{"what":"Crosses to reveal genotype or move genes.","where":"Genetics and plant breeding.","how":"The recessive tester makes only a gametes.","real":"Purity and carrier checks."}},
      {"marks":5,"q":"Describe ABO blood groups as multiple alleles and codominance.","points":["IA IB i","six genotypes","four phenotypes","antigens and antibodies","IAi x IBi gives 1:1:1:1","n(n+1)/2"],"more":{"what":"Three alleles at one gene.","where":"Chromosome 9.","how":"IA and IB codominant, both dominant over i.","real":"Transfusion and paternity exclusion."}},
      {"marks":10,"q":"Explain gene interaction and compare complementary, recessive and dominant epistasis with ratios and examples.","points":["epistasis definition","9:7 sweet pea","9:3:4 Labrador","12:3:1 squash","pathways","merged classes","Bombay phenotype"],"more":{"what":"Masking of one gene by another.","where":"Pigment and coat colour pathways.","how":"Dihybrid F2 classes are regrouped to total 16.","real":"Breeding and ABO typing."}},
      {"marks":10,"q":"Explain the chi-square test. Test 315 : 108 : 101 : 32 against 9 : 3 : 3 : 1.","points":["null hypothesis","chi-square formula","E = 312.75, 104.25, 104.25, 34.75","chi-square 0.47","df 3","table 7.81","accept","conditions"],"more":{"what":"Statistical test of a genetic ratio.","where":"Genetics practicals.","how":"Add (O-E)^2/E and compare with the table value.","real":"Linkage and Hardy-Weinberg tests."}},
    ],
  },
};
