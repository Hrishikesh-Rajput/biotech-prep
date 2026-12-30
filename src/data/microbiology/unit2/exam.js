// Unit 2 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'mc-u2-exam',
  title: 'Exam: Unit 2',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"An organism using light and CO2 is a","options":["chemoheterotroph","photoheterotroph","photoautotroph","chemoautotroph"],"answer":2,"why":"Like cyanobacteria."},
      {"q":"The usual solidifying agent in media is","options":["gelatin","agar","starch","cellulose"],"answer":1,"why":"Few bacteria digest it."},
      {"q":"MacConkey agar is","options":["selective and differential","only enriched","a liquid","sterile water"],"answer":0,"why":"Bile salts select; lactose differentiates."},
      {"q":"Autoclaving is usually done at","options":["100 °C and 1 atm","60 °C","200 °C steam","121 °C and 15 psi"],"answer":3,"why":"For about 15 minutes."},
      {"q":"Heat-sensitive liquids are sterilised by","options":["autoclaving","flaming","filtration","dry heat"],"answer":2,"why":"Through 0.22 micrometre filters."},
      {"q":"Pasteurisation","options":["kills all spores","reduces pathogens but does not sterilise","uses gamma rays only","needs 180 °C"],"answer":1,"why":"Spores survive."},
      {"q":"A countable plate usually has","options":["30 to 300 colonies","1 to 5","1000 to 3000","over 10000"],"answer":0,"why":"For statistical reliability."},
      {"q":"The phase with constant doubling is","options":["lag","stationary","death","log"],"answer":3,"why":"Also called exponential."},
      {"q":"Secondary metabolites are mostly formed in","options":["lag phase","early log phase","stationary phase","no phase"],"answer":2,"why":"Near or after the end of growth."},
      {"q":"Starting with 10 cells, after 3 generations there are","options":["30","80","60","13"],"answer":1,"why":"10 x 2 x 2 x 2."},
      {"q":"Turbidity is measured with a","options":["spectrophotometer","pH meter","autoclave","centrifuge"],"answer":0,"why":"Often at 600 nm."},
      {"q":"Viable count measures","options":["all cells","only dead cells","dry weight","living cells that form colonies"],"answer":3,"why":"Reported as CFU."},
      {"q":"Organisms that grow best at high temperature are","options":["psychrophiles","mesophiles","thermophiles","halophiles"],"answer":2,"why":"Thermus is one."},
      {"q":"Facultative anaerobes","options":["die in oxygen","grow with or without oxygen","need oxygen always","need no nutrients"],"answer":1,"why":"E. coli is one."},
      {"q":"Halophiles need","options":["high salt","high pressure only","darkness","no water"],"answer":0,"why":"Halobacterium is an example."},
    ],
    theory: [
      {"marks":2,"q":"Define generation time.","points":["time to double"],"more":{"what":"The time for a population to double.","where":"Measured in log phase.","how":"One division per cell.","real":"Planning fermentation time."}},
      {"marks":5,"q":"Classify microbes by nutrition.","points":["energy source","carbon source","four groups","examples"],"more":{"what":"Grouping by energy and carbon.","where":"All environments.","how":"Light or chemicals; CO2 or organic carbon.","real":"Designing media."}},
      {"marks":5,"q":"How is a pure culture obtained?","points":["aseptic technique","streak","spread","pour","dilution"],"more":{"what":"A culture of one organism.","where":"On solid media.","how":"Cells are separated into single colonies.","real":"Strain preservation."}},
      {"marks":5,"q":"Describe methods of measuring growth.","points":["direct count","plate count","turbidity","dry weight"],"more":{"what":"Ways to estimate numbers or mass.","where":"Labs and bioreactors.","how":"Counting, culturing, light or weighing.","real":"Milk and water testing."}},
      {"marks":10,"q":"Explain the bacterial growth curve.","points":["lag","log","stationary","death","graph","significance"],"more":{"what":"The pattern of a batch culture.","where":"In a closed vessel.","how":"Cells adapt, double, level off and die.","real":"Harvest timing."}},
      {"marks":10,"q":"Describe methods of sterilisation.","points":["moist heat","dry heat","filtration","radiation","chemicals"],"more":{"what":"Ways to remove all life.","where":"Labs, hospitals and industry.","how":"Each kills or removes microbes differently.","real":"Sterile medicines and instruments."}},
    ],
  },
};
