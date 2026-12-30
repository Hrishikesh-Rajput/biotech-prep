// Unit 2 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'gx-u2-exam',
  title: 'Exam: Unit 2',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"T4 DNA ligase joins DNA ends by forming","options":["hydrogen bonds","peptide bonds","phosphodiester bonds","glycosidic bonds"],"answer":2,"why":"It needs ATP and joins 3' OH to 5' phosphate."},
      {"q":"Alkaline phosphatase is used on the cut vector to","options":["add phosphates","prevent self-ligation","cut the insert","denature DNA"],"answer":1,"why":"It removes 5' phosphates."},
      {"q":"In blue-white screening a white colony shows","options":["an insert in lacZ alpha","no plasmid","intact beta-galactosidase","a mutation in ampR only"],"answer":0,"why":"Insertional inactivation of lacZ alpha."},
      {"q":"The substrate cleaved to give a blue colour is","options":["IPTG","ampicillin","ONPG only","X-gal"],"answer":3,"why":"beta-galactosidase cuts X-gal."},
      {"q":"A cDNA library differs from a genomic library in lacking","options":["poly-A","vectors","introns","clones"],"answer":2,"why":"It is made from processed mRNA."},
      {"q":"The primer used to start cDNA synthesis from mRNA is usually","options":["oligo-dA","oligo-dT","random 100-mer of DNA only","a restriction site"],"answer":1,"why":"It pairs with the poly-A tail."},
      {"q":"Library size is N = ","options":["ln(1 - P) / ln(1 - f)","ln(P) / ln(f)","P x f","1 / (P + f)"],"answer":0,"why":"f is insert size divided by genome size."},
      {"q":"Taq polymerase is obtained from","options":["Escherichia coli","Pyrococcus furiosus","Bacillus subtilis","Thermus aquaticus"],"answer":3,"why":"It is heat stable and lacks proofreading."},
      {"q":"After 10 cycles of ideal PCR one template gives","options":["100 copies","20 copies","1,024 copies","10,000 copies"],"answer":2,"why":"2^10 = 1,024."},
      {"q":"The extension step in PCR is usually at","options":["94 °C","72 °C","55 °C","37 °C"],"answer":1,"why":"Taq optimum."},
      {"q":"In qPCR a lower Ct value means","options":["more starting template","less starting template","no template","a failed reaction"],"answer":0,"why":"The signal crosses the threshold earlier."},
      {"q":"Colony hybridization was first described by","options":["Benton and Davis","Southern","Sanger","Grunstein and Hogness"],"answer":3,"why":"Published in 1975."},
      {"q":"Lambda gt11 expression libraries are screened with","options":["restriction enzymes","X-gal only","antibodies","ligase"],"answer":2,"why":"The clone must make the protein."},
      {"q":"The PAM for Streptococcus pyogenes Cas9 is","options":["5'-TTAA-3'","5'-NGG-3'","5'-GAATTC-3'","5'-AUG-3'"],"answer":1,"why":"It lies next to the 20 nt target."},
      {"q":"Error-prone repair of a Cas9 break is","options":["NHEJ","HDR","mismatch repair only","photoreactivation"],"answer":0,"why":"It makes indels that can knock out a gene."},
    ],
    theory: [
      {"marks":2,"q":"What is blue-white screening?","points":["lacZ alpha","X-gal","IPTG","insert breaks lacZ","white recombinant"],"more":{"what":"A colour screen for recombinant clones.","where":"On plates with X-gal and IPTG.","how":"Insert in MCS inactivates beta-galactosidase.","real":"Quick check in routine cloning."}},
      {"marks":5,"q":"Describe the steps of cloning a gene into a plasmid vector.","points":["digest","dephosphorylate","ligate","transform","select","screen","confirm"],"more":{"what":"Insert DNA into a vector and grow it in a host.","where":"In E. coli.","how":"Restriction enzymes, T4 ligase, CaCl2 heat shock, antibiotic, blue-white.","real":"Producing cloned genes and proteins."}},
      {"marks":5,"q":"Compare genomic and cDNA libraries.","points":["source","introns","tissue dependence","vector","uses","library size"],"more":{"what":"Two types of gene library.","where":"Genome or mRNA of a tissue.","how":"Partial digest versus reverse transcription.","real":"Gene isolation and expression studies."}},
      {"marks":5,"q":"Explain how a clone is identified from a library by hybridization or antibodies.","points":["replica","lysis","denature","probe","detection","antibody screening","confirm"],"more":{"what":"Screening a library.","where":"Colonies or plaques on membranes.","how":"Labelled probe or antibody binds the target.","real":"Isolating a particular gene."}},
      {"marks":10,"q":"Explain PCR with its steps, requirements and variants.","points":["primers","Taq","denature","anneal","extend","2^n","RT-PCR","qPCR","nested","multiplex","inverse"],"more":{"what":"In vitro amplification of DNA.","where":"In a thermocycler.","how":"Repeated heating and cooling cycles.","real":"Diagnosis, forensics and cloning."}},
      {"marks":10,"q":"Describe site-directed mutagenesis and CRISPR-Cas9 genome editing.","points":["mutagenic primer","DpnI","sgRNA","PAM NGG","double-strand break","NHEJ","HDR","applications"],"more":{"what":"Planned DNA changes.","where":"In plasmids or genomes.","how":"Primer extension or RNA-guided nuclease cutting.","real":"Protein engineering and gene therapy."}},
    ],
  },
};
