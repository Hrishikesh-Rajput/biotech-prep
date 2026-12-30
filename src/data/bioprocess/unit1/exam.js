// Unit 1 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'bp-u1-exam',
  title: 'Exam: Unit 1',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"Downstream processing refers to","options":["medium preparation","recovery and purification of the product after fermentation","inoculum build-up","sterilising the air"],"answer":1,"why":"Everything after the reactor."},
      {"q":"Which of these is a primary metabolite?","options":["Ethanol","Penicillin","Streptomycin","Aflatoxin"],"answer":0,"why":"Made during growth."},
      {"q":"The balance equation is accumulation =","options":["in + out","out - in","in x out","in - out + generation - consumption"],"answer":3,"why":"The general form."},
      {"q":"At steady state the accumulation term is","options":["positive","negative","zero","infinite"],"answer":2,"why":"Nothing changes with time."},
      {"q":"Metabolic heat is about how much per mole of oxygen consumed?","options":["46 kJ","460 kJ","4600 kJ","4.6 kJ"],"answer":1,"why":"Used to size the cooling system."},
      {"q":"1 kcal is equal to","options":["4.184 kJ","41.84 kJ","0.4184 kJ","1 kJ"],"answer":0,"why":"Unit conversion."},
      {"q":"Mixing 100 kg/h of 10 percent and 50 kg/h of 40 percent glucose gives a stream of","options":["25 percent glucose","30 percent glucose","15 percent glucose","20 percent glucose"],"answer":3,"why":"30 kg glucose in 150 kg."},
      {"q":"Yx/s is defined as","options":["grams of product per gram of cells","grams of O2 per gram of cells","grams of cells formed per gram of substrate consumed","grams of substrate per gram of product"],"answer":2,"why":"Yield of biomass on substrate."},
      {"q":"The degree of reduction of glucose per carbon is","options":["6","4","8","2"],"answer":1,"why":"24 electrons divided by 6 carbons."},
      {"q":"RQ is defined as","options":["moles CO2 produced / moles O2 consumed","moles O2 consumed / moles CO2 produced","grams of cells per mol O2","moles of NH3 / moles of CO2"],"answer":0,"why":"Gas exchange ratio."},
      {"q":"RQ of aerobic growth on glucose is about","options":["0.5","2.0","0.1","1.0"],"answer":3,"why":"C6H12O6 + 6 O2 gives 6 CO2."},
      {"q":"In the worked example with 4 CH1.8O0.5N0.2 per glucose, the O2 coefficient is","options":["6","0.8","1.8","3.6"],"answer":2,"why":"From the oxygen balance."},
      {"q":"Thermal death of spores follows","options":["zero order kinetics","first order kinetics","second order kinetics","no kinetics"],"answer":1,"why":"ln(N0/N) = kd t."},
      {"q":"The Del factor is defined as","options":["ln(N0/N)","N0 - N","N/N0","log of kd"],"answer":0,"why":"Measure of sterilisation kill."},
      {"q":"Holding time for nabla = 25.3 and kd = 1.8 per minute is about","options":["45 min","1.4 min","140 min","14 min"],"answer":3,"why":"t = nabla / kd."},
    ],
    theory: [
      {"marks":2,"q":"Define upstream and downstream processing.","points":["upstream: media preparation, sterilisation, inoculum and fermentation","downstream: separation, disruption, purification, finishing"],"more":{"what":"Parts of a bioprocess.","where":"Fermentation industry.","how":"Before and after the bioreactor.","real":"Downstream cost is often larger."}},
      {"marks":5,"q":"Write the general material balance equation and explain steady and unsteady state.","points":["accumulation = in - out + generation - consumption","steady state accumulation zero","unsteady has dM/dt","batch is unsteady","continuous at steady state"],"more":{"what":"Conservation of mass.","where":"Process design.","how":"Pick system, basis, write the balance.","real":"Medium makeup and flow rates."}},
      {"marks":5,"q":"Define yield coefficients Yx/s, Yp/s and Yx/O2 with units.","points":["Yx/s g cells per g substrate","Yp/s g product per g substrate","Yx/O2 g cells per g oxygen","positive numbers","use in medium and aeration design"],"more":{"what":"Ratios of formed to consumed.","where":"Fermentation design.","how":"Mass change of cells and substrate over a period.","real":"Oxygen demand and sugar needs."}},
      {"marks":5,"q":"Explain the respiratory quotient and give typical values.","points":["RQ = CO2 produced / O2 consumed","glucose about 1","ethanol 0.67","hydrocarbons about 0.5","measured by exhaust gas analysis","used for monitoring"],"more":{"what":"Gas exchange ratio.","where":"Aerobic cultures.","how":"Gas analyser on inlet and outlet.","real":"Online control."}},
      {"marks":10,"q":"Explain elemental balance and degree of reduction in microbial growth, with a worked example.","points":["general equation with biomass CH1.8O0.5N0.2","C, H, O, N balances","gamma values C 4 H 1 O -2 N -3","glucose gamma 4","example a 1.8, b 0.8, d 2, e 3.6","Yx/s 0.55","Yx/O2 1.7","RQ 1.1"],"more":{"what":"Atom conservation used for growth equations.","where":"Fermentation design.","how":"Write equation, balance each element, check the electrons.","real":"Oxygen demand and heat."}},
      {"marks":10,"q":"Describe the design of batch and continuous sterilisation using the Del factor.","points":["first order death ln(N0/N) = kd t","Arrhenius kd = A exp(-Ed/RT)","nabla = ln(N0/N)","total nabla = heating + holding + cooling","continuous t = nabla / kd","example 25.3 and 14 min","HTST","air filters"],"more":{"what":"Heat kill of spores in medium.","where":"Medium sterilisation.","how":"Calculate N0, choose N, compute nabla, find kd, get t.","real":"Fermenter plants."}},
    ],
  },
};
