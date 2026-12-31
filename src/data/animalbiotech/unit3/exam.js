// Unit 3 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'ab-u3-exam',
  title: 'Exam: Unit 3',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"Introduction of DNA into cultured cells without a virus is called","options":["Transduction","Transformation of bacteria","Transcription","Transfection"],"answer":3,"why":"Transduction needs a virus; transfection is non-viral gene transfer into animal cells."},
      {"q":"In the calcium phosphate method, DNA enters cells mainly by","options":["Electric pores","Fusion of a viral envelope","Endocytosis of the DNA-calcium phosphate precipitate","Injection into the nucleus"],"answer":2,"why":"The fine precipitate is taken up by endocytosis."},
      {"q":"Which vector can infect non-dividing cells and integrate its genome?","options":["Simple retrovirus","Lentivirus","Calcium phosphate","Adenovirus"],"answer":1,"why":"Lentiviruses integrate in dividing and non-dividing cells; simple retroviruses need division."},
      {"q":"In pronuclear microinjection the DNA is injected into the","options":["Male pronucleus of the zygote","Blastocoel","Polar body","Trophoblast"],"answer":0,"why":"The larger male pronucleus receives the construct."},
      {"q":"Which gene is used for negative selection in ES-cell gene targeting?","options":["neo with G418","bar with herbicide","lacZ","HSV-tk with ganciclovir"],"answer":3,"why":"Cells with random integration keep tk and are killed by ganciclovir."},
      {"q":"A mouse made of cells from two different embryos is called a","options":["Clone","Hybridoma","Chimera","Transgenic founder only"],"answer":2,"why":"ES cells plus host blastocyst cells give a chimeric mouse."},
      {"q":"Which method makes a genetic copy of an adult animal?","options":["Embryo splitting","Somatic cell nuclear transfer","Pronuclear injection","Superovulation"],"answer":1,"why":"SCNT uses a nucleus from an adult cell."},
      {"q":"Dolly the sheep was cloned from a","options":["Mammary gland cell","Egg cell","Sperm cell","Embryonic stem cell"],"answer":0,"why":"The donor was an udder cell of a six-year-old ewe."},
      {"q":"Which is a known limit of cloning by nuclear transfer?","options":["Always gives perfect health","It needs no egg","It cannot be done in mammals","Very low efficiency and abnormal offspring"],"answer":3,"why":"Few embryos develop and large offspring syndrome occurs."},
      {"q":"Which cryoprotectant is commonly used for freezing bull semen?","options":["Chloroform","Ethanol","Glycerol","Agar"],"answer":2,"why":"Glycerol protects sperm during freezing in liquid nitrogen."},
      {"q":"Hormones normally used for superovulation of a donor cow are","options":["Insulin and thyroxine","FSH or eCG with prostaglandin","Oxytocin only","Cortisol"],"answer":1,"why":"FSH or eCG stimulates many follicles; prostaglandin controls the cycle."},
      {"q":"Sexed semen is separated by flow cytometry because X sperm have","options":["More DNA than Y sperm","Less DNA than Y sperm","A different tail length","A different antigen only"],"answer":0,"why":"The DNA content difference is detected by Hoechst 33342 stain."},
      {"q":"The AquAdvantage salmon was made transgenic for","options":["Insulin","Antifreeze removal only","Bt toxin","Growth hormone"],"answer":3,"why":"It carries a Chinook salmon growth hormone gene with an ocean pout promoter."},
      {"q":"Transgenic goats that make antithrombin in milk are an example of","options":["Xenotransplantation","Embryo splitting","Pharming","Semen sexing"],"answer":2,"why":"Pharming means producing drugs in animal milk."},
      {"q":"Hornless dairy cattle were made by editing the POLLED allele with","options":["Restriction digestion","TALENs","Antisense RNA","Electroporation of sperm"],"answer":1,"why":"TALEN gene editing introduced the polled allele into dairy breeds."},
    ],
    theory: [
      {"marks":2,"q":"What is transfection?","points":["DNA or RNA put into cultured animal cells without a virus","transient or stable","examples of methods"],"more":{"what":"what","where":"where","how":"how","real":"real life"}},
      {"marks":5,"q":"Describe the production of a transgenic mouse by pronuclear microinjection.","points":["collect fertilised eggs","inject DNA into male pronucleus","transfer to pseudopregnant mother","screen pups by PCR","random integration and low efficiency"],"more":{"what":"what","where":"where","how":"how","real":"real life"}},
      {"marks":5,"q":"Explain the production of a knock-out mouse using ES cells.","points":["targeting vector with homology arms","homologous recombination","neo and tk selection","inject ES cells into blastocyst","chimera","germline transmission","breed homozygote"],"more":{"what":"what","where":"where","how":"how","real":"real life"}},
      {"marks":5,"q":"Describe the steps of somatic cell nuclear transfer used to make Dolly.","points":["enucleate oocyte","donor mammary cell in G0","electrofusion","activation","blastocyst","surrogate","277 embryos for one lamb"],"more":{"what":"what","where":"where","how":"how","real":"real life"}},
      {"marks":10,"q":"Discuss AI, superovulation, MOET, IVF and cryopreservation in cattle breeding.","points":["semen collection and glycerol freezing","AI","FSH superovulation","flush day 7","transfer to recipients","IVF ovum pick-up IVM IVC","sexed semen","liquid nitrogen storage","benefits"],"more":{"what":"what","where":"where","how":"how","real":"real life"}},
      {"marks":10,"q":"Compare transfection methods and discuss transgenic livestock and fish and gene editing examples.","points":["calcium phosphate, lipofection, electroporation, viral vectors","pharming","AquAdvantage salmon","knock-in and CRISPR","hornless cattle","PRRS pigs","concerns"],"more":{"what":"what","where":"where","how":"how","real":"real life"}},
    ],
  },
};
