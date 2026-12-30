import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ge-dna-repair",
  title: "DNA Repair Mechanisms",
  summary: "Direct, excision, mismatch, recombination and SOS repair.",
  what: "DNA repair pathways detect and fix damage so that the mutation rate stays low. Direct reversal uses photolyase, which splits thymine dimers using blue light and is absent in humans, and MGMT, a suicide enzyme that removes methyl groups from O6-methylguanine. Base excision repair (BER) uses a DNA glycosylase to remove one damaged base, APE1 to cut at the AP site, polymerase beta to fill and ligase to seal. Nucleotide excision repair (NER) removes bulky lesions such as UV dimers: in E. coli UvrABC cuts out a 12 to 13 nucleotide piece, and defects in human NER cause xeroderma pigmentosum. Mismatch repair (MMR) uses MutS, MutL and MutH, which nicks the unmethylated new strand at GATC, and defects cause Lynch syndrome. Double-strand breaks are mended by homologous recombination (accurate, Rad51 or RecA) or by non-homologous end joining (error-prone, Ku and ligase IV), and in bacteria the SOS response, switched on when RecA cuts LexA, brings error-prone polymerases.",
  why: "Repair defects cause cancers and sun sensitivity, and the repair pathways decide the outcome of genome editing.",
  history: [
    {"year":"1949","event":"Albert Kelner and Renato Dulbecco discover photoreactivation."},
    {"year":"1974","event":"Miroslav Radman describes the SOS response in E. coli."},
    {"year":"2015","event":"Lindahl, Modrich and Sancar receive the Nobel Prize in Chemistry for BER, MMR and NER."},
  ],
  now: "PARP inhibitors exploit BRCA repair defects in cancer therapy, and CRISPR edits rely on NHEJ and HR.",
  how: [
    "Direct reversal: photolyase breaks the dimer ring in light; MGMT takes the methyl group onto itself.",
    "BER: glycosylase removes the base, APE1 cuts, polymerase beta fills, ligase seals.",
    "NER in E. coli: UvrA2B finds the lesion, UvrB opens DNA, UvrC cuts 8 nt on the 5 prime side and 4-5 nt on the 3 prime side, UvrD removes the oligomer, Pol I fills and ligase seals.",
    "MMR in E. coli: MutS binds the mismatch, MutL recruits MutH, MutH nicks the unmethylated new strand, the strand is degraded and Pol III resynthesises it.",
    "Double-strand breaks: HR resects ends and uses the sister chromatid with Rad51; NHEJ binds Ku70/80 and joins ends with ligase IV.",
    "SOS: damage makes single-stranded DNA, RecA filament cleaves LexA, about 40 SOS genes switch on, including Pol V and SulA.",
  ],
  production: [
    {"title":"Cancer therapy","text":"PARP inhibitors kill BRCA-mutant tumour cells; MGMT status predicts response to temozolomide."},
    {"title":"Hereditary cancer testing","text":"BRCA1 and BRCA2, MSH2 and MLH1 (Lynch) and XP genes are tested for counselling."},
    {"title":"Genome editing","text":"CRISPR cuts are repaired by NHEJ for knock-outs or by HR for precise knock-ins."},
  ],
  keyPoints: [
    "Photolyase uses blue light and is absent in placental mammals; MGMT is a suicide enzyme.",
    "BER: glycosylase, AP endonuclease, polymerase beta, ligase.",
    "NER removes 12-13 nt in bacteria and 24-32 nt in eukaryotes; xeroderma pigmentosum is the disease.",
    "MMR: MutS, MutL, MutH nick unmethylated GATC strand; Lynch syndrome in humans.",
    "HR is accurate and uses a template; NHEJ is error-prone; SOS needs RecA to cleave LexA.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Direct reversal", '#3B82F6', "Fix without cutting DNA.", "Photolyase, MGMT.", "Thymine dimer in light.", "Not in humans."),
      node('n1', 170, 20, 130, 60, "Base excision", '#EF4444', "One damaged base.", "Glycosylase, APE1, Pol beta.", "Uracil removal.", "Short patch."),
      node('n2', 20, 110, 130, 60, "NER", '#F59E0B', "Bulky lesion.", "UvrABC or XP proteins.", "UV dimer.", "Defect gives XP."),
      node('n3', 170, 110, 130, 60, "Mismatch repair", '#10B981', "Replication errors.", "MutS, MutL, MutH.", "G:T mismatch.", "Defect gives Lynch."),
      node('n4', 20, 200, 130, 60, "Break repair", '#8B5CF6', "Double-strand break.", "HR with Rad51 or NHEJ with Ku.", "BRCA tumours.", "HR accurate; NHEJ error-prone."),
      node('n5', 170, 200, 130, 60, "SOS response", '#3B82F6', "Heavy damage in bacteria.", "RecA cuts LexA.", "Pol V, SulA.", "Error-prone survival."),
    ],
    edges: [],
    steps: [
      { title: "Direct reversal", text: "Fix without cutting DNA. Photolyase, MGMT.", highlight: ['n0'] },
      { title: "Base excision", text: "One damaged base. Glycosylase, APE1, Pol beta.", highlight: ['n1'] },
      { title: "NER", text: "Bulky lesion. UvrABC or XP proteins.", highlight: ['n2'] },
      { title: "Mismatch repair", text: "Replication errors. MutS, MutL, MutH.", highlight: ['n3'] },
      { title: "Break repair", text: "Double-strand break. HR with Rad51 or NHEJ with Ku.", highlight: ['n4'] },
      { title: "SOS response", text: "Heavy damage in bacteria. RecA cuts LexA.", highlight: ['n5'] },
    ],
  },
};
