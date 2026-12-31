import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gp-ethics-data",
  title: "Ethics, Privacy, Data Sharing and Databases",
  summary: "The ethical rules of genomic research and the public databases (ENCODE, UniProt, ProteomeXchange) where data are shared.",
  what: "Genomic and proteomic data are personal and also shared widely, so ethics, privacy and open data must be balanced. Key ethical issues are informed consent (a person must understand how data will be used and stored), confidentiality, the risk of re-identification, genetic discrimination by insurers or employers, incidental findings, and fair sharing of benefits. Even data without names can be traced back to a person by linking genotypes with public information, so sensitive data are placed under controlled access, as in dbGaP and the European Genome-phenome Archive, while summary and non-human data are open. The FAIR principles ask that data be Findable, Accessible, Interoperable and Reusable. The raw sequence archives INSDC (GenBank at NCBI, ENA at EMBL-EBI and DDBJ in Japan) exchange data daily. ENCODE (Encyclopedia of DNA Elements) maps the functional elements of the human genome such as promoters, enhancers and transcription factor sites. UniProt is the central protein database, made of the curated Swiss-Prot and the automatically annotated TrEMBL. ProteomeXchange is a consortium whose members PRIDE, PeptideAtlas, MassIVE and jPOST store mass spectrometry proteomics data under common standards. Laws and policies include the Nagoya Protocol on access and benefit sharing for biological resources, the India Biological Diversity Act 2002, the EU GDPR and the US GINA against genetic discrimination in health insurance and employment.",
  why: "Trust and fairness decide whether people join genomic studies, and open standard databases let every lab reuse and check the data.",
  history: [
    {"year":"1996","event":"The Bermuda principles require human genome sequence to be released publicly within 24 hours."},
    {"year":"2008","event":"The US passes the Genetic Information Nondiscrimination Act (GINA)."},
    {"year":"2016","event":"The FAIR data principles are published."},
  ],
  now: "Federated and controlled access systems and global standards from GA4GH let researchers analyse sensitive data without it leaving its home institution.",
  how: [
    "Obtain informed consent that states the use, storage, sharing and withdrawal rights, and approval from an ethics committee.",
    "De-identify the data and separate names from sequence data; place sensitive data in controlled access.",
    "Format the data and metadata to community standards (for example MIAME for arrays, MIAPE for proteomics).",
    "Submit to the right archive: sequences to GenBank, ENA or DDBJ, mass spectra to a ProteomeXchange member, with an accession number.",
    "Cite the accession in the paper; users find and download the data, and curators such as UniProt add annotation.",
  ],
  production: [
    {"title":"Open reference resources","text":"UniProt gives protein function, sequence and modification annotation, and ENCODE tracks help interpret non-coding variants found in patients."},
    {"title":"Reproducible proteomics","text":"A reviewer can download the raw files from PRIDE with the accession number and re-analyse the study."},
    {"title":"Fair benefit sharing","text":"Nagoya Protocol agreements share benefits with the community or country that supplied the biological material or traditional knowledge."},
  ],
  keyPoints: [
    "Core issues: informed consent, privacy, re-identification risk, genetic discrimination and incidental findings.",
    "FAIR means Findable, Accessible, Interoperable, Reusable; sensitive human data are placed under controlled access.",
    "INSDC = GenBank, ENA and DDBJ; ProteomeXchange = PRIDE, PeptideAtlas, MassIVE, jPOST; UniProt = Swiss-Prot (curated) plus TrEMBL (automatic).",
    "ENCODE catalogues functional elements of the human genome; the Bermuda principles ask for release of sequence within 24 hours.",
    "GINA protects against genetic discrimination in the US; GDPR and the Nagoya Protocol cover data protection and benefit sharing.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Participant", '#3B82F6', "Gives consent.", "Consent form and ethics approval.", "Study volunteer.", "Consent comes first."),
      node('n1', 50, 74, 220, 40, "Researcher", '#EF4444', "Generates data.", "De-identify and add metadata.", "MIAPE report.", "Follow standards."),
      node('n2', 50, 138, 220, 40, "Controlled access", '#F59E0B', "Protected human data.", "Apply to a data access committee.", "dbGaP, EGA.", "Protects privacy."),
      node('n3', 50, 202, 220, 40, "Public archive", '#10B981', "Open submission.", "Get an accession number.", "GenBank, PRIDE.", "Name an archive."),
      node('n4', 50, 266, 220, 40, "Curated resource", '#8B5CF6', "Added knowledge.", "Curators annotate.", "UniProt, ENCODE.", "Used by all labs."),
      node('n5', 50, 330, 220, 40, "Reuse", '#3B82F6', "New studies use the data.", "Download and cite the accession.", "Meta-analysis.", "FAIR in action."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Participant", text: "Gives consent. Consent form and ethics approval.", highlight: ['n0'] },
      { title: "Researcher", text: "Generates data. De-identify and add metadata.", highlight: ['n1'] },
      { title: "Controlled access", text: "Protected human data. Apply to a data access committee.", highlight: ['n2'] },
      { title: "Public archive", text: "Open submission. Get an accession number.", highlight: ['n3'] },
      { title: "Curated resource", text: "Added knowledge. Curators annotate.", highlight: ['n4'] },
      { title: "Reuse", text: "New studies use the data. Download and cite the accession.", highlight: ['n5'] },
    ],
  },
};
