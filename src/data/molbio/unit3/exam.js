// Unit 3 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'mb-u3-exam',
  title: 'Exam: Unit 3',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"The bacterial factor that recognises promoters is","options":["rho","Tus","RecA","sigma"],"answer":3,"why":"It joins the core enzyme."},
      {"q":"The Pribnow box consensus is","options":["TTGACA","AAUAAA","TATAAT","GGGCGG"],"answer":2,"why":"It lies near -10."},
      {"q":"RNA polymerase differs from DNA polymerase because it","options":["makes DNA","needs no primer","reads 5' to 3' on the template","uses dNTPs"],"answer":1,"why":"It can start a chain."},
      {"q":"Rho-independent termination needs","options":["a hairpin followed by U residues","a stop codon","a poly-A tail","helicase DnaB"],"answer":0,"why":"The weak U-A pairs let go."},
      {"q":"An mRNA carrying several genes is","options":["monocistronic","heterogeneous","spliced","polycistronic"],"answer":3,"why":"Common in bacteria."},
      {"q":"mRNA in eukaryotes is made by","options":["RNA polymerase I","RNA polymerase III","RNA polymerase II","primase"],"answer":2,"why":"Pol I makes rRNA."},
      {"q":"tRNA is made by","options":["RNA polymerase I","RNA polymerase III","RNA polymerase II","reverse transcriptase"],"answer":1,"why":"It also makes 5S rRNA."},
      {"q":"Alpha-amanitin most strongly blocks","options":["Pol II","Pol I","bacterial polymerase","DNA polymerase"],"answer":0,"why":"It comes from the death cap."},
      {"q":"The 5' cap contains","options":["poly-A","uracil only","a ribosome","7-methylguanosine"],"answer":3,"why":"It is joined 5' to 5'."},
      {"q":"Introns usually begin and end with","options":["AG and GU","AUG and UAA","GU and AG","AA and TT"],"answer":2,"why":"The splice site rule."},
      {"q":"The complex that splices pre-mRNA is the","options":["ribosome","spliceosome","proteasome","replisome"],"answer":1,"why":"It contains snRNPs."},
      {"q":"ADAR converts","options":["adenosine to inosine","cytidine to uridine","uridine to cytidine","guanosine to adenosine"],"answer":0,"why":"A form of RNA editing."},
      {"q":"ApoB-48 arises from","options":["a second gene","DNA mutation","protein splicing","RNA editing"],"answer":3,"why":"C to U makes a stop codon."},
      {"q":"Rifampicin binds","options":["the 30S subunit","DNA gyrase","the beta subunit of bacterial RNA polymerase","peptidoglycan"],"answer":2,"why":"It treats tuberculosis."},
      {"q":"Actinomycin D works by","options":["binding sigma","binding DNA","cutting RNA","blocking ATP synthase"],"answer":1,"why":"It intercalates."},
    ],
    theory: [
      {"marks":5,"q":"Describe the structure of a bacterial promoter.","points":["-35","-10","+1","sigma"],"more":{"what":"A DNA sequence that directs where transcription starts.","where":"Upstream of bacterial genes.","how":"Sigma recognises two conserved boxes.","real":"T7 and tac promoters in vectors."}},
      {"marks":5,"q":"Compare the three eukaryotic RNA polymerases.","points":["products","location","amanitin sensitivity"],"more":{"what":"Three enzymes dividing the work of transcription.","where":"Nucleolus for Pol I; nucleoplasm for II and III.","how":"Each needs its own factors and promoters.","real":"Amanitin is used to study them."}},
      {"marks":5,"q":"What is alternative splicing?","points":["exon skipping","alternative sites","isoforms","regulation"],"more":{"what":"Joining exons in different ways.","where":"Common in human tissues.","how":"Regulatory proteins choose splice sites.","real":"Antibodies switch from membrane to secreted form."}},
      {"marks":5,"q":"Write a note on inhibitors of transcription.","points":["rifampicin","actinomycin D","alpha-amanitin"],"more":{"what":"Chemicals that stop RNA synthesis.","where":"Act on the polymerase or the DNA.","how":"They block binding, movement or RNA exit.","real":"Tuberculosis and cancer treatment."}},
      {"marks":10,"q":"Explain transcription in prokaryotes.","points":["promoter","sigma","initiation","elongation","two kinds of termination"],"more":{"what":"Making RNA from a DNA template.","where":"In the bacterial cytoplasm.","how":"The holoenzyme opens DNA, extends RNA and stops at a terminator.","real":"Controlling promoters in protein production."}},
      {"marks":10,"q":"Describe post-transcriptional processing of eukaryotic mRNA.","points":["capping","polyadenylation","splicing","spliceosome","export"],"more":{"what":"Changes that make a mature mRNA.","where":"In the nucleus, mostly during transcription.","how":"A cap is added, the 3' end cut and tailed, introns removed.","real":"mRNA vaccine design and splice-switching drugs."}},
    ],
  },
};
