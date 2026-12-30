// Unit 4 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'im-u4-exam',
  title: 'Exam: Unit 4',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"In a precipitin curve the maximum precipitate forms in the","options":["equivalence zone","prozone","post-zone","antibody excess zone"],"answer":0,"why":"Lattice size is largest when antigen and antibody are balanced."},
      {"q":"In single radial immunodiffusion the antigen amount is proportional to","options":["the number of wells","the migration distance in an electric field","the colour of the ring","the square of the ring diameter"],"answer":3,"why":"It is read from a standard curve."},
      {"q":"The titre of a serum is","options":["the lowest dilution tested","the first negative dilution","the reciprocal of the highest positive dilution","the total protein in the serum"],"answer":2,"why":"A last positive dilution of 1:64 gives a titre of 64."},
      {"q":"In an indirect ELISA to detect antibody, the plate is coated with","options":["patient serum","antigen","enzyme substrate","anti-human antibody"],"answer":1,"why":"The patient's antibody binds the coated antigen and is detected by a labelled secondary antibody."},
      {"q":"In flow cytometry, side scatter indicates","options":["granularity of the cell","cell size","DNA content","surface charge"],"answer":0,"why":"Forward scatter shows size."},
      {"q":"A Western blot detects","options":["a specific DNA sequence","a specific RNA","a specific lipid","a specific protein"],"answer":3,"why":"Southern is DNA and Northern is RNA."},
      {"q":"The herd immunity threshold for R0 = 4 is","options":["25 percent","40 percent","75 percent","96 percent"],"answer":2,"why":"HIT = 1 - 1/4 = 0.75."},
      {"q":"Vaccination coverage needed is calculated as","options":["HIT multiplied by effectiveness","HIT divided by vaccine effectiveness","1/R0","R0 minus 1"],"answer":1,"why":"A less effective vaccine needs higher coverage."},
      {"q":"A vaccine that must not be given to a severely immunodeficient person is","options":["live attenuated measles vaccine","toxoid","hepatitis B subunit vaccine","inactivated polio vaccine"],"answer":0,"why":"Live organisms may cause disease in the immunodeficient."},
      {"q":"A conjugate vaccine works well in infants because it","options":["is a live virus","contains mRNA","is given orally","makes a T-dependent response"],"answer":3,"why":"The carrier protein recruits T-cell help and memory."},
      {"q":"Hypersensitivity type I is mediated mainly by","options":["IgG complexes","CD8 T cells","IgE bound to mast cells","complement alone"],"answer":2,"why":"Cross-linking of IgE causes degranulation."},
      {"q":"The first-line drug for anaphylaxis is","options":["oral antihistamine","adrenaline given intramuscularly","inhaled steroid","antibiotic"],"answer":1,"why":"It constricts vessels and relaxes bronchi."},
      {"q":"Serum sickness is an example of","options":["type III hypersensitivity","type I hypersensitivity","type II hypersensitivity","type IV hypersensitivity"],"answer":0,"why":"Immune complexes form 7-14 days after foreign serum."},
      {"q":"The tuberculin (Mantoux) test is read after","options":["15 minutes","6 hours","2 weeks","48 to 72 hours"],"answer":3,"why":"Type IV hypersensitivity is delayed."},
      {"q":"Hyperacute graft rejection is caused by","options":["CD8 T cells over weeks","vascular fibrosis over years","pre-formed antibody","graft-versus-host reaction"],"answer":2,"why":"It occurs within minutes to hours."},
    ],
    theory: [
      {"marks":2,"q":"Define the titre of an antibody and give the formula.","points":["reciprocal of the highest positive dilution","dilution in well n = D1 x f^(n-1)","example last positive well 6 from 1:2 gives 64"],"more":{"what":"The number that shows how much antibody is in a serum.","where":"Serology labs, Widal and vaccine checks.","how":"Serially dilute the serum and find the last positive well.","real":"A four-fold rise in paired sera shows recent infection."}},
      {"marks":5,"q":"Explain the principle and types of ELISA.","points":["antigen or antibody coated on plate","blocking","wash","enzyme-labelled antibody","substrate colour","direct, indirect, sandwich, competitive","HRP with TMB","uses"],"more":{"what":"An enzyme-based immunoassay on a plate.","where":"Microtitre plates in diagnostic labs.","how":"Coat, block, add sample, conjugate, substrate, read OD.","real":"Screening for HIV, hepatitis B and dengue."}},
      {"marks":5,"q":"Differentiate live attenuated and inactivated vaccines.","points":["live replicates","strong humoral and cell response","one or two doses","may revert","unsafe in pregnancy and immunodeficiency","killed is safe","weaker","needs adjuvant and boosters","examples"],"more":{"what":"Two types of whole-pathogen vaccines.","where":"Immunisation programmes.","how":"Live ones are weakened; killed ones are inactivated by heat or chemicals.","real":"BCG and MMR vs Salk polio and rabies."}},
      {"marks":5,"q":"Describe type I hypersensitivity and the treatment of anaphylaxis.","points":["Th2, IL-4, IgE","FcepsilonRI on mast cells","cross-linking","histamine, leukotrienes, PAF","early and late phase","adrenaline, oxygen, fluids","skin prick test"],"more":{"what":"An IgE-mediated immediate allergy.","where":"Skin, airways, gut and blood.","how":"Allergen cross-links IgE on mast cells and they degranulate.","real":"Auto-injector adrenaline and omalizumab."}},
      {"marks":10,"q":"Compare the four types of hypersensitivity with examples.","points":["type I IgE","type II IgG/IgM cytotoxic","type III immune complexes","type IV T cells","onset times","mediators","examples","tests","Rh HDN prevention"],"more":{"what":"Gell and Coombs classification.","where":"Allergy, blood bank, kidney and skin clinics.","how":"Draw a four-column table and mechanism diagrams.","real":"Anti-D prophylaxis, Mantoux and patch tests."}},
      {"marks":10,"q":"Explain herd immunity with R0, the formula and a worked example, and describe vaccine types.","points":["herd immunity definition","R0","HIT = 1 - 1/R0","coverage = HIT/E","measles R0 15 gives 93.33 percent and 96.22 percent with E 97 percent","limits","types of vaccines with examples","adjuvants","cold chain"],"more":{"what":"Indirect protection of a population by immunity.","where":"Communities and schools.","how":"Enough immune people stop the chain of transmission.","real":"Smallpox eradication; measles and polio programmes."}},
    ],
  },
};
