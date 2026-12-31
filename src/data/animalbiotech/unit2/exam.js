// Unit 2 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'ab-u2-exam',
  title: 'Exam: Unit 2',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"Trypsin is used in subculture to","options":["add nutrients to the medium","kill bacteria","cut adhesion proteins so cells detach","raise the pH"],"answer":2,"why":"Adherent cells are released from the plastic."},
      {"q":"EDTA in trypsin solution works by","options":["digesting DNA","chelating calcium and magnesium","staining cells","supplying glucose"],"answer":1,"why":"These ions are needed for cell adhesion."},
      {"q":"Trypsin action is stopped by adding","options":["serum or trypsin inhibitor","more PBS","ethanol","DMSO"],"answer":0,"why":"Serum contains protease inhibitors."},
      {"q":"The central large square of a Neubauer chamber holds","options":["1 mL","10^-2 mL","0.1 mL","10^-4 mL"],"answer":3,"why":"1 mm x 1 mm x 0.1 mm."},
      {"q":"Cells per mL equals","options":["mean count / 10^4","count x 10^2","mean count x dilution factor x 10^4","count x depth"],"answer":2,"why":"The chamber volume is 10^-4 mL."},
      {"q":"If 160 cells are live and 40 are blue, viability is","options":["40 percent","80 percent","20 percent","160 percent"],"answer":1,"why":"160 / 200 x 100."},
      {"q":"In MTT assay the coloured product is","options":["purple formazan","blue trypan","red haemoglobin","green chlorophyll"],"answer":0,"why":"Made by mitochondrial dehydrogenases."},
      {"q":"The best phase of cell culture for experiments is","options":["lag phase","plateau phase","decline phase","log phase"],"answer":3,"why":"Cells divide steadily and are healthiest."},
      {"q":"Cells growing from 2 x 10^5 to 1.6 x 10^6 in 72 h have a doubling time of","options":["8 h","36 h","24 h","72 h"],"answer":2,"why":"Three doublings in 72 h."},
      {"q":"The formula for population doubling time is","options":["t ln(Nf/Ni) / ln2","t ln2 / ln(Nf/Ni)","ln2 / t","t x Nf / Ni"],"answer":1,"why":"Time over number of doublings."},
      {"q":"Cells in a hollow-fibre reactor grow","options":["outside the fibres while medium flows inside","inside beads","only on the flask wall","in the air phase"],"answer":0,"why":"Capillaries supply nutrients and remove waste."},
      {"q":"Perfusion culture is characterised by","options":["no medium change","batch harvest only","use of roller bottles only","continuous medium exchange with cell retention"],"answer":3,"why":"Gives high cell density."},
      {"q":"Which iPSC factor set is correct?","options":["Oct4, Pax6, Hox, p53","Sox9, Myc, Ras, Src","Oct4, Sox2, Klf4, c-Myc","Klf4, Rb, p21, Bcl2"],"answer":2,"why":"These are the Yamanaka factors."},
      {"q":"Embryonic stem cells are derived from","options":["placenta","inner cell mass of the blastocyst","adult bone marrow","trophoblast"],"answer":1,"why":"They are pluripotent."},
      {"q":"Haematopoietic stem cells are","options":["multipotent","totipotent","pluripotent","unipotent"],"answer":0,"why":"They form blood cell lineages."},
    ],
    theory: [
      {"marks":2,"q":"State the formula for population doubling time and define its symbols.","points":["PDT = t ln2 / ln(Nf/Ni)","t is time in hours","Ni initial cells","Nf final cells"],"more":{"what":"Measure of growth rate","where":"Calculated from log phase counts","how":"Two counts at two times","real":"Compare media or drugs"}},
      {"marks":5,"q":"Describe the steps of trypsinisation for subculturing adherent cells.","points":["check confluence","wash with PBS","trypsin-EDTA at 37 °C","neutralise with serum","split and seed","record passage"],"more":{"what":"Passage of monolayer cells","where":"In a laminar flow hood","how":"Wash, detach, neutralise, reseed","real":"Routine maintenance of HeLa or Vero"}},
      {"marks":5,"q":"Explain how cell number and viability are found using a haemocytometer and trypan blue. Give the formulae.","points":["chamber 1 mm x 1 mm x 0.1 mm","10^4 factor","cells/mL = mean x dilution x 10^4","viability = live/total x 100","trypan blue excluded by live cells","worked example"],"more":{"what":"Counting method","where":"Neubauer grid","how":"Stain, load, count, calculate","real":"Seeding and quality control"}},
      {"marks":5,"q":"Describe the growth curve of a cultured cell population.","points":["lag","log","plateau","decline","contact inhibition","log graph","subculture timing"],"more":{"what":"Phases of growth","where":"Flask culture","how":"Plot log number against time","real":"Planning feeding and passage"}},
      {"marks":10,"q":"Describe large-scale culture systems for animal cells.","points":["roller bottle","microcarrier","hollow fibre","stirred tank","perfusion","advantages and limits","low shear","suitable cell types"],"more":{"what":"Methods of scale-up","where":"Vaccine and antibody production","how":"Increase surface area or volume with control","real":"Vero and CHO production"}},
      {"marks":10,"q":"Describe types of stem cells and how iPSCs are produced and used.","points":["totipotent","pluripotent","multipotent","unipotent","ESC from inner cell mass","iPSC with Oct4 Sox2 Klf4 c-Myc","differentiation","uses","risks and ethics"],"more":{"what":"Cells that self-renew and differentiate","where":"Embryo, adult tissues and reprogrammed cells","how":"Reprogramme, expand, check pluripotency, differentiate","real":"Cell therapy and drug screening"}},
    ],
  },
};
