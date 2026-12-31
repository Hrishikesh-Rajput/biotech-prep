// Unit 1 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'ib-u1-exam',
  title: 'Exam: Unit 1',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"Buchner showed in 1897 that","options":["only living yeast ferments","a cell-free yeast extract can ferment sugar","fermentation needs light","bacteria cause all fermentation"],"answer":1,"why":"Enzymes in the extract did the work."},
      {"q":"The first recombinant drug approved in 1982 was","options":["human insulin","growth hormone","interferon","penicillin"],"answer":0,"why":"Made in E. coli."},
      {"q":"In strain improvement the correct order of one cycle is","options":["select, mutate, preserve","screen, ferment, sell","isolate, dry, pack","mutate, screen, select"],"answer":3,"why":"Then repeat."},
      {"q":"Screening that measures yield in shake flasks is","options":["primary screening","isolation","secondary screening","preservation"],"answer":2,"why":"Primary screening is a quick qualitative test."},
      {"q":"A fed-batch fermentation is used to","options":["avoid all sterilisation","avoid substrate inhibition and overflow metabolism","run for years","remove products continuously"],"answer":1,"why":"Feed is added without removing broth."},
      {"q":"In a chemostat at steady state the specific growth rate equals","options":["the dilution rate D","the flow rate F","the volume V","zero"],"answer":0,"why":"D = F / V."},
      {"q":"With F = 2 L per hour and V = 10 L the dilution rate is","options":["5 per hour","20 per hour","0.5 per hour","0.2 per hour"],"answer":3,"why":"F divided by V."},
      {"q":"A reactor with a draft tube and no impeller is the","options":["stirred tank","packed bed","airlift reactor","photobioreactor"],"answer":2,"why":"Gas rising in the riser drives circulation."},
      {"q":"Molasses contains roughly","options":["5 percent sugar","50 percent sugar","95 percent sugar","no sugar"],"answer":1,"why":"Mostly sucrose."},
      {"q":"Corn steep liquor is valued mainly as a","options":["nitrogen and vitamin source","pure carbon source","solvent","antifoam"],"answer":0,"why":"Rich in amino acids and vitamins."},
      {"q":"Whey is useful as a feedstock because it contains","options":["cellulose","starch","sucrose only","lactose"],"answer":3,"why":"About 5 percent lactose."},
      {"q":"Air entering a fermenter is sterilised by","options":["boiling","UV lamps only","filters of about 0.2 micrometre pore size","alcohol spray"],"answer":2,"why":"Depth or membrane filters."},
      {"q":"For constant P/V in a geometrically similar tank, N2 equals","options":["N1 x (D2 / D1)","N1 x (D1 / D2) to the power 2/3","N1 x D1 x D2","N1 / 2"],"answer":1,"why":"Because P/V is proportional to N cubed D squared."},
      {"q":"The usual first step in downstream processing is","options":["separating cells from broth","chromatography","drying","packaging"],"answer":0,"why":"Centrifugation or filtration."},
      {"q":"If six steps each recover 90 percent, overall yield is about","options":["90 percent","60 percent","10 percent","53 percent"],"answer":3,"why":"0.9 to the power 6."},
    ],
    theory: [
      {"marks":2,"q":"List four traits of a good industrial strain.","points":["high yield","fast growth","genetic stability","cheap medium","safe"],"more":{"what":"A strain used in a factory.","where":"Fermentation plants.","how":"Chosen by screening and improved by mutation.","real":"Antibiotic and enzyme production."}},
      {"marks":5,"q":"Describe the strain improvement cycle with examples.","points":["collect isolates","primary screening","secondary screening","mutagen UV or NTG","select best","repeat","protoplast fusion","recombinant methods","penicillium example"],"more":{"what":"Raising yield of a strain.","where":"Pharmaceutical and food industries.","how":"Mutate, screen, select, repeat.","real":"Penicillin titre rose from milligrams to tens of grams per litre."}},
      {"marks":5,"q":"Compare batch, fed-batch and continuous fermentation.","points":["closed","feed added","D = F / V","inhibition","contamination","examples","steady state"],"more":{"what":"Three ways to run a fermenter.","where":"Industry plants.","how":"Differ in feeding and harvest.","real":"Baker's yeast fed-batch; single cell protein continuous."}},
      {"marks":5,"q":"Discuss molasses, corn steep liquor, whey and agro waste as feedstocks.","points":["molasses 50 percent sugar","CSL N and vitamins","whey lactose","lignocellulose pretreatment","cost","supply","variability"],"more":{"what":"Cheap raw materials for media.","where":"Ethanol, yeast, citric acid, antibiotics.","how":"Chosen on cost and availability.","real":"Penicillin medium with CSL."}},
      {"marks":10,"q":"Explain sterilization, process control and scale-up in industrial fermentation.","points":["121 C 15 to 30 min","HTST 140 C","air filters 0.2 micrometre","sensor controller actuator loop","pH DO temperature foam","scale-up criteria","constant P/V N2 = N1 (D1/D2) power 2/3","example 600 to 129 rpm"],"more":{"what":"Keeping the process pure and controlled.","where":"Large fermentation plants.","how":"Steam, filters, feedback loops and pilot plants.","real":"Avoids lost batches."}},
      {"marks":10,"q":"Describe downstream processing and explain why purity affects cost.","points":["separation","concentration","purification","polishing","examples ethanol citric acid penicillin protein","grades technical food pharma","overall yield product of steps","0.9 power 6 = 0.53","20 percent to over half cost"],"more":{"what":"Recovery of product from broth.","where":"After the fermenter.","how":"A train of unit operations.","real":"Biopharmaceutical plants."}},
    ],
  },
};
