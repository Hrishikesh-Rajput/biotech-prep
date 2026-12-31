// Unit 1 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'en-u1-exam',
  title: 'Exam: Unit 1',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"Enzymes that cleave bonds using water belong to class","options":["lyases","hydrolases","ligases","transferases"],"answer":1,"why":"EC 3."},
      {"q":"1 international unit of enzyme activity converts","options":["1 micromole of substrate per minute","1 mole per second","1 mg per hour","1 millimole per day"],"answer":0,"why":"Katal is mole per second."},
      {"q":"Specific activity is expressed as","options":["units per mL","mg per unit","mol per second only","units per mg protein"],"answer":3,"why":"It measures purity."},
      {"q":"Recombinant chymosin replaces","options":["papain","trypsin","calf rennet","lysozyme"],"answer":2,"why":"For cheese making."},
      {"q":"A main reason microbes are the best source is","options":["they contain no enzymes","fast growth on cheap media","they need sunlight","they are not affected by pH"],"answer":1,"why":"Also seasonal independence and strain improvement."},
      {"q":"Which enzyme is typically intracellular?","options":["asparaginase","alpha-amylase from Bacillus","extracellular protease","secreted lipase"],"answer":0,"why":"Needs cell disruption."},
      {"q":"Lysozyme is used to break the walls of","options":["plant fibres only","viruses","human cells","bacteria"],"answer":3,"why":"It hydrolyses peptidoglycan."},
      {"q":"Streptomycin sulphate is added to extracts to","options":["stain proteins","disrupt cells","precipitate nucleic acids","increase pH"],"answer":2,"why":"It lowers viscosity."},
      {"q":"Large proteins elute first in","options":["ion exchange","gel filtration","affinity chromatography","HIC"],"answer":1,"why":"They cannot enter the pores."},
      {"q":"Crude 20 000 U in 1000 mg; final 10 000 U in 4 mg. The purification fold is","options":["125","50","2.5","500"],"answer":0,"why":"2500/20 = 125."},
      {"q":"In the same purification the percent yield is","options":["125","2500","20","50"],"answer":3,"why":"10 000 / 20 000 x 100."},
      {"q":"The initial rate is measured while substrate used is less than about","options":["90 percent","50 percent","10 percent","99 percent"],"answer":2,"why":"The curve is then linear."},
      {"q":"NADH is followed by absorbance at","options":["260 nm only","340 nm","595 nm","750 nm"],"answer":1,"why":"Epsilon is 6220 per M per cm."},
      {"q":"In a coupled assay the indicator enzyme should be","options":["in excess","rate limiting","inhibited","absent"],"answer":0,"why":"So the first enzyme controls the rate."},
      {"q":"Which is a common enzyme stabiliser?","options":["strong acid","detergent at high conc.","heavy metal","glycerol"],"answer":3,"why":"Used with cold storage."},
    ],
    theory: [
      {"marks":2,"q":"Define specific activity and give its unit.","points":["enzyme units per mg protein","U/mg","measure of purity","rises during purification"],"more":{"what":"Units of activity divided by protein mass.","where":"Used to follow purification.","how":"Divide total units by total protein mg.","real":"Quality control of enzyme products."}},
      {"marks":5,"q":"Classify enzymes into six classes with one example each.","points":["oxidoreductase","transferase","hydrolase","lyase","isomerase","ligase","EC number four parts","examples"],"more":{"what":"Enzyme Commission classification.","where":"Industry and research databases.","how":"Class by reaction type with EC a.b.c.d.","real":"Choosing an enzyme for a process."}},
      {"marks":5,"q":"Why are microbes the main source of industrial enzymes?","points":["fast growth","cheap media","high yield","no seasonal limit","genetic improvement","extremophiles","extracellular secretion"],"more":{"what":"Microbial enzyme production.","where":"Fermenters in industry.","how":"Grow microbes, secrete or release the enzyme.","real":"Detergent, food and textile enzymes."}},
      {"marks":5,"q":"Describe the extraction of an intracellular enzyme.","points":["harvest cells","disruption by bead mill or homogeniser","lysozyme","remove debris","remove nucleic acids","concentrate","cold buffer"],"more":{"what":"Release of enzyme from cells.","where":"Laboratory and plant.","how":"Break, clarify, treat nucleic acids, concentrate.","real":"Glucose isomerase and asparaginase recovery."}},
      {"marks":10,"q":"Describe the main methods of enzyme purification and explain the purification table with fold and yield calculation.","points":["salting out","solvent precipitation","ion exchange","gel filtration","affinity","HIC","table columns","fold = SA final / SA crude","yield = units final / units crude x 100","worked example"],"more":{"what":"Stepwise removal of other proteins.","where":"Laboratory and industry.","how":"Use cheap steps first then high-resolution steps, and record the table.","real":"Producing research and therapeutic enzymes."}},
      {"marks":10,"q":"Explain enzyme assays and stability: initial rate, coupled assays, stabilisers and storage.","points":["initial rate","substrate excess","continuous vs stopped assay","coupled assay","Beer-Lambert example","causes of inactivation","stabilisers","storage conditions"],"more":{"what":"Measuring activity and keeping it.","where":"Laboratory, clinic and industry.","how":"Take initial slope, convert to units, store with stabilisers.","real":"Glucose assay and storage of detergent enzymes."}},
    ],
  },
};
