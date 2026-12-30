// Unit 3 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'ge-u3-exam',
  title: 'Exam: Unit 3',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"A change of a purine to another purine is called a","options":["transversion","frameshift","nonsense mutation","transition"],"answer":3,"why":"A to G or G to A."},
      {"q":"The sickle-cell mutation GAG to GUG changes glutamic acid to valine and is a","options":["silent mutation","nonsense mutation","missense mutation","frameshift"],"answer":2,"why":"A different amino acid is coded."},
      {"q":"A mutation that turns an amino acid codon into UAA, UAG or UGA is","options":["silent","nonsense","missense","neutral"],"answer":1,"why":"It creates a stop codon."},
      {"q":"Deleting two bases from a gene causes","options":["a frameshift","a silent change","a transition only","no change in reading frame"],"answer":0,"why":"All downstream codons change."},
      {"q":"A crossover inside a paracentric inversion loop gives","options":["only normal chromatids","two duplication-deficiency chromatids","a ring chromosome","a dicentric bridge and an acentric fragment"],"answer":3,"why":"The centromere is not inside the loop."},
      {"q":"Karyotype 47,XXY is","options":["Turner syndrome","Down syndrome","Klinefelter syndrome","Edwards syndrome"],"answer":2,"why":"A male with an extra X."},
      {"q":"Acridine orange and proflavin mainly cause","options":["thymine dimers","frameshift mutations","double-strand breaks only","C to U deamination"],"answer":1,"why":"They intercalate between base pairs."},
      {"q":"Rat liver extract (S9) is added in the Ames test to","options":["activate pro-mutagens","kill the bacteria","supply histidine","stop DNA repair"],"answer":0,"why":"Liver P450 enzymes convert them."},
      {"q":"In the Ames test a chemical is mutagenic if it increases","options":["His minus colonies only","plate size","bacterial pigment","His plus revertant colonies"],"answer":3,"why":"Counted against the control."},
      {"q":"The enzyme that splits thymine dimers using visible light is","options":["MutH","DNA ligase","photolyase","RecA"],"answer":2,"why":"It is absent in humans."},
      {"q":"In E. coli mismatch repair the new strand is recognised because it is","options":["methylated at CpG","unmethylated at GATC","nicked by UvrC","coated with RecA"],"answer":1,"why":"Dam methylase acts after replication."},
      {"q":"Xeroderma pigmentosum is caused by a defect in","options":["nucleotide excision repair","mismatch repair","base excision repair","homologous recombination"],"answer":0,"why":"Patients are very sensitive to sunlight."},
      {"q":"An element with terminal inverted repeats and only a transposase gene is a/an","options":["composite transposon","non-composite transposon","retrovirus","IS element"],"answer":3,"why":"IS1 and IS10 are examples."},
      {"q":"The Ds element of maize moves only when","options":["the cell divides","it is replicated","Ac supplies transposase","UV light is present"],"answer":2,"why":"Ds is non-autonomous."},
      {"q":"Staggered cuts in the target DNA during transposition give rise to","options":["inverted repeats inside the element","direct repeats flanking the element","a resolvase","an RNA copy"],"answer":1,"why":"The gap is filled by DNA polymerase."},
    ],
    theory: [
      {"marks":2,"q":"Differentiate silent, missense and nonsense mutations.","points":["silent keeps the same amino acid","missense gives a different amino acid","nonsense creates a stop codon","code degeneracy","sickle-cell example"],"more":{"what":"Types of base-substitution effect.","where":"In coding DNA.","how":"Codon change is compared with the amino acid made.","real":"Sickle-cell disease and thalassaemia."}},
      {"marks":5,"q":"Explain spontaneous mutation mechanisms.","points":["tautomeric shift gives mispairing","depurination gives AP site","deamination of C to U and 5-methyl C to T","oxidative damage 8-oxoG","replication slippage","transposons"],"more":{"what":"Changes without added mutagen.","where":"During normal replication and metabolism.","how":"Chemical instability and copying errors alter bases.","real":"CpG hot spots and repeat expansion disease."}},
      {"marks":5,"q":"Describe the Ames test and its significance.","points":["His minus Salmonella TA98 TA100","chemical plus S9","soft agar with trace histidine","minimal agar 37 C 48 h","count revertants against control","two-fold rise with dose","about 90 percent of carcinogens positive"],"more":{"what":"A bacterial reversion test for mutagens.","where":"Testing labs for chemicals.","how":"Revertants grow only if the chemical mutates the gene back.","real":"Screening drugs, additives and pesticides."}},
      {"marks":5,"q":"Compare cut-and-paste and replicative transposition.","points":["transposase cuts ends","cut-and-paste leaves donor break","replicative forms cointegrate","resolvase","copy number unchanged versus plus one","Tn10 versus Tn3"],"more":{"what":"Two DNA transposition routes.","where":"In bacterial and eukaryotic genomes.","how":"The element is moved or copied.","real":"Spread of antibiotic resistance."}},
      {"marks":10,"q":"Describe the structural chromosomal mutations and their meiotic effects.","points":["deletion and loop","duplication and Bar eye","paracentric inversion dicentric and acentric","pericentric duplication-deficiency","reciprocal translocation quadrivalent","Robertsonian translocation","semisterility","examples"],"more":{"what":"Changes in chromosome structure.","where":"In germline and somatic cells.","how":"Breakage and wrong rejoining change gene dosage or position.","real":"Cri-du-chat, Philadelphia chromosome, familial Down syndrome."}},
      {"marks":10,"q":"Describe the DNA repair pathways with the lesion repaired by each.","points":["photolyase and MGMT","BER glycosylase APE1 Pol beta ligase","NER UvrABC and XP","MMR MutS MutL MutH GATC","HR with Rad51 and NHEJ with Ku","SOS with RecA and LexA","diseases"],"more":{"what":"Cell systems that correct DNA damage.","where":"In all cells.","how":"Each pathway detects a lesion type, removes it and refills the gap.","real":"Cancer therapy, XP and Lynch syndrome, genome editing."}},
    ],
  },
};
