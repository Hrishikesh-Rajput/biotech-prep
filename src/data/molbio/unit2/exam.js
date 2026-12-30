// Unit 2 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'mb-u2-exam',
  title: 'Exam: Unit 2',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"Meselson and Stahl used which isotope to make heavy DNA?","options":["phosphorus-32","sulphur-35","nitrogen-15","carbon-14"],"answer":2,"why":"The bands were separated in CsCl."},
      {"q":"After one generation in N-14, the DNA shows","options":["one heavy band","one intermediate band","two bands","one light band"],"answer":1,"why":"This rejects conservative replication."},
      {"q":"The enzyme that unwinds DNA is","options":["helicase","ligase","primase","nuclease"],"answer":0,"why":"It uses ATP."},
      {"q":"Primers in cells are made of","options":["DNA","protein","lipid","RNA"],"answer":3,"why":"Primase makes them."},
      {"q":"Gyrase is a","options":["polymerase","helicase","topoisomerase","ligase"],"answer":2,"why":"It adds negative supercoils."},
      {"q":"Which removes primers in E. coli?","options":["DNA polymerase III","DNA polymerase I","ligase","SSB"],"answer":1,"why":"It has 5' to 3' exonuclease activity."},
      {"q":"The E. coli origin is called","options":["oriC","TATA","Ter","CEN"],"answer":0,"why":"DnaA binds there."},
      {"q":"Telomerase is a","options":["RNA polymerase","helicase","protease","reverse transcriptase"],"answer":3,"why":"It copies its RNA into DNA."},
      {"q":"Eukaryotic replication happens in","options":["G1 phase","M phase","S phase","G0"],"answer":2,"why":"Origins are licensed in G1."},
      {"q":"A base change that creates a stop codon is","options":["missense","nonsense","silent","frameshift"],"answer":1,"why":"The protein is shortened."},
      {"q":"UV light mainly causes","options":["thymine dimers","trisomy","deamination of thymine","splicing"],"answer":0,"why":"Adjacent pyrimidines join."},
      {"q":"The sickle cell change in beta globin is","options":["Val to Glu","Lys to Arg","Gly to Ala","Glu to Val"],"answer":3,"why":"One base changes."},
      {"q":"Xeroderma pigmentosum is a defect in","options":["mismatch repair","translation","nucleotide excision repair","telomerase"],"answer":2,"why":"UV damage is not removed."},
      {"q":"Who discovered jumping genes?","options":["Rosalind Franklin","Barbara McClintock","Gertrude Elion","Martha Chase"],"answer":1,"why":"She studied maize."},
      {"q":"The bacterial protein central to recombination is","options":["RecA","DnaA","LacI","Rho"],"answer":0,"why":"Rad51 is the eukaryotic relative."},
    ],
    theory: [
      {"marks":5,"q":"What is the end replication problem and how is it solved?","points":["lagging strand gap","shortening","telomerase","repeats"],"more":{"what":"Linear DNA ends shorten at each copy.","where":"At telomeres of eukaryotic chromosomes.","how":"Telomerase extends the 3' overhang using its RNA template.","real":"Telomerase is a cancer drug target."}},
      {"marks":5,"q":"Classify mutations with examples.","points":["substitution","silent, missense, nonsense","frameshift","chromosomal"],"more":{"what":"Lasting changes in DNA sequence.","where":"In body cells or germ cells.","how":"Errors or mutagens change the bases.","real":"Penicillin strain improvement and disease diagnosis."}},
      {"marks":5,"q":"Write a note on transposons.","points":["McClintock","cut and paste","retrotransposons","effects"],"more":{"what":"DNA elements that move within a genome.","where":"Found in nearly all organisms.","how":"Transposase moves DNA or an RNA copy is reverse transcribed.","real":"Gene tagging and spread of antibiotic resistance."}},
      {"marks":10,"q":"Describe the Meselson and Stahl experiment.","points":["N-15 growth","shift to N-14","CsCl centrifugation","band results","conclusion"],"more":{"what":"A test showing that DNA replication is semi-conservative.","where":"Done with E. coli in 1958.","how":"Heavy and light DNA were separated by density.","real":"Isotope labelling is used to follow DNA synthesis."}},
      {"marks":10,"q":"Explain the mechanism of replication in prokaryotes.","points":["initiation at oriC","helicase, SSB, primase","leading and lagging","primer removal","termination"],"more":{"what":"Accurate copying of the circular chromosome.","where":"In the bacterial cytoplasm before division.","how":"A replisome at each of two forks extends new strands 5' to 3'.","real":"Quinolone antibiotics block this process."}},
      {"marks":10,"q":"Describe DNA repair mechanisms.","points":["direct","base excision","nucleotide excision","mismatch","double-strand break"],"more":{"what":"Systems that find and correct DNA damage.","where":"In all cells.","how":"Most cut out the fault and copy the good strand.","real":"PARP inhibitors and CRISPR editing."}},
    ],
  },
};
