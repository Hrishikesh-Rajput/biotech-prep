// Unit 2 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'mb-u2-exam',
  title: 'Exam: Unit 2',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"In solid-state fermentation the substrate has","options":["more than 95 percent water","only liquid medium","little or no free-flowing water","no moisture at all"],"answer":2,"why":"SSF uses moist solids with 30-70 percent moisture but no free water."},
      {"q":"Dilution rate in a chemostat is given by","options":["D = V/F","D = F/V","D = F x V","D = ln 2/V"],"answer":1,"why":"D is flow rate divided by culture volume, in per hour."},
      {"q":"Fed-batch culture is preferred for penicillin because","options":["feeding slowly keeps glucose low and avoids repression","it removes product continuously","it needs no sterilization","it is closed to feed"],"answer":0,"why":"Low substrate avoids catabolite repression."},
      {"q":"A culture grows from 0.5 g/L to 4.0 g/L in 6 h of log phase. Its mu is about","options":["0.69 per h","1.33 per h","3.5 per h","0.35 per h"],"answer":3,"why":"ln 8 divided by 6 equals 0.347 per h."},
      {"q":"In the Monod equation, Ks is the substrate concentration at which","options":["mu equals mu max","growth stops","mu equals half of mu max","yield is 1"],"answer":2,"why":"Ks is the half-saturation constant."},
      {"q":"Biomass rises 10 g/L while 20 g/L glucose is used. The yield Y is","options":["2 g/g","0.5 g/g","0.2 g/g","10 g/g"],"answer":1,"why":"Y = dX/dS = 10/20."},
      {"q":"Rushton turbines are impellers used for","options":["gas dispersion in stirred-tank reactors","filtering air","sterilizing medium","chromatography"],"answer":0,"why":"They break air into small bubbles."},
      {"q":"Which reactor has no mechanical stirrer and circulates liquid by a riser and downcomer?","options":["Stirred tank","Packed bed","Rotary drum filter","Airlift reactor"],"answer":3,"why":"Air in the riser lowers density."},
      {"q":"The oxygen transfer rate is given by","options":["OTR = kLa (C - C*)","OTR = C*/kLa","OTR = kLa (C* - C)","OTR = kLa + C"],"answer":2,"why":"Driving force is saturation minus actual DO."},
      {"q":"If kLa = 150 per h, C* = 7.5 mg/L and C = 2.5 mg/L, OTR is","options":["1125 mg/L/h","750 mg/L/h","60 mg/L/h","300 mg/L/h"],"answer":1,"why":"150 x 5 = 750."},
      {"q":"Which of these is a precursor?","options":["Phenylacetic acid for penicillin G","Corn steep liquor","Silicone oil","Ammonium sulfate"],"answer":0,"why":"Precursors are built into the product."},
      {"q":"Corn steep liquor is mainly used as","options":["an antifoam","a precursor of B12","a filter aid","an organic nitrogen and growth-factor source"],"answer":3,"why":"It is rich in amino acids and vitamins."},
      {"q":"Standard moist-heat sterilization of media is","options":["60 C for 10 min","100 C for 5 min","121 C for 15-30 min","160 C for 2 h"],"answer":2,"why":"Steam at about 1 atm gauge pressure."},
      {"q":"Air for aerobic fermenters is sterilized mainly by","options":["boiling","filtration","chlorination","freeze drying"],"answer":1,"why":"Depth filter then 0.2 micrometre membrane."},
      {"q":"Which method is best for drying heat-sensitive vaccines?","options":["Freeze drying","Spray drying","Oven drying at 150 C","Boiling"],"answer":0,"why":"Sublimation under vacuum is gentle."},
    ],
    theory: [
      {"marks":2,"q":"Define solid-state fermentation and give two advantages.","points":["growth on moist solid with no free water","filamentous fungi","cheap agro-waste substrate","little water and energy needed"],"more":{"what":"Microbial culture on moist solids.","where":"Bran, husk, bagasse, oil cake.","how":"Hyphae penetrate the solid.","real":"Koji, tempeh, fungal enzymes."}},
      {"marks":5,"q":"Compare batch, fed-batch and chemostat culture, and find D and residence time for V = 2000 L and F = 300 L/h.","points":["batch closed","fed-batch fed not drained","chemostat feed and drain","D = F/V = 300/2000 = 0.15 per h","residence time 1/D = 6.67 h","mu = D at steady state","washout if D above mu max"],"more":{"what":"Modes of culture.","where":"Fermenter feeding and harvest.","how":"Draw four vessels with flows.","real":"Penicillin by fed-batch, SCP by chemostat."}},
      {"marks":5,"q":"A culture grows from 0.2 g/L to 3.2 g/L in 6 h of log phase using 12 g/L glucose. Find mu, td and Y.","points":["mu = ln16/6 = 2.773/6 = 0.462 per h","td = 0.693/0.462 = 1.5 h","dX = 3.0 g/L","Y = 3.0/12 = 0.25 g/g","Monod mu = mu max S/(Ks + S)"],"more":{"what":"Growth kinetics calculation.","where":"Log phase of a batch.","how":"Use ln of X ratio over time gap.","real":"Planning harvest time."}},
      {"marks":5,"q":"Describe the stirred-tank bioreactor with a labelled diagram.","points":["motor and shaft","Rushton impeller","baffles stop vortex","sparger","jacket or coil","probes pH DO temperature","ports","exhaust filter","high oxygen transfer but high power and shear"],"more":{"what":"Most common fermenter.","where":"Industrial plants.","how":"Draw vessel and label parts.","real":"Penicillin and enzymes."}},
      {"marks":10,"q":"Explain how temperature, pH, DO and foam are controlled, and calculate OTR for kLa = 200 per h, C* = 7 mg/L and C = 2 mg/L.","points":["sensor controller PID actuator","Pt-100 and cooling valve","pH electrode and acid base pumps","DO probe raises stirring air oxygen","foam probe and antifoam","OTR = kLa(C* - C) = 200 x 5 = 1000 mg/L/h","OTR at least OUR","antifoam lowers kLa"],"more":{"what":"Process control.","where":"Fermenter loop.","how":"Draw sensor controller actuator loop.","real":"Penicillin at pH 6.5 and 25 C."}},
      {"marks":10,"q":"Explain sterilization of media and air with death kinetics, and calculate k and D for 5 x 10^5 spores/mL falling to 50 in 8 min.","points":["batch 121 C 15-30 min","continuous HTST 130-150 C","filter air with depth filter and 0.2 micrometre membrane","ln(N0/N) = kt","ln(10^4) = 9.21","k = 9.21/8 = 1.15 per min","D = 2.303/1.15 = 2.0 min","z about 10 C"],"more":{"what":"Killing spores.","where":"Fermenter inputs.","how":"Show sterilizers and filters.","real":"Penicillin plants."}},
    ],
  },
};
