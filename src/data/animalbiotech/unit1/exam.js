// Unit 1 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'ab-u1-exam',
  title: 'Exam: Unit 1',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"Who first grew frog nerve fibres in a lymph clot in 1907?","options":["Alexis Carrel","Ross Harrison","Harry Eagle","Leonard Hayflick"],"answer":1,"why":"The start of tissue culture."},
      {"q":"The first defined synthetic culture medium (1955) was made by","options":["Harry Eagle","Theodore Puck","George Gey","Thomas Earle"],"answer":0,"why":"Eagle's basal medium."},
      {"q":"Which is an advantage of animal cell culture?","options":["Keeps all tissue signals","Needs no sterile work","Is cheaper than bacteria","Controlled and reproducible environment"],"answer":3,"why":"Defined conditions."},
      {"q":"A HEPA filter removes particles of 0.3 micrometre with an efficiency of","options":["90 percent","50 percent","99.97 percent","100 percent exactly"],"answer":2,"why":"Standard HEPA rating."},
      {"q":"A CO2 incubator is normally set at","options":["25 °C and 5 percent CO2","37 °C and 5 percent CO2","37 °C and 20 percent CO2","30 °C and 0 percent CO2"],"answer":1,"why":"Warm and humid with CO2."},
      {"q":"Which hood protects the worker as well as the culture?","options":["Class II biosafety cabinet","Horizontal laminar flow hood","Chemical fume hood","Open bench"],"answer":0,"why":"Air is drawn in and filtered."},
      {"q":"Heat-sensitive media are sterilised by","options":["Autoclaving","Boiling","Dry heat","0.22 micrometre filtration"],"answer":3,"why":"Heat destroys vitamins."},
      {"q":"Bicarbonate buffer in the medium works together with","options":["HEPES","Phenol red","5 percent CO2","Glutamine"],"answer":2,"why":"CO2 forms carbonic acid."},
      {"q":"The usual serum added to a medium is","options":["50 percent horse serum","10 percent foetal bovine serum","1 percent human serum","100 percent plasma"],"answer":1,"why":"Common supplement."},
      {"q":"Phenol red turns yellow when the medium is","options":["Acidic","Alkaline","Neutral","Frozen"],"answer":0,"why":"Typical of bacterial growth."},
      {"q":"The Hayflick limit for human fibroblasts is about","options":["5 doublings","500 doublings","Unlimited","50 doublings"],"answer":3,"why":"Finite cell line."},
      {"q":"Which line comes from a monkey kidney?","options":["HeLa","CHO","Vero","L cells"],"answer":2,"why":"African green monkey."},
      {"q":"Which is a feature of continuous cell lines?","options":["Diploid chromosome number always","Loss of contact inhibition","Anchorage dependence only","Limited life"],"answer":1,"why":"Transformed cells."},
      {"q":"Mycoplasma contamination is typically","options":["Not turbid and passes a 0.45 micrometre filter","Seen as clear cloudiness","Killed by penicillin","Visible in a normal microscope"],"answer":0,"why":"Wall-free and very small."},
      {"q":"The usual cryoprotectant for freezing cells is","options":["50 percent ethanol","Sodium chloride","Trypsin","10 percent DMSO"],"answer":3,"why":"Prevents damaging ice."},
    ],
    theory: [
      {"marks":2,"q":"What is a primary culture?","points":["culture made directly from tissue","by explant or enzymatic disaggregation","limited life","becomes a cell line at first subculture"],"more":{"what":"Start of a culture.","where":"Lab.","how":"Tissue to dish.","real":"Source of cell lines."}},
      {"marks":5,"q":"Write the history of animal cell culture with the main dates.","points":["1907 Harrison frog nerve","1912 Carrel chick heart","1943 L cells","1949 Enders polio","1951 HeLa","1955 Eagle medium","1961 Hayflick limit"],"more":{"what":"Timeline.","where":"Biotech history.","how":"Chronological.","real":"Led to vaccines."}},
      {"marks":5,"q":"Describe the laminar flow hood and the CO2 incubator.","points":["HEPA filtered layered air","99.97 percent at 0.3 micrometre","Class II protects worker","incubator 37 °C, 5 percent CO2, humid","bicarbonate pH 7.4"],"more":{"what":"Basic equipment.","where":"Culture lab.","how":"Air flow and heating.","real":"Keeps sterility and pH."}},
      {"marks":5,"q":"Compare natural and synthetic media and explain the use of serum and serum-free media.","points":["natural variable","synthetic defined MEM DMEM F12","serum growth factors and attachment","drawbacks batch variation and virus risk","serum-free insulin transferrin selenium"],"more":{"what":"Culture media.","where":"Lab and industry.","how":"Mix and supplement.","real":"CHO antibody production."}},
      {"marks":10,"q":"Distinguish finite and continuous cell lines and describe HeLa, Vero and CHO. How are cell lines characterised?","points":["finite: limited, diploid, contact inhibited, Hayflick","continuous: immortal, aneuploid, tumour","HeLa cervical 1951","Vero monkey kidney 1962","CHO hamster 1957","karyotype, STR, isoenzymes, mycoplasma"],"more":{"what":"Cell lines.","where":"Research and industry.","how":"From primary culture.","real":"Vaccines and antibodies."}},
      {"marks":10,"q":"Discuss contamination in cell culture and describe cryopreservation and cell banks.","points":["bacteria cloudy and acid","fungi filaments","mycoplasma hidden, DAPI PCR","prevention","DMSO 10 percent, 1 °C per min, liquid nitrogen -196 °C","fast thaw","master and working banks"],"more":{"what":"Quality and storage.","where":"Culture and manufacturing labs.","how":"Detect, prevent, freeze.","real":"Biopharma banks."}},
    ],
  },
};
