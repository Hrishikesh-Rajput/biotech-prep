// Unit 4 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'ib-u4-exam',
  title: 'Exam: Unit 4',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"Which fuel is made by transesterification of vegetable oil with methanol?","options":["Biodiesel","Bioethanol","Biogas","Biobutanol"],"answer":0,"why":"Triglyceride plus methanol gives FAME and glycerol."},
      {"q":"Second generation biofuels are made mainly from","options":["Sugarcane juice only","Algae only","Vegetable oils only","Lignocellulosic non-food biomass"],"answer":3,"why":"Straw and bagasse are non-food residues."},
      {"q":"The theoretical ethanol yield from glucose is about","options":["0.25 g per g","1.0 g per g","0.511 g per g","1.8 g per g"],"answer":2,"why":"92 divided by 180 from the fermentation equation."},
      {"q":"A biorefinery is best described as a plant that","options":["Makes only petrol","Makes fuels, power and chemicals from biomass","Burns waste without products","Only stores grain"],"answer":1,"why":"It integrates many products like an oil refinery."},
      {"q":"Polylactic acid is made by ring-opening polymerisation of","options":["Lactide","Glucose","Glycerol","Acetone"],"answer":0,"why":"Lactic acid is converted to the cyclic dimer lactide."},
      {"q":"PHB granules are stored by bacteria when","options":["Nitrogen is in excess and carbon is limiting","Oxygen is in excess","Light is absent","Carbon is in excess and nitrogen is limiting"],"answer":3,"why":"Nutrient limitation triggers storage polymer."},
      {"q":"Which biosurfactant is produced by Pseudomonas aeruginosa?","options":["Sophorolipid","Surfactin","Rhamnolipid","Emulsan"],"answer":2,"why":"Rhamnolipid is the classic Pseudomonas product."},
      {"q":"Schedule M of the Drugs and Cosmetics Rules relates to","options":["Patent filing","Good manufacturing practice","Clinical trials only","Food labelling"],"answer":1,"why":"Schedule M is the Indian GMP."},
      {"q":"The correct order of validation steps is","options":["IQ, OQ, PQ","PQ, OQ, IQ","OQ, IQ, PQ","IQ, PQ, OQ"],"answer":0,"why":"Installation, operation, then performance."},
      {"q":"Testing of samples against specifications is the job of","options":["Quality assurance","Marketing","Patent office","Quality control"],"answer":3,"why":"QC tests; QA manages the system and release."},
      {"q":"ISO 9001 is a standard for","options":["Environmental management","Medical devices","Quality management systems","Food safety only"],"answer":2,"why":"ISO 14001 is environmental and 13485 is devices."},
      {"q":"Under the Budapest Treaty a microorganism is deposited in","options":["A bank","An International Depositary Authority","The WTO","A hospital"],"answer":1,"why":"One IDA deposit is recognised by member countries."},
      {"q":"A patent in India lasts for","options":["20 years from filing","10 years from grant","50 years","Unlimited time"],"answer":0,"why":"The term is 20 years from the filing date."},
      {"q":"Section 3(d) of the Indian Patents Act mainly blocks patents on","options":["All microorganisms","All processes","Any chemical","New forms of known substances without enhanced efficacy"],"answer":3,"why":"It targets evergreening."},
      {"q":"Payback period is calculated as","options":["Annual profit divided by capital","Price minus cost","Capital divided by annual profit","Revenue plus capital"],"answer":2,"why":"Time to recover the investment."},
    ],
    theory: [
      {"marks":2,"q":"State the three criteria for patentability.","points":["novelty","inventive step","industrial applicability","invention must not be an excluded subject"],"more":{"what":"Legal tests for granting a patent.","where":"Patent offices.","how":"Examiner checks prior art and claims.","real":"A new enzyme process."}},
      {"marks":5,"q":"Explain the biorefinery concept with a flow of steps and products.","points":["biomass","pretreatment","saccharification","fermentation","fuels, power and chemicals","lignin and glycerol by-products","zero waste idea","ethanol yield 0.511 g per g"],"more":{"what":"An integrated plant making many products from biomass.","where":"Sugar mills and second generation plants.","how":"Biomass is split and converted stepwise.","real":"Bagasse and straw to ethanol and power."}},
      {"marks":5,"q":"Compare bioplastics PLA and PHA.","points":["PLA from lactic acid via lactide","PHA stored by bacteria under nutrient limitation","PHB melts about 175 C","PLA composts industrially","PHA degrades in soil","bio-based is not same as biodegradable","cost"],"more":{"what":"Two main biopolymers.","where":"Packaging and agriculture.","how":"Fermentation then polymerisation or extraction.","real":"Cups, films and bags."}},
      {"marks":5,"q":"Differentiate QA and QC and explain validation.","points":["QA system and release","QC testing","IQ installation","OQ operation","PQ performance with product","documented proof","SOPs and records"],"more":{"what":"Quality system of a plant.","where":"Pharma and vaccine plants.","how":"Audit, test, record and approve.","real":"Batch release of insulin."}},
      {"marks":10,"q":"Describe patents in biotechnology: types, criteria, Indian Patents Act, trade secrets and the Budapest Treaty.","points":["product and process patents","20 years","novelty, inventive step, industrial use","Act 1970 amended 1999, 2002, 2005","Section 3(c), 3(d), 3(j)","filing, publication, examination, opposition, grant","trade secret no registration","Budapest Treaty IDA deposit","Chakrabarty case"],"more":{"what":"Legal protection of inventions.","where":"Patent offices and companies.","how":"File, examine, grant, deposit strain.","real":"Protecting a producing strain."}},
      {"marks":10,"q":"Discuss the economics and sustainability of a bioprocess with worked sums and Indian industry examples.","points":["capital and operating cost","payback = capital / profit (60/12 = 5 years)","ROI 20 percent","break-even = fixed / (price - variable)","LCA","E-factor = waste / product","Serum Institute, Biocon, Bharat Biotech","DBT and BIRAC"],"more":{"what":"Money and environment sums.","where":"Biotech companies.","how":"Estimate cost, profit and waste.","real":"Vaccine and biosimilar plants."}},
    ],
  },
};
