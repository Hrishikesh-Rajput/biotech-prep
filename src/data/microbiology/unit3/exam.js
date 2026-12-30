// Unit 3 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'mc-u3-exam',
  title: 'Exam: Unit 3',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"Viruses contain","options":["both ribosomes and DNA","only lipids","a nucleus","DNA or RNA"],"answer":3,"why":"One type of genome in the virion."},
      {"q":"The protein coat of a virus is the","options":["capsule","cell wall","capsid","pilus"],"answer":2,"why":"Built of capsomeres."},
      {"q":"A viral envelope comes from","options":["the capsid","host membranes","bacterial walls","the medium"],"answer":1,"why":"Gained on release."},
      {"q":"Tobacco mosaic disease was first shown to pass filters by","options":["Ivanovsky","Koch","Fleming","Gram"],"answer":0,"why":"In 1892."},
      {"q":"The integrated phage DNA is called a","options":["plasmid","capsid","virion","prophage"],"answer":3,"why":"Found in lysogens."},
      {"q":"Which phage can be lysogenic?","options":["T4","T2","lambda","T6"],"answer":2,"why":"Lambda does both."},
      {"q":"Burst size means","options":["cell diameter","phages released per cell","genome size","time of infection"],"answer":1,"why":"Measured after lysis."},
      {"q":"Viroids are","options":["naked circular RNA","proteins","enveloped DNA viruses","bacteria"],"answer":0,"why":"They infect plants."},
      {"q":"Prions lack","options":["amino acids","structure","any protein","nucleic acid"],"answer":3,"why":"They are protein only."},
      {"q":"Fungal cell walls contain","options":["peptidoglycan","cellulose only","chitin","lipopolysaccharide"],"answer":2,"why":"Also glucans."},
      {"q":"Yeast usually reproduces by","options":["binary fission only","budding","conjugation","lysis"],"answer":1,"why":"A small bud forms."},
      {"q":"Agar is obtained from","options":["red algae","brown algae","fungi","protozoa"],"answer":0,"why":"From Gelidium and Gracilaria."},
      {"q":"Cyanobacteria are","options":["eukaryotic algae","fungi","protozoa","prokaryotes"],"answer":3,"why":"No nucleus."},
      {"q":"Malaria is caused by","options":["Entamoeba","Giardia","Plasmodium","Paramecium"],"answer":2,"why":"Spread by mosquitoes."},
      {"q":"Paramecium moves by","options":["flagella","cilia","pseudopodia","gliding only"],"answer":1,"why":"It is a ciliate."},
    ],
    theory: [
      {"marks":2,"q":"What is a prion?","points":["misfolded protein","no nucleic acid"],"more":{"what":"An infectious protein.","where":"Mainly affects nerve tissue.","how":"It makes normal protein misfold.","real":"Surgical and food safety."}},
      {"marks":5,"q":"Write the characteristics of fungi.","points":["eukaryote","chitin","absorption","hyphae","spores"],"more":{"what":"Absorptive eukaryotes.","where":"Soil, food and hosts.","how":"Digest outside then absorb.","real":"Antibiotics and fermentation."}},
      {"marks":5,"q":"Give the economic importance of algae.","points":["oxygen","gels","food","fuel","blooms"],"more":{"what":"Photosynthetic aquatic organisms.","where":"Water bodies.","how":"Fix carbon using light.","real":"Agar and alginate."}},
      {"marks":5,"q":"Classify protozoa by movement.","points":["amoeboid","flagellate","ciliate","apicomplexan"],"more":{"what":"Single-celled eukaryotes grouped by motion.","where":"Water and hosts.","how":"Pseudopodia, flagella, cilia or none.","real":"Disease diagnosis."}},
      {"marks":10,"q":"Explain the lytic and lysogenic cycles.","points":["attachment","penetration","synthesis","assembly","lysis","prophage","induction"],"more":{"what":"Two ways a phage can multiply or persist.","where":"Inside bacteria.","how":"Either destroys the cell or integrates into its DNA.","real":"Cloning vectors and toxin genes."}},
      {"marks":10,"q":"Describe the general structure and classification of viruses.","points":["genome","capsid","envelope","symmetry","Baltimore"],"more":{"what":"Non-cellular infectious particles.","where":"Infect all kinds of life.","how":"Grouped by genome, shape and replication.","real":"Vaccines and gene therapy."}},
    ],
  },
};
