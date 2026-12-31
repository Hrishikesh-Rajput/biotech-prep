// Unit 1 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'bi-u1-exam',
  title: 'Exam: Unit 1',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"The first collection of protein sequences was published by","options":["Frederick Sanger","Margaret Dayhoff","Pearson and Lipman","Altschul"],"answer":1,"why":"Dayhoff published the Atlas of Protein Sequence and Structure in 1965."},
      {"q":"Which algorithm of 1970 first aligned two sequences by dynamic programming?","options":["Needleman and Wunsch","Smith and Waterman","BLAST","FASTA"],"answer":0,"why":"Needleman and Wunsch gave the global alignment method."},
      {"q":"The central dogma states that information flows from","options":["protein to RNA to DNA","protein to DNA","RNA to DNA only","DNA to RNA to protein"],"answer":3,"why":"Crick described this flow of sequence information."},
      {"q":"The members of INSDC are","options":["GenBank, PDB and Pfam","UniProt, KEGG and DDBJ","GenBank, ENA/EMBL and DDBJ","EMBL, PROSITE and SCOP"],"answer":2,"why":"These three archives exchange nucleotide data every day."},
      {"q":"A GenBank accession such as AF123456.2 has the version number","options":["AF","2","123456","6"],"answer":1,"why":"The number after the dot is the version."},
      {"q":"RefSeq mRNA records have the accession prefix","options":["NM_","NP_","NC_","AF"],"answer":0,"why":"NM_ is mRNA, NP_ protein and NC_ chromosome."},
      {"q":"Primary sequence databases are different from secondary ones because they","options":["contain only curated data","contain only 3D structures","contain only motifs","contain submitted raw, redundant data"],"answer":3,"why":"Secondary databases are derived and curated."},
      {"q":"Reviewed, manually curated protein entries are found in","options":["TrEMBL","GenBank","Swiss-Prot","dbSNP"],"answer":2,"why":"TrEMBL entries are automatic and not reviewed."},
      {"q":"Experimentally solved 3D structures are stored in the","options":["Pfam","PDB","KEGG","OMIM"],"answer":1,"why":"PDB holds coordinates from X-ray, NMR and cryo-EM."},
      {"q":"Pfam is a database of","options":["protein families and domains","metabolic pathways","DNA reads","human diseases"],"answer":0,"why":"Pfam uses alignments and hidden Markov models."},
      {"q":"KEGG is mainly used to study","options":["3D structure of proteins","DNA sequencing reads","restriction sites","pathways linking genes and metabolism"],"answer":3,"why":"KEGG maps genes onto pathways."},
      {"q":"In a FASTA file the first line starts with","options":["@","+",">","//"],"answer":2,"why":"The greater-than sign marks the header line."},
      {"q":"A FASTQ record for one read has","options":["2 lines","4 lines","3 lines","6 lines"],"answer":1,"why":"Identifier, sequence, plus line and quality."},
      {"q":"A Phred quality score of 30 means the chance of a wrong base call is","options":["1 in 1000","1 in 10","1 in 100","1 in 30"],"answer":0,"why":"P = 10^(-Q/10) = 10^-3."},
      {"q":"Which Entrez search finds BRCA1 records from humans only?","options":["BRCA1[Gene] OR human[Organism]","BRCA1[Gene] NOT human[Organism]","BRCA1 NOT human","BRCA1[Gene] AND human[Organism]"],"answer":3,"why":"AND keeps only records that satisfy both conditions."},
    ],
    theory: [
      {"marks":2,"q":"Define bioinformatics and list its scope.","points":["use of computers and statistics on biological data","databases","sequence analysis","structure prediction","drug design"],"more":{"what":"Interdisciplinary field.","where":"Genomics, proteomics, drug discovery.","how":"Data are stored, compared and interpreted by software.","real":"Finding a disease gene."}},
      {"marks":5,"q":"Explain the INSDC and accession numbers.","points":["GenBank, ENA, DDBJ","daily exchange","same data","accession permanent","version changes","format of accession","RefSeq as secondary"],"more":{"what":"Sequence archives.","where":"USA, Europe, Japan.","how":"Submission to one is shared with all.","real":"Citing a sequence in a paper."}},
      {"marks":5,"q":"Compare UniProt, PDB, Pfam and KEGG.","points":["UniProt sequence and function","Swiss-Prot reviewed and TrEMBL unreviewed","PDB 3D coordinates","Pfam domains","KEGG pathways","one example ID each"],"more":{"what":"Specialised databases.","where":"Secondary databases.","how":"Choose by the question asked.","real":"Drug target study."}},
      {"marks":5,"q":"Describe the FASTA, GenBank, PDB and FASTQ file formats.","points":["FASTA header with > then sequence","GenBank LOCUS to ORIGIN and //","PDB ATOM x y z","FASTQ four lines","Phred Q = -10 log10 P"],"more":{"what":"Text formats.","where":"Sequence, annotation, structure and reads.","how":"Programs read them.","real":"BLAST input, sequencing pipelines."}},
      {"marks":10,"q":"Discuss the history, scope and growth of bioinformatics and the role of databases.","points":["Dayhoff 1965","Needleman Wunsch 1970","GenBank 1982","BLAST 1990","genome 2001 and 2003","central dogma","genomics, transcriptomics, proteomics","exponential data growth","need for databases and tools","applications"],"more":{"what":"Computational study of biological data.","where":"Medicine, agriculture, evolution.","how":"Data generation, storage, analysis, interpretation.","real":"Drug target discovery from a genome."}},
      {"marks":10,"q":"Explain how biological data are retrieved using Entrez, SRS and ExPASy with search syntax.","points":["Entrez linked NCBI databases","SRS EMBL multi-database system","ExPASy SIB portal","Boolean AND OR NOT","field tags","quotes and wildcard","filters","accession search","E-utilities esearch efetch elink","steps from query to download"],"more":{"what":"Retrieval systems.","where":"NCBI, EMBL, SIB.","how":"Build query, filter, open record, download.","real":"Retrieving human BRCA1 mRNA."}},
    ],
  },
};
