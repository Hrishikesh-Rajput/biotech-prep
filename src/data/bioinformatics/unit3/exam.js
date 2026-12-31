// Unit 3 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'bi-u3-exam',
  title: 'Exam: Unit 3',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"An open reading frame begins with a start codon and ends with","options":["a poly-A signal","a Shine-Dalgarno sequence","a branch point","an in-frame stop codon"],"answer":3,"why":"ORF runs from ATG to TAA, TAG or TGA in the same frame."},
      {"q":"By chance a stop codon is expected about once in every","options":["64 codons","3 codons","21 codons","100 codons"],"answer":2,"why":"3 stops among 64 codons gives 1 in about 21."},
      {"q":"Introns in eukaryotic genes usually begin with and end with","options":["AG and GT","GT and AG","AT and AC","AA and TT"],"answer":1,"why":"The GT-AG rule."},
      {"q":"In PROSITE syntax the pattern N-{P}-[ST]-{P} means","options":["N, any residue except P, S or T, any residue except P","N, P, S or T, any","N, only P, then S and T","N followed by P and S"],"answer":0,"why":"Braces exclude, brackets allow."},
      {"q":"A peptide A-V-K with hydropathy values 1.8, 4.2 and -3.9 has a GRAVY of","options":["-0.7","+2.1","+6.3","+0.7"],"answer":3,"why":"(1.8 + 4.2 - 3.9)/3 = 0.7."},
      {"q":"Pfam families are built using","options":["dot plots","restriction maps","profile hidden Markov models","Ramachandran plots"],"answer":2,"why":"Each family has a profile HMM from a multiple alignment."},
      {"q":"Homology modelling is usually reliable when sequence identity to the template is above about","options":["5 percent","30 percent","10 percent","0 percent"],"answer":1,"why":"Below 30 percent is the twilight zone."},
      {"q":"The method that fits a sequence onto a library of known folds is called","options":["threading","ab initio prediction","BLAST","primer walking"],"answer":0,"why":"Fold recognition scores environment compatibility."},
      {"q":"AlphaFold reports the confidence of each residue as","options":["RMSD","E-value","Tm","pLDDT"],"answer":3,"why":"pLDDT above 90 is very high confidence."},
      {"q":"In a Ramachandran plot the two axes are","options":["x and y coordinates","Rf and Km","phi and psi angles","identity and similarity"],"answer":2,"why":"Backbone torsion angles."},
      {"q":"Four C-alpha pairs lie 1, 2, 2 and 1 angstrom apart after superposition; the RMSD is","options":["1.5 angstrom","1.58 angstrom","2.5 angstrom","6 angstrom"],"answer":1,"why":"sqrt((1+4+4+1)/4) = sqrt 2.5."},
      {"q":"Which amino acid is least restricted in the Ramachandran plot?","options":["Glycine","Proline","Leucine","Tryptophan"],"answer":0,"why":"Glycine has no side chain."},
      {"q":"A suitable GC content for a PCR primer is","options":["5 to 10 percent","90 to 100 percent","0 percent","40 to 60 percent"],"answer":3,"why":"Balanced GC gives stable and specific annealing."},
      {"q":"By the Wallace rule a primer with 10 A or T and 10 G or C has Tm","options":["40 degrees Celsius","80 degrees Celsius","60 degrees Celsius","30 degrees Celsius"],"answer":2,"why":"2 x 10 + 4 x 10."},
      {"q":"A restriction enzyme with a 6-bp site cuts on average once in every","options":["256 bp","4096 bp","64 bp","1024 bp"],"answer":1,"why":"4 to the power 6."},
    ],
    theory: [
      {"marks":2,"q":"What is an open reading frame? Why is a long ORF likely to be a real gene?","points":["ORF is start codon to in-frame stop","six frames","stop expected every 21 codons by chance","ORF of 100 codons or more is unlikely by chance"],"more":{"what":"Gene finding.","where":"Genome annotation.","how":"Scan six frames for long ORFs.","real":"Bacterial gene finding with Prodigal."}},
      {"marks":5,"q":"Compare gene prediction in prokaryotes and eukaryotes.","points":["prokaryote: dense, no introns, Shine-Dalgarno, -10 and -35 boxes, GLIMMER, Prodigal","eukaryote: exons and introns, GT-AG, branch point, Kozak, CpG island, poly-A, GENSCAN, AUGUSTUS","ab initio versus evidence-based"],"more":{"what":"Gene structure.","where":"Genome annotation.","how":"Use signals plus statistics.","real":"Annotating bacterial and human genomes."}},
      {"marks":5,"q":"Explain how a hidden Markov model is used in gene finding and in protein family searches.","points":["states and transition and emission probabilities","exon intron intergenic states","Viterbi algorithm","profile HMM scores each position and gaps","Pfam","GENSCAN"],"more":{"what":"HMM.","where":"Gene finding and Pfam.","how":"Train then decode the best path.","real":"AUGUSTUS and InterProScan."}},
      {"marks":5,"q":"Describe the protein motif and domain resources PROSITE, Pfam and InterPro, including the PROSITE pattern syntax with an example.","points":["motif versus domain","syntax x, [ ], { }, x(n,m)","N-{P}-[ST]-{P} N-glycosylation","profile PSSM and HMM","Pfam","InterPro combines databases","GRAVY and ProtParam"],"more":{"what":"Motifs and domains.","where":"Function prediction.","how":"Scan sequence with patterns and profiles.","real":"Predicting ATP-binding P-loop."}},
      {"marks":10,"q":"Describe the methods of protein structure prediction: secondary structure, homology modelling, threading, ab initio and AlphaFold.","points":["Chou-Fasman GOR PSIPRED","homology steps with template above 30 percent identity MODELLER","threading fold recognition","Rosetta fragments","AlphaFold2 CASP14 pLDDT","validation","applications"],"more":{"what":"Structure prediction.","where":"Drug design and structural genomics.","how":"Choose method by template availability.","real":"AlphaFold database."}},
      {"marks":10,"q":"Explain the Ramachandran plot and RMSD for validating and comparing protein structures. Calculate RMSD for four atom pairs with distances 1, 2, 2 and 1 angstrom.","points":["phi and psi definition","regions alpha beta left-handed","Gly and Pro","over 90 percent favoured","PROCHECK MolProbity","RMSD = sqrt(sum d^2/N) = sqrt(10/4) = 1.58 angstrom","superposition Kabsch","viewers PyMOL"],"more":{"what":"Structure quality.","where":"PDB validation.","how":"Plot angles; superpose and average.","real":"Checking models before docking."}},
    ],
  },
};
