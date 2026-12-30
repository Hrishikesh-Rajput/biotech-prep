// Unit 3 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'bp-u3-exam',
  title: 'Exam: Unit 3',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"The part of a stirred tank that prevents vortex formation is the","options":["sparger","jacket","shaft","baffles"],"answer":3,"why":"Baffles break the swirling flow."},
      {"q":"A bioreactor with a draught tube, a riser and a downcomer is a","options":["packed bed","stirred tank","airlift reactor","membrane reactor"],"answer":2,"why":"Gas holdup difference drives circulation."},
      {"q":"Immobilised enzyme on a fixed support through which medium flows is used in a","options":["bubble column","packed bed reactor","airlift reactor","photobioreactor"],"answer":1,"why":"The catalyst stays fixed in the column."},
      {"q":"Oxygen transfer rate is given by","options":["kLa (C* - C)","qO2 X","rho N D squared over mu","U A delta T"],"answer":0,"why":"C* is saturation and C is the actual DO."},
      {"q":"By two film theory, the main resistance to oxygen transfer is the","options":["gas film","cell wall","impeller","liquid film"],"answer":3,"why":"Oxygen is poorly soluble in water."},
      {"q":"Oxygen uptake rate of a culture is","options":["kLa C*","Np rho N cubed","qO2 X","U A"],"answer":2,"why":"Specific uptake times biomass concentration."},
      {"q":"In the sulphite oxidation method oxygen transfer is measured by","options":["dry cell weight","rate of sulphite oxidised to sulphate","pH change","foam height"],"answer":1,"why":"A metal ion catalyst is used and no cells are needed."},
      {"q":"Below the critical DO the cells","options":["become oxygen limited","grow faster","stop needing oxygen","make more heat"],"answer":0,"why":"Specific uptake rate falls."},
      {"q":"The Reynolds number for a stirred tank is","options":["P over rho N cubed D to the fifth","kLa C*","U A delta T","rho N D squared over mu"],"answer":3,"why":"N is rev per s and D the impeller diameter."},
      {"q":"The power number of a Rushton turbine in the turbulent range is about","options":["0.05","50","5 to 6","500"],"answer":2,"why":"It is nearly constant at Re above 10,000."},
      {"q":"Compared with the ungassed power, the gassed power is","options":["higher","lower","equal","zero"],"answer":1,"why":"Gas pockets form behind the blades."},
      {"q":"Heat released per mole of oxygen consumed in aerobic growth is about","options":["460 kJ","46 kJ","4600 kJ","4.6 kJ"],"answer":0,"why":"Used to estimate the cooling load."},
      {"q":"A temperature probe commonly used in fermenters is the","options":["glass electrode","Clark electrode","conductivity probe","Pt100 resistance probe"],"answer":3,"why":"The glass electrode measures pH and the Clark electrode DO."},
      {"q":"With geometric similarity and constant P over V, the stirrer speed on scale-up varies as","options":["N2 = N1 D1 over D2","N2 = N1","N2 = N1 (D1 over D2) to the two thirds","N2 = N1 (D1 over D2) squared"],"answer":2,"why":"P over V is proportional to N cubed D squared."},
      {"q":"Reproducing a large scale gradient problem in a small reactor is called","options":["scale-up","scale-down","scale-out","downstream processing"],"answer":1,"why":"It helps find the cause of poor performance."},
    ],
    theory: [
      {"marks":2,"q":"Write the equation for oxygen transfer rate and define its terms.","points":["OTR = kLa (C* - C)","kL is film coefficient","a is area per volume","C* is saturation DO","C is actual DO"],"more":{"what":"OTR gas to liquid","where":"In the fermenter","how":"The product of kLa and the driving force","real":"Sets the stirrer and air rate"}},
      {"marks":5,"q":"What are the parts of a stirred tank reactor?","points":["tank","shaft and motor","impeller","baffles","sparger","jacket or coil","ports for probes and feeds"],"more":{"what":"Main parts of an STR","where":"Industrial fermenters","how":"Each part gives mixing, aeration, heat control or sensing","real":"Antibiotic and protein production"}},
      {"marks":5,"q":"Describe the dynamic gassing out method for kLa.","points":["stop the air","DO falls with slope qO2 X","restart air","DO rises","dC/dt = kLa (C* - C) - qO2 X","plot to get kLa"],"more":{"what":"A live culture method for kLa and OUR","where":"Fermenter with DO probe","how":"Compare rise of DO after restarting aeration","real":"Process monitoring"}},
      {"marks":5,"q":"Explain Reynolds number and power number for a stirred tank.","points":["Re = rho N D squared over mu","limits 10 and 10,000","Np = P over rho N cubed D to the fifth","Rushton Np 5 to 6","P = Np rho N cubed D to the fifth"],"more":{"what":"Dimensionless numbers for stirring","where":"Baffled stirred tanks","how":"Re shows the flow regime and Np gives the power","real":"Motor sizing"}},
      {"marks":10,"q":"Explain heat generation and control in a fermenter, with the main sensors and control modes.","points":["metabolic heat 460 kJ per mol O2","stirrer heat","Q = U A delta T","jacket and coil","Pt100, pH, DO and foam probes","on off and PID control","antifoam"],"more":{"what":"Heat balance and control","where":"Fermentation plants","how":"Calculate load, find area, install sensors and loops","real":"Consistent product quality"}},
      {"marks":10,"q":"Discuss scale-up criteria and derive the stirrer speed for constant P over V from 10 L to 1000 L.","points":["criteria P over V, kLa, tip speed, mixing time, Re","V proportional to D cubed","P over V proportional to N cubed D squared","N2 = N1 (D1 over D2) to the two thirds","D ratio 4.64","N2 = 0.359 N1","effects on other quantities","scale-down"],"more":{"what":"Moving a process to a larger vessel","where":"Pilot and production plants","how":"Hold one criterion constant and check the others","real":"Technology transfer"}},
    ],
  },
};
