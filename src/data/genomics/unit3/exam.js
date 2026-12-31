// Unit 3 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'gp-u3-exam',
  title: 'Exam: Unit 3',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"In 2-DE the first dimension separates proteins by","options":["molecular mass","hydrophobicity","binding to antibodies","isoelectric point (pI)"],"answer":3,"why":"IEF on an IPG strip."},
      {"q":"In 2-DE the second dimension separates proteins by","options":["isoelectric point","charge on the strip","molecular mass","affinity for glutathione"],"answer":2,"why":"SDS-PAGE separates by size."},
      {"q":"Which reagent alkylates cysteine thiols during strip equilibration?","options":["DTT","Iodoacetamide","CHAPS","Urea"],"answer":1,"why":"DTT reduces; iodoacetamide alkylates."},
      {"q":"2-DE is least suitable for","options":["very hydrophobic membrane proteins","soluble cytosolic proteins of medium pI","comparing spot patterns","spot picking for MS"],"answer":0,"why":"Hydrophobic proteins are poorly soluble in IEF."},
      {"q":"The term proteome was coined in 1994 by","options":["Fred Sanger","Kary Mullis","Francis Crick","Marc Wilkins"],"answer":3,"why":"Siena meeting."},
      {"q":"In a TOF analyser, ions of the same charge with a smaller mass","options":["reach the detector later","do not reach the detector","reach the detector sooner","have a larger kinetic energy"],"answer":2,"why":"t is proportional to the square root of m."},
      {"q":"A peptide of M = 1000.00 Da as [M+2H]2+ has m/z about","options":["1001.01","501.01","500.00","2002.03"],"answer":1,"why":"(1000.00 + 2.01456) divided by 2."},
      {"q":"ESI typically produces","options":["multiply charged ions","only singly charged ions","only negative ions","neutral molecules"],"answer":0,"why":"Giving [M+nH]n+."},
      {"q":"In tandem MS the ions that carry the N-terminus are called","options":["y ions","a matrix ions","reporter ions","b ions"],"answer":3,"why":"y ions carry the C-terminus."},
      {"q":"Trypsin cleaves peptide bonds on the C-terminal side of","options":["Asp and Glu","Phe and Trp","Lys and Arg, but not before Pro","Met only"],"answer":2,"why":"The standard rule."},
      {"q":"SILAC labels proteins by","options":["chemical tags on peptides","growing cells with heavy Lys and Arg","fluorescent Cy dyes","radioactive phosphate"],"answer":1,"why":"Metabolic labelling."},
      {"q":"iTRAQ reporter ions for 4-plex are seen at m/z","options":["114 to 117","50 to 53","200 to 203","1000 to 1003"],"answer":0,"why":"Seen in MS/MS."},
      {"q":"In the yeast two-hybrid system, the interaction of bait and prey activates","options":["DNA replication","cell lysis","the proteasome","a reporter gene"],"answer":3,"why":"BD and AD reconstitute a transcription factor."},
      {"q":"Proteins captured on glutathione beads were tagged with","options":["His6","FLAG","GST","biotin only"],"answer":2,"why":"GST binds glutathione."},
      {"q":"A phosphate group on a peptide increases its mass by about","options":["42.011 Da","79.966 Da","14.016 Da","162 Da"],"answer":1,"why":"HPO3 is added."},
    ],
    theory: [
      {"marks":2,"q":"What are the b and y ions in tandem MS?","points":["b ions contain N-terminal fragments","y ions contain C-terminal fragments","made by CID at peptide bonds","neighbouring peaks differ by one residue mass"],"more":{"what":"Peptide fragmentation.","where":"Tandem MS spectra.","how":"Collision with gas breaks the backbone.","real":"Sequence from a spectrum."}},
      {"marks":5,"q":"Describe two-dimensional gel electrophoresis with its sample preparation and limits.","points":["lysis with urea thiourea CHAPS DTT and inhibitors","first dimension IEF by pI on IPG strip","equilibration with SDS DTT iodoacetamide","second dimension SDS-PAGE by Mr","stain and image","limits for membrane and low-abundance proteins and extreme pI"],"more":{"what":"Separation by two properties.","where":"Proteome comparison.","how":"Strip then gel, stain, cut spots.","real":"Disease versus normal samples."}},
      {"marks":5,"q":"Explain MALDI-TOF and ESI. State the TOF equation and work an example.","points":["MALDI matrix laser singly charged","ESI spray multiply charged and links to LC","t = L sqrt(m/2zeV)","for L 1 m and V 20 kV a 1000 Da ion needs about 16.1 microseconds and 4000 Da about 32.2","m/z example 501.01 for [M+2H]2+ of 1000 Da"],"more":{"what":"Soft ionisation methods.","where":"Peptide mass fingerprint and LC-MS.","how":"Ionise, accelerate, measure flight time.","real":"Bacterial typing by MALDI-TOF."}},
      {"marks":5,"q":"Describe protein identification by peptide mass fingerprinting and by shotgun proteomics.","points":["trypsin digest","MALDI masses versus theoretical digests","Mascot","ppm error","shotgun LC-MS/MS","SEQUEST or Mascot","decoy database 1 percent FDR","proteins assembled from peptides"],"more":{"what":"Database-based identification.","where":"Gel spots and mixtures.","how":"Digest, measure, search, score.","real":"Proteome profiling."}},
      {"marks":10,"q":"Compare SILAC, iTRAQ and label-free quantitation with one worked ratio.","points":["SILAC metabolic heavy Lys and Arg mixed early","iTRAQ isobaric tags with reporter ions 114 to 117 in MS/MS","label-free peak area or spectral count","light 2.0e6 heavy 4.0e6 gives H/L 2","advantages limits accuracy and cost","relative quantitation"],"more":{"what":"Quantitative proteomics.","where":"Biomarker and drug studies.","how":"Label, mix, LC-MS, compare peaks or reporters.","real":"Cancer versus normal."}},
      {"marks":10,"q":"Describe methods to study protein-protein interactions: Y2H, co-IP, pull-down and protein arrays.","points":["Y2H bait BD prey AD reporter HIS3 lacZ","false positives","co-IP antibody and protein A or G beads and western","pull-down GST or His tag","arrays analytical and functional","yeast proteome chip","confirm by a second method"],"more":{"what":"Interactome mapping.","where":"Pathway and complex studies.","how":"Capture and detect partners.","real":"Drug and biomarker screens."}},
    ],
  },
};
